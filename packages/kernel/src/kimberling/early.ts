import type { Catalog } from './coordinates';

/** First trilinear coordinate from Kimberling's Encyclopedia of Triangle Centers,
 * https://faculty.evansville.edu/ck6/encyclopedia/ETC.html .
 * X(54)–X(97) use reciprocals of these trilinears (isogonal conjugation). */
export const EARLY: Catalog = {
  5: ({ cosDifference }, _a, b, c) => cosDifference(b, c),
  7: ({ add, sub, mul }, a, b, c) => [mul(b.side, c.side), sub(add(b.side, c.side), a.side)],
  8: ({ add, sub }, a, b, c) => [sub(add(b.side, c.side), a.side), a.side],
  9: ({ add, sub }, a, b, c) => sub(add(b.side, c.side), a.side),
  10: ({ add, mul }, _a, b, c) => mul(mul(b.side, c.side), add(b.side, c.side)),
  11: ({ add, sub, mul, sq }, a, b, c) =>
    mul(mul(mul(b.side, c.side), sub(add(b.side, c.side), a.side)), sq(sub(b.side, c.side))),
  12: ({ add, n, cosDifference }, _a, b, c) => add(n(1), cosDifference(b, c)),
  13: ({ add, mul, n, root3 }, a) => [n(1), add(a.sin, mul(root3(), a.cos))],
  14: ({ sub, mul, n, root3 }, a) => [n(1), sub(a.sin, mul(root3(), a.cos))],
  15: ({ add, mul, root3 }, a) => add(a.sin, mul(root3(), a.cos)),
  16: ({ sub, mul, root3 }, a) => sub(a.sin, mul(root3(), a.cos)),
  17: ({ add, mul, n, root3 }, a) => [n(1), add(mul(root3(), a.sin), a.cos)],
  18: ({ sub, mul, n, root3 }, a) => [n(1), sub(mul(root3(), a.sin), a.cos)],
  19: (_ops, a) => [a.sin, a.cos],
  20: ({ sub, mul }, a, b, c) => sub(a.cos, mul(b.cos, c.cos)),
  21: ({ add, n }, _a, b, c) => [n(1), add(b.cos, c.cos)],
  22: ({ mul, fourthDifference }, a, b, c) => mul(a.side, fourthDifference(a, b, c)),
  23: ({ sub, mul, sq, fourthDifference }, a, b, c) =>
    mul(a.side, sub(fourthDifference(a, b, c), sq(mul(b.side, c.side)))),
  24: (_ops, a) => [a.cos2, a.cos],
  25: ({ mul }, a) => [mul(a.side, a.sin), a.cos],
  26: ({ mul, cos2Moment }, a, b, c) => mul(a.side, cos2Moment(a, b, c)),
  27: ({ add, mul, n }, a, b, c) => [n(1), mul(add(b.side, c.side), a.cos)],
  28: ({ add, mul }, a, b, c) => [a.sin, mul(add(b.side, c.side), a.cos)],
  29: ({ add, mul, n }, a, b, c) => [n(1), mul(a.cos, add(b.cos, c.cos))],
  30: ({ sub, mul, n }, a, b, c) => sub(a.cos, mul(mul(n(2), b.cos), c.cos)),
  31: ({ sq }, a) => sq(a.side),
  32: ({ pow }, a) => pow(a.side, 3),
  33: ({ add, n }, a) => [add(a.cos, n(1)), a.cos],
  34: ({ sub, n }, a) => [sub(a.cos, n(1)), a.cos],
  35: ({ add, mul, n }, a) => add(n(1), mul(n(2), a.cos)),
  36: ({ sub, mul, n }, a) => sub(n(1), mul(n(2), a.cos)),
  37: ({ add }, _a, b, c) => add(b.side, c.side),
  38: ({ add, sq }, _a, b, c) => add(sq(b.side), sq(c.side)),
  39: ({ add, mul, sq }, a, b, c) => mul(a.side, add(sq(b.side), sq(c.side))),
  40: ({ add, sub, n }, a, b, c) => sub(sub(add(b.cos, c.cos), a.cos), n(1)),
  41: ({ add, sub, mul, sq }, a, b, c) => mul(sq(a.side), sub(add(b.side, c.side), a.side)),
  42: ({ add, mul }, a, b, c) => mul(a.side, add(b.side, c.side)),
  43: ({ add, sub, mul }, a, b, c) => sub(mul(a.side, add(b.side, c.side)), mul(b.side, c.side)),
  44: ({ add, sub, mul, n }, a, b, c) => sub(add(b.side, c.side), mul(n(2), a.side)),
  45: ({ add, sub, mul, n }, a, b, c) => sub(mul(n(2), add(b.side, c.side)), a.side),
  46: ({ add, sub }, a, b, c) => sub(add(b.cos, c.cos), a.cos),
  47: (_ops, a) => a.cos2,
  48: (_ops, a) => a.sin2,
  49: ({ sub, mul, n, sq }, a) => mul(a.cos, sub(mul(n(4), sq(a.cos)), n(3))),
  50: ({ sub, mul, n, sq }, a) => mul(a.sin, sub(mul(n(4), sq(a.cos)), n(1))),
  51: ({ mul, sq, cosDifference }, a, b, c) => mul(sq(a.side), cosDifference(b, c)),
  52: ({ mul, cosDifference }, a, b, c) => mul(a.cos2, cosDifference(b, c)),
  53: ({ mul, cosDifference }, a, b, c) => [mul(a.sin, cosDifference(b, c)), a.cos],
  98: ({ add, sub, mul, sq, pow }, a, b, c) => [
    mul(b.side, c.side),
    sub(add(pow(b.side, 4), pow(c.side, 4)), mul(sq(a.side), add(sq(b.side), sq(c.side)))),
  ],
  99: ({ sub, mul, sq }, _a, b, c) => [mul(b.side, c.side), sub(sq(b.side), sq(c.side))],
  100: ({ sub, n }, _a, b, c) => [n(1), sub(b.side, c.side)],
  101: ({ sub }, a, b, c) => [a.side, sub(b.side, c.side)],
  102: ({ add, sub, mul, n, sq, pow }, a, b, c) => {
    const x = a.side,
      y = add(b.side, c.side),
      d = sq(sub(b.side, c.side));
    return [
      x,
      sub(
        add(sub(sub(mul(n(2), pow(x, 4)), mul(y, pow(x, 3))), mul(d, sq(x))), mul(mul(d, y), x)),
        mul(d, sq(y)),
      ),
    ];
  },
  103: ({ add, sub, mul, n, sq, pow }, a, b, c) => {
    const x = a.side,
      y = add(b.side, c.side);
    return [x, sub(sub(mul(n(2), pow(x, 3)), mul(sq(x), y)), mul(sq(sub(b.side, c.side)), y))];
  },
  104: ({ add, sub, n }, _a, b, c) => [n(1), sub(add(b.cos, c.cos), n(1))],
  105: ({ add, sub, mul, n, sq }, a, b, c) => [
    n(1),
    sub(add(sq(b.side), sq(c.side)), mul(a.side, add(b.side, c.side))),
  ],
  106: ({ sub, mul, n }, a, b, c) => [a.side, sub(sub(mul(n(2), a.side), b.side), c.side)],
  107: ({ add, sub, mul, sq }, a, b, c) => [
    mul(b.side, c.side),
    mul(sub(sq(b.side), sq(c.side)), sq(sub(add(sq(b.side), sq(c.side)), sq(a.side)))),
  ],
  108: ({ add, sub, mul, n, sq }, a, b, c) => [
    n(1),
    mul(
      mul(sub(b.side, c.side), sub(add(b.side, c.side), a.side)),
      sub(add(sq(b.side), sq(c.side)), sq(a.side)),
    ),
  ],
  109: ({ add, sub, mul }, a, b, c) => [
    a.side,
    mul(sub(b.side, c.side), sub(add(b.side, c.side), a.side)),
  ],
  110: ({ sub, sq }, a, b, c) => [a.side, sub(sq(b.side), sq(c.side))],
  111: ({ sub, mul, n, sq }, a, b, c) => [
    a.side,
    sub(sub(mul(n(2), sq(a.side)), sq(b.side)), sq(c.side)),
  ],
  112: ({ add, sub, mul, sq }, a, b, c) => [
    a.side,
    mul(sub(sq(b.side), sq(c.side)), sub(add(sq(b.side), sq(c.side)), sq(a.side))),
  ],
};
