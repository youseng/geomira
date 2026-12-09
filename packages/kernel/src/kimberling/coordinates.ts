/** Homogeneous trilinears, in cyclic order A, B, C. A fraction is kept as a pair
 * until all three coordinates are known, so a single pole gives a vertex. */
export interface Corner {
  readonly side: number;
  readonly cos: number;
  readonly sin: number;
  readonly cos2: number;
  readonly sin2: number;
  readonly cosHalf: number;
  readonly sinHalf: number;
}
export type Triple<T> = readonly [T, T, T];
export type Fraction = number | readonly [number, number];
export type Coordinate = (a: Corner, b: Corner, c: Corner) => Fraction;
export type Catalog = Readonly<Partial<Record<number, Coordinate>>>;

export const sq = (x: number) => x * x;
export const tanHalf = (a: Corner) => a.sinHalf / a.cosHalf;
export const cosDifference = (b: Corner, c: Corner) => b.cos * c.cos + b.sin * c.sin;
export const fourthDifference = (a: Corner, b: Corner, c: Corner) =>
  b.side ** 4 + c.side ** 4 - a.side ** 4;
export const cos2Moment = (a: Corner, b: Corner, c: Corner) =>
  sq(b.side) * b.cos2 + sq(c.side) * c.cos2 - sq(a.side) * a.cos2;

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

export function weights(
  corners: Triple<Corner>,
  f: Coordinate,
  reciprocal: boolean,
): Triple<number> {
  const fractions = cyclic(corners, (a, b, c) => {
    const value = f(a, b, c);
    const [n, d] = typeof value === 'number' ? [value, 1] : value;
    return reciprocal ? ([a.side * d, n] as const) : ([a.side * n, d] as const);
  });
  return cyclic(fractions, ([n], [, d2], [, d3]) => n * d2 * d3);
}
