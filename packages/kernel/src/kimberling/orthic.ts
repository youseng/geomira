import { sq, type Corner } from './coordinates';

/** Reduced barycentric polynomials for X(134), X(137), X(139), divided by
 * side a to get trilinears. Substituting sin(2A) proportional to
 * a²(b²+c²−a²) in the ETC expressions produces a common power of
 * cos A cos B cos C. Cancel it before evaluation, including at right triangles. */
function orthicVars(a: Corner, b: Corner, c: Corner) {
  const x = sq(a.side),
    y = sq(b.side),
    z = sq(c.side);
  const p = y + z,
    q = y * z,
    h = x - p;
  return { x, p, q, h, d: sq(y - z), u: h * p + 4 * q };
}

export function x134(a: Corner, b: Corner, c: Corner) {
  const { x, p, q, h, d, u } = orthicVars(a, b, c);
  const tail =
    h ** 4 * sq(x) -
    q * sq(h) * (7 * sq(h) + 14 * h * p + 8 * sq(p)) +
    4 * sq(q) * (3 * sq(h) + 4 * h * p + 3 * sq(p) - 4 * q);
  return a.side * d * u * sq(sq(h) - 2 * q) * tail;
}

export function x137(a: Corner, b: Corner, c: Corner) {
  const { q, h, d, u } = orthicVars(a, b, c);
  return (d * u * (sq(h) - 3 * q)) / a.side;
}

export function x139(a: Corner, b: Corner, c: Corner) {
  const { x, p, q, h, d, u } = orthicVars(a, b, c);
  const tail =
    h ** 4 * (sq(x) + sq(p)) -
    q * sq(h) * (3 * sq(h) - 2 * h * p + 4 * sq(p)) +
    8 * sq(q) * (2 * sq(h) - h * p - 2 * q);
  return (d * (sq(x) - d) * u * (sq(h) - 2 * q) * tail) / a.side;
}
