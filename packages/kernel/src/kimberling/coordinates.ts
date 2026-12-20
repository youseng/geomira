/** Homogeneous trilinears, in cyclic order A, B, C. A fraction is kept as a pair
 * until all three coordinates are known, so a single pole gives a vertex. */
export interface Corner<T = number> {
  readonly side: T;
  readonly cos: T;
  readonly sin: T;
  readonly cos2: T;
  readonly sin2: T;
  readonly cosHalf: T;
  readonly sinHalf: T;
}
export type Triple<T> = readonly [T, T, T];
type Fraction<T> = T | readonly [T, T];
type Coordinate = <T>(ops: Arithmetic<T>, a: Corner<T>, b: Corner<T>, c: Corner<T>) => Fraction<T>;
export type Catalog = Readonly<Partial<Record<number, Coordinate>>>;

/** ADR-0126. Each catalog formula is evaluated with the caller's
 * arithmetic, preserving the drawing evaluator's operation order. */
interface Scalar<T> {
  readonly add: (a: T, b: T) => T;
  readonly sub: (a: T, b: T) => T;
  readonly mul: (a: T, b: T) => T;
  readonly div: (a: T, b: T) => T;
  readonly n: (x: number) => T;
  readonly pow: (x: T, exponent: 3 | 4) => T;
  readonly root3: () => T;
}
export interface Arithmetic<T> extends Scalar<T> {
  readonly sq: (x: T) => T;
  readonly tanHalf: (a: Corner<T>) => T;
  readonly cosDifference: (b: Corner<T>, c: Corner<T>) => T;
  readonly fourthDifference: (a: Corner<T>, b: Corner<T>, c: Corner<T>) => T;
  readonly cos2Moment: (a: Corner<T>, b: Corner<T>, c: Corner<T>) => T;
}

export function arithmetic<T>(ops: Scalar<T>): Arithmetic<T> {
  const { add, sub, mul, div, pow } = ops;
  const sq = (x: T) => mul(x, x);
  return {
    ...ops,
    sq,
    tanHalf: (a) => div(a.sinHalf, a.cosHalf),
    cosDifference: (b, c) => add(mul(b.cos, c.cos), mul(b.sin, c.sin)),
    fourthDifference: (a, b, c) => sub(add(pow(b.side, 4), pow(c.side, 4)), pow(a.side, 4)),
    cos2Moment: (a, b, c) =>
      sub(add(mul(sq(b.side), b.cos2), mul(sq(c.side), c.cos2)), mul(sq(a.side), a.cos2)),
  };
}

// The numerical catalog checks finite homogeneous weights after evaluating
// a formula. Preserve its treatment of poles and floating-point powers.
export const NUMERIC = Object.freeze(
  arithmetic<number>({
    n: (x) => x,
    root3: () => Math.sqrt(3),
    pow: (x, k) => x ** k,
    add: (x, y) => x + y,
    sub: (x, y) => x - y,
    mul: (x, y) => x * y,
    div: (x, y) => x / y,
  }),
);
export function cyclic<T, U>([a, b, c]: Triple<T>, f: (a: T, b: T, c: T) => U): Triple<U> {
  return [f(a, b, c), f(b, c, a), f(c, a, b)];
}

export function corner(a: number, b: number, c: number, twiceArea: number): Corner {
  if (a === b && b === c)
    return {
      side: a,
      cos: 0.5,
      sin: Math.sqrt(3) / 2,
      cos2: -0.5,
      sin2: Math.sqrt(3) / 2,
      cosHalf: Math.sqrt(3) / 2,
      sinHalf: 0.5,
    };
  const dot = b * b + c * c - a * a;
  const right = Math.abs(dot) <= 32 * Number.EPSILON * Math.max(a * a, b * b, c * c);
  const cos = right ? 0 : Math.max(-1, Math.min(1, dot / (2 * b * c)));
  const sin = twiceArea / (b * c);
  // Half-angle identities in side lengths retain accuracy near zero and pi.
  const cosHalf = Math.sqrt(Math.max(0, ((a + b + c) * (b + c - a)) / (4 * b * c)));
  const sinHalf = Math.sqrt(Math.max(0, ((a + b - c) * (a + c - b)) / (4 * b * c)));
  return { side: a, cos, sin, cos2: 2 * cos * cos - 1, sin2: 2 * sin * cos, cosHalf, sinHalf };
}

// The numeric and interval scalars are never tuples.
function isPair<T>(v: Fraction<T>): v is readonly [T, T] {
  return Array.isArray(v);
}

export function weights<T>(
  ops: Arithmetic<T>,
  corners: Triple<Corner<T>>,
  f: Coordinate,
  reciprocal: boolean,
): Triple<T> {
  const { mul, n } = ops;
  const fractions = cyclic(corners, (a, b, c): readonly [T, T] => {
    const value = f(ops, a, b, c);
    const [p, q] = isPair(value) ? value : [value, n(1)];
    return reciprocal ? [mul(a.side, q), p] : [mul(a.side, p), q];
  });
  return cyclic(fractions, ([p], [, q], [, r]) => mul(mul(p, q), r));
}
