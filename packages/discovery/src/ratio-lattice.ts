/**
 * ADR-0112. Positive products are formal integer exponent vectors. A column is either
 * a nonzero distance or an individual prime. No logarithms and no constant modulo 180°.
 */
import { ONE, type Rational } from '@geomira/num/rational';
import type { ClosureState, TermArg } from './closure-view';
import { Lattice, type Vector } from './lattice';
import { best, step, type Input, type Witness } from './provenance';

export type Segment = readonly [string, string];
type Powers = Map<string, number>;
export interface Equation {
  readonly left: readonly Segment[];
  readonly right: readonly Segment[];
  readonly scale: Rational;
  readonly powers: Powers;
  readonly inputs: readonly Input[];
}

export const DIVISOR_LIMIT = 1024;
export const COMPONENT_BITS = 64;

/** Refuse a large or unresolved factor, never silently give it its own prime column. */
function factor(x: bigint, sign: number, out: Powers): boolean {
  if (x <= 0n || x >= 1n << BigInt(COMPONENT_BITS)) return false;
  let n = x;
  for (let p = 2n; p * p <= n; p += p === 2n ? 1n : 2n) {
    if (p > DIVISOR_LIMIT) return false;
    while (n % p === 0n) {
      add(out, String(p), sign);
      n /= p;
    }
  }
  if (n > 1n) add(out, String(n), sign);
  return true;
}

function add(v: Powers, name: string, k: number): void {
  const sum = (v.get(name) ?? 0) + k;
  if (sum === 0) v.delete(name);
  else v.set(name, sum);
}

/** Replace lengths by their representatives only with an actual path of recorded equalities. */
function distance(c: ClosureState, [a, b]: Segment, inputs: Input[]): string | undefined {
  if (!c.apart(a, b)) return undefined;
  const s = c.segment(a, b);
  const rep = c.lengths.find(s);
  const [x, y] = rep.split('|');
  if (!x || !y || !c.apart(x, y)) return undefined;
  inputs.push(c.points.why(a), c.points.why(b), c.lengths.why(s, rep));
  return `dist(${x},${y})`;
}

/** Product(left) = k · product(right). Undefined, collapsed or ambiguous lengths give no row. */
export function equation(
  c: ClosureState,
  left: readonly Segment[],
  right: readonly Segment[],
  k: Rational = ONE,
  sources: readonly Input[] = [],
): Equation | undefined {
  const powers: Powers = new Map();
  if (!factor(k.num, -1, powers) || !factor(k.den, 1, powers)) return undefined;
  const inputs = [...sources];
  for (const [segments, sign] of [
    [left, 1],
    [right, -1],
  ] as const)
    for (const s of segments) {
      const name = distance(c, s, inputs);
      if (name === undefined) return undefined;
      add(powers, name, sign);
    }
  return inputs.includes(undefined) ? undefined : { powers, inputs, left, right, scale: k };
}

export function targetEquation(c: ClosureState, kind: string, args: readonly TermArg[]) {
  const [a, b, d, e, f, g, h, i] = args.map((arg) => ('key' in arg ? arg.key : undefined));
  if (!a || !b || !d || !e) return undefined;
  const k = args[4];
  if (kind === 'length' || kind === 'ratio_value')
    return args.length === 5 && k && 'lit' in k
      ? equation(c, [[a, b]], [[d, e]], k.lit)
      : undefined;
  if (kind !== 'ratio' && kind !== 'length_product') return undefined;
  if (args.length !== 8 || !f || !g || !h || !i) return undefined;
  return kind === 'ratio'
    ? equation(
        c,
        [
          [a, b],
          [h, i],
        ],
        [
          [d, e],
          [f, g],
        ],
      )
    : equation(
        c,
        [
          [a, b],
          [d, e],
        ],
        [
          [f, g],
          [h, i],
        ],
      );
}

/** Canonical products, including multiplicity. An empty side is the identity. */
function text(v: Powers, sign = 1): string {
  const l: string[] = [],
    r: string[] = [];
  for (const [x, k] of v) {
    const n = Math.abs(k);
    (sign * k > 0 ? l : r).push(n === 1 ? x : x + '^' + String(n));
  }
  return (l.sort().join(' · ') || '1') + '=' + (r.sort().join(' · ') || '1');
}

function weighted(source: Witness | undefined, k: number) {
  if (!source) return undefined;
  return step(`${String(k)} × (${source.output})`, source.rule, source.inputs, Math.abs(k), k);
}

/** This lattice uses only ordinary columns, so the separate angular modulus cannot contribute. */
export class RatioBasis {
  private readonly lattice: Lattice;
  private readonly names: Map<string, number>;
  private readonly direct: Map<string, Witness>;
  private readonly originals: Map<string, Powers>;
  private readonly insertions: string[];

  /** Query-specific AA rows must never affect the next query. */
  constructor(source?: RatioBasis) {
    this.lattice = source?.lattice.clone() ?? new Lattice();
    this.names = new Map(source?.names);
    this.direct = new Map(source?.direct);
    this.originals = new Map(source?.originals);
    this.insertions = [...(source?.insertions ?? [])];
  }

  private vector(v: Powers, insert: boolean): Vector | undefined {
    const row: Vector = new Map();
    for (const [name, x] of v) {
      let i = this.names.get(name);
      if (i === undefined) {
        if (!insert) return undefined;
        i = this.names.size;
        this.names.set(name, i);
      }
      row.set(i, x);
    }
    return row;
  }

  insert(row: Equation | undefined, rule: string): void {
    if (!row?.powers.size) return;
    const key = text(row.powers);
    const known = this.direct.get(key);
    const w = best(known, step(key, rule, row.inputs, 0));
    if (!w || known === w) return;
    if (!known) {
      const v = this.vector(row.powers, true);
      if (!v) return;
      // Insertion numbers include rejected rows (which can never appear in a combination).
      this.insertions.push(key);
      if (!this.lattice.insert(v)) return;
    }
    this.originals.set(key, row.powers);
    this.direct.set(key, w);
  }

  private single(row: Powers) {
    return best(
      weighted(this.direct.get(text(row)), 1),
      weighted(this.direct.get(text(row, -1)), -1),
    );
  }

  /** An early pivot can obscure a two-row route added later. For every two-row sum
   * one summand must involve the first term. Try both signs of those summands. */
  private pair(target: Powers, key: string, first: Witness): Witness {
    let chosen = first;
    const pivot = target.keys().next().value;
    if (!pivot) return chosen;
    for (const [name, v] of this.originals) {
      if (!v.has(pivot)) continue;
      const source = this.direct.get(name);
      if (!source || source.cost + 2 >= chosen.cost) continue;
      for (const sign of [1, -1]) {
        const other = new Map(target);
        for (const [x, k] of v) add(other, x, -sign * k);
        const second = this.single(other);
        if (!second) continue;
        const part = weighted(source, sign);
        const parts =
          part?.output === second.output ? [weighted(source, 2 * sign)] : [part, second];
        const route = step(`sum(${key})`, 'Combine positive length ratios', parts, 0);
        if (route && route.cost < chosen.cost) chosen = route;
        if (chosen.cost === 2) return chosen;
      }
    }
    return chosen;
  }

  /** Exact signed coefficients of the original rows. A direct route may be cheaper. */
  explain(target: Equation, goal: string): Witness | undefined {
    const v = this.vector(target.powers, false);
    if (!v) return undefined;
    const key = text(target.powers);
    let chosen = this.single(target.powers);
    const weights = this.lattice.combination(v);
    if (weights) {
      const parts: Input[] = [];
      for (const [id, k] of weights)
        parts.push(weighted(this.direct.get(this.insertions[id] ?? ''), k));
      const combined = step(
        `sum(${key})`,
        'Combine positive length ratios',
        parts,
        parts.length ? 0 : 1,
      );
      chosen = best(chosen, combined);
    }
    if (chosen && chosen.cost > 2) chosen = this.pair(target.powers, key, chosen);
    return step(goal, 'Ratio chasing', [chosen, ...target.inputs], 0);
  }
}
