/** The original integer equations behind the pivot rows. Keys use term names, never column IDs. */
import { CirclePaths } from './circle-paths';
import { DirectionPaths } from './direction-paths';
import { CONST, MODULUS, validVector, type Lattice, type Vector } from './lattice';
import { best, step, type Input, type Witness } from './provenance';

export interface Relation {
  readonly v: Vector;
  readonly rule: string;
  readonly inputs: readonly Input[];
  readonly arc?: { readonly circle: string; readonly direction: number };
}

/** At most this many source rows for a pivot variable in the two-row shortcut search. */
const MAX_PAIR_ROWS = 32;

/** Keep short successful answers only, per completed lattice. */
const MAX_CACHED = 64;
const MAX_CACHED_WEIGHTS = 8;

function negate(v: Vector): Vector {
  return new Map([...v].map(([i, x]) => [i, -x]));
}

/** Reduce the same sign first, whichever orientation was queried first. */
function signedWeights(l: Lattice, target: Vector, reverse: boolean): Vector | undefined {
  if (!reverse) return l.combination(target);
  const w = l.combination(negate(target));
  return w === undefined ? undefined : negate(w);
}

interface Known {
  readonly key: string;
  readonly v: Vector;
}

/** A pair with first term ±row must have this remainder as the second term. */
function remainder(target: Vector, row: Vector, sign: 1 | -1): Vector | undefined {
  const rest = new Map(target);
  for (const [i, x] of row) {
    const a = rest.get(i) ?? 0;
    const b = i === CONST ? (a % MODULUS) - sign * (x % MODULUS) : a - sign * x;
    if (!Number.isSafeInteger(b)) return undefined;
    if (b === 0) rest.delete(i);
    else rest.set(i, b);
  }
  return rest;
}

/**
 * One integer combination is one application with a charge for each signed
 * row. An immediate hypothesis shared between rows, such as the common point
 * on two chords, has a single entry in the replay, and is paid for once.
 */
function combine(key: string, parts: readonly Input[]): Witness | undefined {
  const joint = step(
    `sum(${key})`,
    'Add directed angles modulo 180°',
    parts,
    parts.length === 0 ? 1 : 0,
  );
  if (!joint || joint.inputs.length !== parts.length) return undefined;
  if (joint.inputs.length < 2) return joint;
  let cost = joint.cost;
  const paid = new Set<string>();
  for (const row of joint.inputs)
    for (const premise of row.inputs) {
      if (paid.has(premise.output)) cost -= premise.cost;
      else paid.add(premise.output);
    }
  return { ...joint, cost };
}

export class AngleSources {
  readonly names: string[] = [];
  private readonly original = new Map<number, Witness>();
  private readonly direct = new Map<string, Witness>();
  private readonly paths = new DirectionPaths();
  private readonly circles = new CirclePaths(this.paths);
  private readonly neighbors = new Map<number, Known[]>();
  private readonly cache = new Map<string, { result: Witness; weights: Vector }>();
  private complete: Lattice | undefined;

  finish(l: Lattice): void {
    this.cache.clear();
    this.complete = l;
  }

  /** A stable congruence key, including its sign. The constant is the negative RHS. */
  equation(v: Vector, sign = 1): string {
    const terms: string[] = [];
    for (const [i, k] of v)
      if (i !== CONST) terms.push(`${String(k * sign)}·${this.names[i] ?? ''}`);
    const value = -sign * ((v.get(CONST) ?? 0) % MODULUS);
    const rhs = (value + MODULUS) % MODULUS;
    return `${terms.sort().join(' + ') || '0'} ≡ ${String(rhs)}°`;
  }

  /** Every accepted row retains its source. Identical equations share the cheaper witness. */
  remember(i: number, { v, rule, inputs, arc }: Relation): void {
    this.complete = undefined;
    const key = this.equation(v);
    const source = best(this.direct.get(key), step(key, rule, inputs, 0));
    if (source === undefined) return;
    if (!this.direct.has(key)) {
      this.paths.add(i, v);
      if (arc) this.circles.add(i, v, arc.circle, arc.direction);
      const row = { key, v };
      for (const j of v.keys()) {
        if (j === CONST) continue;
        const bucket = this.neighbors.get(j);
        if (bucket === undefined) this.neighbors.set(j, [row]);
        else if (bucket.length < MAX_PAIR_ROWS) bucket.push(row);
      }
    }
    this.direct.set(key, source);
    this.original.set(i, source);
  }

  /** Use each signed coefficient once. Its absolute size is the row's contribution to cost. */
  private weighted(row: Witness, k: number): Witness | undefined {
    return step(`${String(k)} × (${row.output})`, row.rule, row.inputs, Math.abs(k), k);
  }

  private directRow(
    target: Vector,
    key = this.equation(target),
    opposite = this.equation(target, -1),
  ): Witness | undefined {
    const positive = this.direct.get(key);
    const negative = this.direct.get(opposite);
    let result = positive === undefined ? undefined : this.weighted(positive, 1);
    if (negative !== undefined) result = best(result, this.weighted(negative, -1));
    return result;
  }

  /** One of two summands must involve any chosen non-constant variable of the target. */
  private pair(target: Vector, key: string, initial: Witness | undefined): Witness | undefined {
    let rows: Known[] | undefined;
    let pivot = CONST;
    for (const i of target.keys()) {
      if (i === CONST) continue;
      const bucket = this.neighbors.get(i);
      if (bucket === undefined) return initial;
      if (
        rows === undefined ||
        bucket.length < rows.length ||
        (bucket.length === rows.length && i < pivot)
      ) {
        rows = bucket;
        pivot = i;
      }
    }
    let result = initial;
    for (const row of rows ?? []) {
      const source = this.direct.get(row.key);
      if (source === undefined || source.cost + 2 >= (result?.cost ?? Infinity)) continue;
      for (const sign of [1, -1] as const) {
        const rest = remainder(target, row.v, sign);
        if (rest === undefined) continue;
        const other = this.directRow(rest);
        if (other === undefined) continue;
        const first = this.weighted(source, sign);
        const parts =
          first?.output === other.output ? [this.weighted(source, sign * 2)] : [first, other];
        result = best(result, combine(key, parts));
        if (result?.cost === 2) return result;
      }
    }
    return result;
  }

  /** Memoize only the row combination. Orientation and claim aliases belong to the caller. */
  combination(target: Vector, l: Lattice): Witness | undefined {
    if (!validVector(target)) return undefined;
    const key = this.equation(target);
    const cache = l === this.complete ? this.cache : undefined;
    const hit = cache?.get(key);
    if (hit !== undefined) return hit.result;
    const opposite = this.equation(target, -1);
    const direct = this.directRow(target, key, opposite);
    if (direct?.cost === 1) return direct;
    const reverse = cache?.get(opposite);
    const weights =
      reverse === undefined ? signedWeights(l, target, opposite < key) : negate(reverse.weights);
    if (weights === undefined) return direct;
    const result = this.solve(target, key, direct, weights);
    if (
      result !== undefined &&
      cache !== undefined &&
      cache.size < MAX_CACHED &&
      weights.size <= MAX_CACHED_WEIGHTS
    )
      cache.set(key, { result, weights });
    return result;
  }

  private solve(target: Vector, key: string, direct: Witness | undefined, weights: Vector) {
    let result = (direct?.cost ?? Infinity) > 2 ? this.pair(target, key, direct) : direct;
    if ((result?.cost ?? Infinity) <= 2 && weights.size > 1) return result;
    for (const path of this.paths.weights(target)) result = best(result, this.sum(key, path));
    result = best(result, this.sum(key, weights));
    if ((result?.cost ?? Infinity) > 4)
      for (const w of this.circles.weights(target)) result = best(result, this.sum(key, w));
    return result;
  }

  private sum(key: string, weights: Vector) {
    const parts: Input[] = [];
    for (const [i, w] of weights) {
      const raw = this.original.get(i);
      if (raw === undefined) return undefined;
      const source = this.direct.get(raw.output) ?? raw;
      parts.push(this.weighted(source, w));
    }
    return combine(key, parts);
  }
}
