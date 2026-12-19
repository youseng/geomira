/**
 * Conditions for using a registry guarantee in a particular diagram. Evaluation only vetoes
 * missing or degenerate premises. It never turns a measured coincidence into a premise.
 */
import { FloatField } from '@geomira/num/float-field';
import { isInexact } from '@geomira/num/field';
import type { ClaimKinds } from '@geomira/claims/kind-registry';
import { ndgFailure, ndgStatus } from '@geomira/claims/ndg';
import type { Document } from '@geomira/kernel/document';
import { expressionValue } from '@geomira/kernel/evaluate';
import type { Expr } from '@geomira/kernel/expr';
import type { Registry } from '@geomira/kernel/registry';
import type { EvalContext } from '@geomira/kernel/tool';
import { isUnavailable, numOf, type Value } from '@geomira/kernel/value';
import type { FactData } from './closure-data';

export class DefinedTerms {
  readonly ideal = new Set<string>();
  private readonly byKey = new Map<string, Value<number>>();
  constructor(
    private readonly doc: Document,
    private readonly registry: Registry,
    private readonly values: ReadonlyMap<number, Value<number>>,
    private readonly ctx: EvalContext | undefined,
    private readonly provided: ReadonlyMap<number, Value<number>> | undefined,
  ) {}

  /** Reuse only a term table checked on these immutable inputs. */
  matches(doc: Document, registry: Registry, values?: ReadonlyMap<number, Value<number>>): boolean {
    return this.doc === doc && this.registry === registry && values === this.provided;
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
    if (v.kind === 'ideal_point') this.ideal.add(key);
    this.byKey.set(key, v);
    return true;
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

  /** In particular a zero translation has no ratio of displacement lengths. */
  proper(claim: string, args: readonly string[]): boolean {
    if (claim !== 'length') return true;
    const a = this.byKey.get(args[2] ?? '');
    const b = this.byKey.get(args[3] ?? '');
    return (
      this.ctx !== undefined &&
      a?.kind === 'point' &&
      b?.kind === 'point' &&
      ndgStatus(FloatField, { kind: 'distinct', a, b, what: 'zero denominator' }, this.ctx) === 'ok'
    );
  }
}
