/**
 * An integer lattice of linear congruences (ADR-0039): angle chasing as linear algebra. Each
 * known fact is a row Σ aᵢ·xᵢ ≡ c (mod 180°) over direction variables, stored as the integer
 * vector (a, −c) with the constant in the last column; the row (0, …, 0, 180) is always in. A
 * candidate congruence FOLLOWS iff its vector is an INTEGER combination of the rows: integer
 * combinations of true congruences mod 180° are true, rational ones are not (2x ≡ 0 does not
 * give x ≡ 0), so the test is lattice membership, not a rational span.
 *
 * The rows are kept in echelon form over Z (each row's first non-zero column is its pivot,
 * pivots distinct, pivot entries positive); a row is inserted by the Euclidean algorithm on
 * pivot entries, a vector is reduced pivot by pivot. Exact: every entry is a safe integer, and
 * an insertion that would leave the safe range is dropped (the lattice then knows less, which is
 * sound: a derivation is only ever missed, never invented).
 */

/** A sparse integer vector: column → coefficient (never 0). */
export type Vector = Map<number, number>;

/** The constant column (after every variable). */
export const CONST = 2 ** 30;

/** Degrees in the modulus of directed angles. */
export const MODULUS = 180;

function minColumn(v: Vector): number | undefined {
  let m: number | undefined;
  for (const k of v.keys()) if (m === undefined || k < m) m = k;
  return m;
}

/** Only exact integer congruences can participate, even before the first pivot. */
export function validVector(v: Vector): boolean {
  for (const x of v.values()) if (!Number.isSafeInteger(x)) return false;
  return true;
}

/** a − q·b, or undefined when an entry would leave the safe integers. */
function axpy(a: Vector, q: number, b: Vector): Vector | undefined {
  const out = new Map(a);
  for (const [k, x] of b) {
    // A subsequent subtraction can return to the safe range after a rounded product.
    const product = q * x;
    if (!Number.isSafeInteger(product)) return undefined;
    const y = (out.get(k) ?? 0) - product;
    if (!Number.isSafeInteger(y)) return undefined;
    if (y === 0) out.delete(k);
    else out.set(k, y);
  }
  return out;
}

function negate(v: Vector): Vector {
  return new Map([...v].map(([k, x]) => [k, -x]));
}

/** Pivot row and a combination of original input rows giving it modulo MODULUS. */
interface BasisRow {
  readonly v: Vector;
  readonly weights: Vector;
}

/** Cap the support even when a long Euclidean reduction would make it dense. */
const MAX_SUPPORT = 256;

/** Reduction by the modulus itself needs no input row or coefficient. */
function normalize(row: Vector): Vector {
  const v = new Map<number, number>();
  for (const [k, x] of row) {
    const y = k === CONST ? ((x % MODULUS) + MODULUS) % MODULUS : x;
    if (y !== 0) v.set(k, y);
  }
  return v;
}

/** Reduce two rows together. Changing either without the other would invalidate its witness. */
function subtract(a: BasisRow, q: number, b: BasisRow): BasisRow | undefined {
  const v = axpy(a.v, q, b.v);
  const weights = axpy(a.weights, q, b.weights);
  if (v === undefined || weights === undefined || weights.size > MAX_SUPPORT) return undefined;
  return { v, weights };
}

function positive(row: BasisRow, p: number): BasisRow {
  return (row.v.get(p) ?? 0) < 0 ? { v: negate(row.v), weights: negate(row.weights) } : row;
}

/** Replace a pivot only when the old one cannot divide out the arriving row. */
function eliminate(old: BasisRow, row: BasisRow, p: number) {
  let a = old;
  let b = row;
  const x = old.v.get(p) ?? 1;
  const y = row.v.get(p) ?? 0;
  if (y % x === 0) {
    const rest = subtract(row, y / x, old);
    return rest === undefined ? undefined : { pivot: old, rest };
  }
  // Euclidean algorithm. The pivot retains the gcd, the remainder has a zero at p.
  while ((b.v.get(p) ?? 0) !== 0) {
    const q = Math.trunc((a.v.get(p) ?? 0) / (b.v.get(p) ?? 1));
    const r = subtract(a, q, b);
    if (r === undefined) return undefined;
    a = b;
    b = r;
  }
  return { pivot: positive(a, p), rest: b };
}

export class Lattice {
  private readonly rows = new Map<number, BasisRow>();
  private inputs = 0;

  constructor() {
    this.rows.set(CONST, { v: new Map([[CONST, MODULUS]]), weights: new Map() });
  }

  /** Pivot rows are immutable. Later insertions replace entries only in the receiving copy. */
  clone(): Lattice {
    const copy = new Lattice();
    copy.inputs = this.inputs;
    for (const [k, r] of this.rows) copy.rows.set(k, r);
    return copy;
  }

  /** The number of rows (the modulus row included). */
  get size(): number {
    return this.rows.size;
  }

  /** Insert atomically. A rejected row leaves no partial pivot change or dangling reference. */
  insert(row: Vector): boolean {
    const i = this.inputs++;
    if (!validVector(row)) return false;
    let r: BasisRow = { v: normalize(row), weights: new Map([[i, 1]]) };
    const changes = new Map<number, BasisRow>();
    for (;;) {
      const p = minColumn(r.v);
      if (p === undefined) break;
      const old = this.rows.get(p);
      if (old === undefined) {
        changes.set(p, positive(r, p));
        break;
      }
      const result = eliminate(old, r, p);
      if (result === undefined) return false;
      if (result.pivot !== old) changes.set(p, result.pivot);
      r = result.rest;
      if (r.v.has(CONST)) r = { v: normalize(r.v), weights: r.weights };
    }
    for (const [p, v] of changes) this.rows.set(p, v);
    return true;
  }

  /** Membership alone (the screening path) never expands witnesses. */
  contains(vector: Vector): boolean {
    return this.reduce(vector);
  }

  /** Signed weights by zero-based insertion number. Undefined if no safe witness was found. */
  combination(vector: Vector): Vector | undefined {
    const out = { weights: new Map<number, number>() };
    return this.reduce(vector, out) ? out.weights : undefined;
  }

  private reduce(vector: Vector, out?: { weights: Vector }): boolean {
    if (!validVector(vector)) return false;
    let v: Vector | undefined = normalize(vector);
    for (;;) {
      const p = minColumn(v);
      if (p === undefined) return true;
      const row = this.rows.get(p);
      const x = v.get(p) ?? 0;
      const pivot = row?.v.get(p);
      if (row === undefined || pivot === undefined || x % pivot !== 0) return false;
      const q = x / pivot;
      v = axpy(v, q, row.v);
      if (v === undefined) return false;
      if (v.has(CONST)) v = normalize(v);
      if (out !== undefined) {
        const weights = axpy(out.weights, -q, row.weights);
        if (weights === undefined || weights.size > MAX_SUPPORT) return false;
        out.weights = weights;
      }
    }
  }
}
