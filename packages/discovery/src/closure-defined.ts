/**
 * Conditions for using a registry guarantee in a particular diagram. Evaluation only vetoes
 * missing or degenerate premises. It never turns a measured coincidence into a premise.
 */
import { evalClaim } from '@geomira/claims/eval-claim';
import { claimKind } from '@geomira/claims/kinds';
import { FLOOR_MIN, bandThreshold } from '@geomira/num/tolerance';
import type { Rational } from '@geomira/num/rational';
import { FloatField } from '@geomira/num/float-field';
import { isInexact } from '@geomira/num/field';
import type { ClaimKinds } from '@geomira/claims/kind-registry';
import { ndgFailure, ndgStatus } from '@geomira/claims/ndg';
import type { Document } from '@geomira/kernel/document';
import { expressionValue } from '@geomira/kernel/evaluate';
import { call, lit, ref, type Expr } from '@geomira/kernel/expr';
import type { Registry } from '@geomira/kernel/registry';
import type { EvalContext } from '@geomira/kernel/tool';
import { isUnavailable, numOf, type Line, type Value } from '@geomira/kernel/value';
import { precisionSteps, type Precision } from './precision';
import { TICK, type Ticking } from './ticking';
import type { FactData } from './closure-data';

export class DefinedTerms {
  readonly ideal = new Set<string>();
  private readonly byKey = new Map<string, Value<number>>();
  constructor(
    private readonly doc: Document,
    private readonly registry: Registry,
    readonly values: ReadonlyMap<number, Value<number>>,
    private readonly ctx: EvalContext | undefined,
    private readonly provided: ReadonlyMap<number, Value<number>> | undefined,
  ) {}

  private independent?: Precision;
  private validation?: {
    precision: Precision;
    band: number;
    terms: ReadonlyMap<string, { readonly expr: Expr }>;
    positions: WeakMap<object, boolean>;
  };

  /** ADR-0189. Check existence before importing guarantees. A point
   * within the rendering band need not lie on a tangent's circle. */
  *prepare(given?: Precision): Ticking<void> {
    if (this.independent || !this.ctx) return;
    this.independent =
      given?.matches(this.doc, this.registry) === true
        ? given
        : yield* precisionSteps(this.doc, this.registry, this.ctx);
  }

  /** ADR-0160. Keep one independently checked table across ranking prefixes.
   * Anonymous terms are evaluated on demand. */
  *checkPositions(terms: ReadonlyMap<string, { readonly expr: Expr }>): Ticking<void> {
    const precision = this.independent;
    if (this.validation || !this.ctx || !precision) return;
    const band = bandThreshold('length', this.ctx);
    const positions = new WeakMap<object, boolean>();
    let work = 0;
    for (const [id, v] of this.values) {
      if (++work % TICK === 0) yield undefined;
      if (v.kind === 'point' && positions.get(v) !== false)
        positions.set(v, precision.agrees(ref(id), v, band));
    }
    this.validation = { precision, band, terms, positions };
  }

  /** Only checked named positions can witness a sign in a traced closure. */
  reliable(p: object): boolean {
    return this.validation?.positions.get(p) === true;
  }

  /** ADR-0227. A claim can be true even if a purported second point
   * repeats a named point. Require independent separation for both. */
  unmarked(expr: Expr, q: Extract<Value<number>, { kind: 'point' }>, kinds: ClaimKinds): boolean {
    const check = this.validation;
    const equal = kinds.get('equal');
    if (!equal || !check?.precision.agrees(expr, q, check.band)) return false;
    for (const [id, p] of this.values) {
      if (p.kind !== 'point') continue;
      if (this.reliable(p)) {
        if (Math.abs(q.x - p.x) <= check.band && Math.abs(q.y - p.y) <= check.band) return false;
      } else if (check.precision.test(equal, [expr, ref(id)]) !== 'excluded') return false;
    }
    return true;
  }

  private available(key: string, p: Extract<Value<number>, { kind: 'point' }>): boolean {
    const check = this.validation;
    if (!check) return true;
    const known = check.positions.get(p);
    if (known !== undefined) return known;
    const e = check.terms.get(key)?.expr;
    const ok = !!e && check.precision.agrees(e, p, check.band);
    check.positions.set(p, ok);
    return ok;
  }

  private meet(x: string, y: string, p?: { x: number; y: number }): boolean {
    const check = this.validation;
    if (!check) return true;
    const a = check.terms.get(x)?.expr,
      b = check.terms.get(y)?.expr;
    return !!a && !!b && check.precision.crossing(a, b, check.band, p);
  }

  /** Reuse only a term table checked on these immutable inputs. */
  matches(
    doc: Document,
    registry: Registry,
    values?: ReadonlyMap<number, Value<number>>,
    trace = false,
  ): boolean {
    return (
      trace === !!this.independent &&
      this.doc === doc &&
      this.registry === registry &&
      values === this.provided
    );
  }

  /** A named definition uses its current value. A generated subterm is checked on first use. */
  register(key: string, expr: Expr, id?: number): boolean {
    const { ctx, registry, values } = this;
    if (ctx === undefined) return false;
    const v =
      id === undefined
        ? expressionValue(expr, { registry, values, field: FloatField, ctx })
        : values.get(id);
    if (v === undefined || isUnavailable(v)) return false;
    if (this.independent && !this.independent.defined(id === undefined ? expr : ref(id), v.kind))
      return false;
    if (v.kind === 'ideal_point') this.ideal.add(key);
    this.byKey.set(key, v);
    return true;
  }

  has(key: string) {
    return this.byKey.has(key);
  }

  /** Only public claims need all non-degeneracy conditions. Internally a parallel through
   * a point of its defining line still supplies the direction, and a perpendicular foot
   * coincident with an endpoint still lies on the line. */
  admits(kinds: ClaimKinds, fact: FactData): boolean {
    const spec = kinds.get(fact.kind);
    if (spec === undefined || this.ctx === undefined) return false;
    const args: Value<number>[] = [];
    for (const a of fact.args) {
      if ('id' in a) {
        const v = this.values.get(a.id);
        if (v === undefined || isUnavailable(v)) return false;
        args.push(v);
      } else {
        const x = FloatField.fromRational(a.lit);
        if (isInexact(x)) return false;
        args.push(numOf(x, a.lit));
      }
    }
    const result = spec.algebra(FloatField, args, this.ctx);
    return !('kind' in result) && ndgFailure(FloatField, result.ndg, this.ctx) === undefined;
  }

  /** Additional veto for a stated condition. The defining expression alone
   * supplies the premise. Reject zero arms, missing terms and unresolved solves. */
  acceptsCondition(
    kind: string,
    points: readonly string[],
    terms: ReadonlyMap<string, { readonly expr: Expr }>,
    factor?: Rational,
  ): boolean {
    const spec = claimKind(kind);
    if (!this.ctx || !spec) return false;
    const vs: Value<number>[] = [];
    const args: Expr[] = [];
    for (const key of points) {
      const p = this.byKey.get(key);
      const expr = terms.get(key)?.expr;
      if (p?.kind !== 'point' || !expr) return false;
      args.push(expr);
      vs.push(p);
    }
    if (factor) {
      const k = FloatField.fromRational(factor);
      if (isInexact(k) || k <= 0 || (k === 1 && factor.num !== factor.den)) return false;
      vs.push(numOf(k, factor));
      args.push(lit(factor));
    }
    if (!(spec.residual(vs, this.ctx) <= FLOOR_MIN)) return false;
    if (kind === 'angle_sum' && this.independent?.test(spec, args) !== 'consistent') return false;
    // A near selector may choose one point of a continuum even though
    // an arbitrarily small displacement makes the choice ill-conditioned.
    const id = this.doc.nextId;
    const doc = { ...this.doc, nextId: id + 1, claims: [{ id, kind, args }] };
    return evalClaim(doc, id, this.registry).value === 'true';
  }

  /** A finite vector, including an independently checked embedded term. */
  finite(key: string): boolean {
    const p = this.byKey.get(key);
    return p?.kind === 'point' && this.available(key, p);
  }

  /** Non-degeneracy guard for constructed centers that have no named point. */
  apart(a: string, b: string, band: number): boolean {
    const x = this.byKey.get(a);
    const y = this.byKey.get(b);
    return (
      x?.kind === 'point' &&
      y?.kind === 'point' &&
      this.available(a, x) &&
      this.available(b, y) &&
      (Math.abs(x.x - y.x) > band || Math.abs(x.y - y.y) > band)
    );
  }

  /** Require a finite crossing of two defined carriers. */
  transverse(x: string, y: string): boolean {
    const a = this.byKey.get(x);
    const b = this.byKey.get(y);
    if (!this.ctx || a?.kind !== 'line' || b?.kind !== 'line') return false;
    const test = { kind: 'nonparallel', u: a.d, v: b.d, what: 'parallel lines' } as const;
    return ndgStatus(FloatField, test, this.ctx) === 'ok' && this.meet(x, y);
  }

  /** Unbounded carriers, solely to check separation from a known
   * concurrence. Reject unavailable, near-parallel or nonfinite results. */
  crossing(x: string, y: string) {
    const a = this.byKey.get(x);
    const b = this.byKey.get(y);
    if (!this.ctx || a?.kind !== 'line' || b?.kind !== 'line' || !this.transverse(x, y))
      return undefined;
    const full = ({ kind, p, d, chiral }: Line<number>): Line<number> => ({
      kind,
      p,
      d,
      chiral,
      lo: null,
      hi: null,
    });
    const values = new Map([
      [1, full(a)],
      [2, full(b)],
    ]);
    const z = expressionValue(call('intersect', [ref(1), ref(2)]), {
      values,
      field: FloatField,
      registry: this.registry,
      ctx: this.ctx,
    });
    return z.kind === 'point' && this.meet(x, y, z) ? z : undefined;
  }

  /** In particular a zero translation has no ratio of displacement lengths. */
  proper(claim: string, args: readonly string[]): boolean {
    if (claim !== 'length') return true;
    return this.separated(args[2] ?? '', args[3] ?? '');
  }

  /** The same finite, distinct points required of a ratio denominator. */
  separated(x: string, y: string): boolean {
    const a = this.byKey.get(x);
    const b = this.byKey.get(y);
    return (
      this.ctx !== undefined &&
      a?.kind === 'point' &&
      b?.kind === 'point' &&
      this.available(x, a) &&
      this.available(y, b) &&
      ndgStatus(FloatField, { kind: 'distinct', a, b, what: 'zero denominator' }, this.ctx) === 'ok'
    );
  }
}
