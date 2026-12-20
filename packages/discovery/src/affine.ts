/**
 * Short incidence consequences of affine definitions (ADR-0116). Each point has exact
 * rational weights on independent point ids. Coordinates can reject a route, never supply
 * an equation or a weight. Inline arguments arrive as temporary objects in the same document.
 */
import type { Document } from '@geomira/kernel/document';
import type { CallExpr } from '@geomira/kernel/expr';
import { FLOAT_ARG_LIMIT } from '@geomira/kernel/limits';
import { pointOf, type Line, type Point, type Value } from '@geomira/kernel/value';
import {
  abs,
  add,
  div,
  eq,
  formatRational,
  mul,
  neg,
  ONE,
  rational,
  sub,
  toNumber,
  ZERO,
  type Rational,
} from '@geomira/num/rational';
import { BAND } from '@geomira/num/tolerance';
import type { FactData } from './closure';
import { objectKey } from './terms';
import type { Derivation, DerivationStep } from './types';

type Weights = ReadonlyMap<number, Rational>;
interface Trace {
  readonly key: string;
  readonly steps: readonly DerivationStep[];
}
interface Term extends Trace {
  readonly value: Point<number>;
  readonly weights: Weights;
}
interface Join extends Trace {
  readonly a: Term;
  readonly b: Term;
  readonly direction: Weights;
  readonly value: Line<number>;
}

// Includes independent symbols, definitions and the conclusion. Shared inputs count once.
const MAX_STEPS = 16;

function trace(key: string, rule: string, inputs: readonly Trace[]): Trace | undefined {
  const steps = new Map<string, DerivationStep>();
  for (const input of inputs) for (const s of input.steps) steps.set(s.output, s);
  if (steps.size >= MAX_STEPS || steps.has(key)) return undefined;
  const last = { rule, inputs: inputs.map((x) => x.key), output: key };
  return { key, steps: [...steps.values(), last] };
}

function conclusion(key: string, rule: string, ...inputs: Trace[]): Derivation | undefined {
  const t = trace(key, rule, inputs);
  return t && { rule: 'incidence', parents: [], steps: t.steps, cost: 1 };
}

const HALF = rational(1n, 2n);
const THIRD = rational(1n, 3n);
const MINUS_ONE = neg(ONE);

/** The point-valued forms with every argument a finite point, in kernel argument order. */
function recipe(tool: string) {
  switch (tool) {
    case 'midpoint':
      return { name: 'Midpoint', factors: [HALF, HALF] };
    case 'centroid':
      return { name: 'Centroid', factors: [THIRD, THIRD, THIRD] };
    case 'translate':
      return { name: 'Translation', factors: [ONE, MINUS_ONE, ONE] };
    case 'reflect':
      return { name: 'Reflection in a point', factors: [MINUS_ONE, rational(2n)] };
    default:
      return undefined;
  }
}

function accumulate(out: Map<number, Rational>, factor: Rational, weights: Weights): void {
  for (const [id, w] of weights) {
    const sum = add(out.get(id) ?? ZERO, mul(factor, w));
    if (sum.num === 0n) out.delete(id);
    else out.set(id, sum);
  }
}

function sameWeights(a: Term, b: Term): boolean {
  if (a.weights.size !== b.weights.size) return false;
  for (const [id, w] of a.weights) {
    const x = b.weights.get(id);
    if (!x || !eq(w, x)) return false;
  }
  return true;
}

function offset(a: Term, b: Term): Weights {
  const result = new Map(b.weights);
  accumulate(result, MINUS_ONE, a.weights);
  return result;
}

/** v = t u for nonzero u, v. A missing coefficient or a zero direction gives no rule. */
function multiplier(u: Weights, v: Weights): Rational | undefined {
  if (u.size !== v.size) return undefined;
  let t: Rational | undefined;
  for (const [id, w] of u) {
    const x = v.get(id);
    if (x === undefined) return undefined;
    t ??= div(x, w);
    if (!eq(mul(t, w), x)) return undefined;
  }
  return t;
}

/** Reject a formal coincidence as well as indistinguishable positions in the drawing. */
function apart(a: Term, b: Term, band: number): boolean {
  return Math.hypot(a.value.x - b.value.x, a.value.y - b.value.y) > band && !sameWeights(a, b);
}

/** Distance to AB. The caller has already checked that its ends are apart. */
function gap(a: Term, b: Term, p: Term): number {
  const x = b.value.x - a.value.x;
  const y = b.value.y - a.value.y;
  return Math.abs(x * (p.value.y - a.value.y) - y * (p.value.x - a.value.x)) / Math.hypot(x, y);
}

function parameter(a: Term, b: Term, p: Term, band: number): Rational | undefined {
  if (!apart(a, p, band) || !apart(b, p, band) || gap(a, b, p) >= band) return undefined;
  return multiplier(offset(a, b), offset(a, p));
}

/** Absolute sine of the crossing angle. Both direction lengths exceed the length band. */
function sine(l: Join, m: Join): number {
  const { d: u } = l.value,
    { d: v } = m.value;
  return Math.abs(u.x * v.y - u.y * v.x) / (Math.hypot(u.x, u.y) * Math.hypot(v.x, v.y));
}

function parallel(l: Join, m: Join, band: number): Rational | undefined {
  const t = multiplier(l.direction, m.direction);
  if (!t || gap(l.a, l.b, m.a) <= band || gap(m.a, m.b, l.a) <= band) return undefined;
  const between = offset(l.a, m.a);
  if (between.size === 0 || multiplier(l.direction, between)) return undefined;
  return sine(l, m) < BAND ? t : undefined;
}

/**
 * Solve s u − t v = w on two independent symbol rows by taking determinants with v.
 * This proposes only s. The other two lines must each match its point on EVERY row.
 */
function meetParameter(l: Join, m: Join): Rational | undefined {
  const u = l.direction,
    v = m.direction;
  const i = u.keys().next().value;
  if (i === undefined) return undefined;
  for (const j of new Set([...u.keys(), ...v.keys()])) {
    const det = (x: Weights) =>
      sub(mul(x.get(i) ?? ZERO, v.get(j) ?? ZERO), mul(x.get(j) ?? ZERO, v.get(i) ?? ZERO));
    const d = det(u);
    if (d.num !== 0n) return div(det(offset(l.a, m.a)), d);
  }
  return undefined;
}

function at(l: Join, t: Rational) {
  const { p, d } = l.value,
    k = toNumber(t);
  return { x: p.x + d.x * k, y: p.y + d.y * k };
}

function concurrent(
  key: string,
  lines: readonly (Join | undefined)[],
  band: number,
): Derivation | undefined {
  const [l, m, n] = lines;
  if (lines.length !== 3 || !l || !m || !n) return undefined;
  if (Math.min(sine(l, m), sine(m, n), sine(n, l)) <= BAND) return undefined;
  const s = meetParameter(l, m);
  if (!s || s.num === 0n || eq(s, ONE)) return undefined;
  const meet = new Map(l.a.weights);
  accumulate(meet, s, l.direction);
  const p = at(l, s);
  const parameters = [s];
  for (const other of [m, n]) {
    const w = new Map(meet);
    accumulate(w, MINUS_ONE, other.a.weights);
    const t = multiplier(other.direction, w);
    if (!t || eq(t, ONE)) return undefined;
    const q = at(other, t);
    if (Math.hypot(p.x - q.x, p.y - q.y) >= band) return undefined;
    parameters.push(t);
  }
  if (multiplier(l.direction, n.direction) || multiplier(m.direction, n.direction))
    return undefined;
  const rule = 'Concurrent at parameters ' + parameters.map(formatRational).join(', ');
  return conclusion(key, rule, l, m, n);
}

export class AffineIncidence {
  private readonly points = new Map<number, Term>();
  private readonly lines = new Map<number, Join>();

  constructor(
    doc: Document,
    values: ReadonlyMap<number, Value<number>>,
    private readonly band: number,
  ) {
    if (!(band > 0 && Number.isFinite(band))) return;
    for (const { id, def } of doc.objects) {
      const v = values.get(id);
      if (def.kind !== 'call') continue;
      const key = `affine(${objectKey(id)})`;
      if (v?.kind === 'point') {
        const p = this.point(id, key, def, v);
        if (p) this.points.set(id, p);
      } else if (v?.kind === 'line') {
        const l = this.line(key, def, v);
        if (l) this.lines.set(id, l);
      }
    }
  }

  /** One embedded midpoint of two named finite points. Read no other
   * nested calls, including further midpoints. */
  private embedded(def: CallExpr): Term | undefined {
    if (def.tool !== 'midpoint') return undefined;
    const [a, b] = this.inputs(def, 2) ?? [];
    if (!a || !b) return undefined;
    const t = trace(`midpoint(${a.key},${b.key})`, 'Midpoint (1/2, 1/2)', [a, b]);
    if (!t) return undefined;
    const weights = new Map<number, Rational>();
    for (const p of [a, b]) accumulate(weights, HALF, p.weights);
    const value = pointOf((a.value.x + b.value.x) / 2, (a.value.y + b.value.y) / 2);
    return { ...t, weights, value };
  }

  private inputs(def: CallExpr, count: number, embedded = false): Term[] | undefined {
    if (def.args.length !== count || def.selectors.length !== 0) return undefined;
    const args: Term[] = [];
    for (const arg of def.args) {
      const p =
        arg.kind === 'ref'
          ? this.points.get(arg.id)
          : embedded && arg.kind === 'call'
            ? this.embedded(arg)
            : undefined;
      if (!p || args.some((q) => !apart(p, q, this.band))) return undefined;
      args.push(p);
    }
    return args;
  }

  private point(id: number, key: string, def: CallExpr, value: Point<number>): Term | undefined {
    const size = Math.max(Math.abs(value.x), Math.abs(value.y));
    // Decline a chart whose floating-point resolution is as coarse as the decision band.
    if (!(size <= FLOAT_ARG_LIMIT && size * Number.EPSILON < this.band)) return undefined;
    // Other nested expressions still name independent points.
    const opaque = def.args.some((a) => a.kind === 'call' && a.tool !== 'midpoint');
    const r = opaque ? undefined : recipe(def.tool);
    if (!r) {
      const step = { output: key, rule: 'Named point', inputs: [] };
      return { key, steps: [step], value, weights: new Map([[id, ONE]]) };
    }
    const points = this.inputs(def, r.factors.length, true);
    if (!points) return undefined;
    const [a, b, c] = points;
    if (
      def.tool === 'centroid' &&
      a &&
      b &&
      c &&
      Math.min(gap(a, b, c), gap(b, c, a), gap(c, a, b)) <= this.band
    )
      return undefined;
    const rule = `${r.name} (${r.factors.map(formatRational).join(', ')})`;
    const t = trace(key, rule, points);
    if (!t) return undefined;
    const weights = new Map<number, Rational>();
    let x = 0,
      y = 0;
    for (const [i, factor] of r.factors.entries()) {
      const input = points[i];
      if (!input) return undefined;
      accumulate(weights, factor, input.weights);
      const k = toNumber(factor);
      x += k * input.value.x;
      y += k * input.value.y;
    }
    if (Math.hypot(value.x - x, value.y - y) >= this.band) return undefined;
    return { ...t, value, weights };
  }

  private line(key: string, def: CallExpr, v: Line<number>): Join | undefined {
    if (def.tool !== 'line' || v.lo !== null || v.hi !== null || v.outside || v.chiral)
      return undefined;
    const [a, b] = this.inputs(def, 2) ?? [];
    if (
      !a ||
      !b ||
      v.p.x !== a.value.x ||
      v.p.y !== a.value.y ||
      v.d.x !== b.value.x - a.value.x ||
      v.d.y !== b.value.y - a.value.y
    )
      return undefined;
    const t = trace(key, 'Line through two points', [a, b]);
    return t && { ...t, a, b, value: v, direction: offset(a, b) };
  }

  private collinear(key: string, ids: readonly number[]): Derivation | undefined {
    const points = ids.map((id) => this.points.get(id));
    if (points.length < 3 || !points.every((p): p is Term => p !== undefined)) return undefined;
    const [a, b] = points;
    if (!a || !b || !apart(a, b, this.band)) return undefined;
    const parameters = ['0', '1'];
    for (const [i, p] of points.slice(2).entries()) {
      if (points.slice(2, 2 + i).some((q) => !apart(q, p, this.band))) return undefined;
      const t = parameter(a, b, p, this.band);
      if (!t) return undefined;
      parameters.push(formatRational(t));
    }
    return conclusion(key, `Collinear at parameters ${parameters.join(', ')}`, ...points);
  }

  /** AB = k·CD when B−A = ±k(D−C) coefficient by coefficient. */
  private length(key: string, args: FactData['args']): Derivation | undefined {
    const factor = args[4];
    if (args.length !== 5 || !factor || !('lit' in factor) || factor.lit.num <= 0n)
      return undefined;
    const [a, b, c, d] = args
      .slice(0, 4)
      .map((arg) => ('id' in arg ? this.points.get(arg.id) : undefined));
    if (!a || !b || !c || !d || !apart(a, b, this.band) || !apart(c, d, this.band))
      return undefined;
    const t = multiplier(offset(c, d), offset(a, b));
    if (!t || !eq(abs(t), factor.lit)) return undefined;
    return conclusion(key, `Length by vector multiplier ${formatRational(t)}`, a, b, c, d);
  }

  /** Unsupported signatures, ranged lines, coincidences and incomplete routes return no result. */
  explain({ kind, args, key }: FactData & { readonly key: string }): Derivation | undefined {
    if (kind === 'length') return this.length(key, args);
    if (
      kind !== 'equal' &&
      kind !== 'on' &&
      kind !== 'parallel' &&
      kind !== 'collinear' &&
      kind !== 'concurrent'
    )
      return undefined;
    if (args.length > MAX_STEPS) return undefined;
    const ids = args.flatMap((a) => ('id' in a ? [a.id] : []));
    if (ids.length !== args.length) return undefined;
    if (kind === 'collinear') return this.collinear(key, ids);
    if (kind === 'concurrent')
      return concurrent(
        key,
        ids.map((id) => this.lines.get(id)),
        this.band,
      );
    const [x, y] = ids;
    if (ids.length !== 2 || x === undefined || y === undefined || x === y) return undefined;
    if (kind === 'parallel') {
      const l = this.lines.get(x),
        m = this.lines.get(y);
      if (!l || !m) return undefined;
      const t = parallel(l, m, this.band);
      return t && conclusion(key, `Parallel with direction multiplier ${formatRational(t)}`, l, m);
    }
    const p = this.points.get(x);
    if (!p) return undefined;
    if (kind === 'equal') {
      const q = this.points.get(y);
      if (
        !q ||
        !sameWeights(p, q) ||
        Math.hypot(p.value.x - q.value.x, p.value.y - q.value.y) >= this.band
      )
        return undefined;
      return conclusion(key, 'Equal affine weights', p, q);
    }
    const l = this.lines.get(y);
    if (!l) return undefined;
    const t = parameter(l.a, l.b, p, this.band);
    return t && conclusion(key, `Point on line at parameter ${formatRational(t)}`, p, l);
  }
}
