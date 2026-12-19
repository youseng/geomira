import type { Arithmetic, Corner } from './coordinates';

/** Reduced barycentric polynomials for X(134), X(137), X(139), divided by
 * side a to get trilinears. Substituting sin(2A) proportional to
 * a²(b²+c²−a²) in the ETC expressions produces a common power of
 * cos A cos B cos C. Cancel it before evaluation, including at right triangles. */
function orthicVars<T>(algebra: Arithmetic<T>, a: Corner<T>, b: Corner<T>, c: Corner<T>) {
  const { add, sub, mul, n, sq } = algebra;
  const x = sq(a.side),
    y = sq(b.side),
    z = sq(c.side);
  const p = add(y, z),
    q = mul(y, z),
    h = sub(x, p);
  return { x, p, q, h, d: sq(sub(y, z)), u: add(mul(h, p), mul(n(4), q)) };
}

export function x134<T>(algebra: Arithmetic<T>, a: Corner<T>, b: Corner<T>, c: Corner<T>) {
  const { add, sub, mul, n, sq, pow } = algebra;
  const { x, p, q, h, d, u } = orthicVars(algebra, a, b, c);
  const tail = add(
    sub(
      mul(pow(h, 4), sq(x)),
      mul(mul(q, sq(h)), add(add(mul(n(7), sq(h)), mul(mul(n(14), h), p)), mul(n(8), sq(p)))),
    ),
    mul(
      mul(n(4), sq(q)),
      sub(add(add(mul(n(3), sq(h)), mul(mul(n(4), h), p)), mul(n(3), sq(p))), mul(n(4), q)),
    ),
  );
  return mul(mul(mul(mul(a.side, d), u), sq(sub(sq(h), mul(n(2), q)))), tail);
}

export function x137<T>(algebra: Arithmetic<T>, a: Corner<T>, b: Corner<T>, c: Corner<T>) {
  const { sub, mul, div, n, sq } = algebra;
  const { q, h, d, u } = orthicVars(algebra, a, b, c);
  return div(mul(mul(d, u), sub(sq(h), mul(n(3), q))), a.side);
}

export function x139<T>(algebra: Arithmetic<T>, a: Corner<T>, b: Corner<T>, c: Corner<T>) {
  const { add, sub, mul, div, n, sq, pow } = algebra;
  const { x, p, q, h, d, u } = orthicVars(algebra, a, b, c);
  const tail = add(
    sub(
      mul(pow(h, 4), add(sq(x), sq(p))),
      mul(mul(q, sq(h)), add(sub(mul(n(3), sq(h)), mul(mul(n(2), h), p)), mul(n(4), sq(p)))),
    ),
    mul(mul(n(8), sq(q)), sub(sub(mul(n(2), sq(h)), mul(h, p)), mul(n(2), q))),
  );
  return div(mul(mul(mul(mul(d, sub(sq(x), d)), u), sub(sq(h), mul(n(2), q))), tail), a.side);
}
