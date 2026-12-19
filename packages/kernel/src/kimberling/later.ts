import type { Catalog, Arithmetic, Corner } from './coordinates';
import { x134, x137, x139 } from './orthic';

/** First trilinears for later ETC entries. X(113)–X(127) and X(146)–X(153)
 * are obtained from the corresponding circumcircle points in catalog.ts. */
function gergonneTerm<T>(algebra: Arithmetic<T>, a: Corner<T>, b: Corner<T>, c: Corner<T>) {
  const { add, sub, div, tanHalf } = algebra;
  return div(tanHalf(a), sub(add(b.cosHalf, c.cosHalf), a.cosHalf));
}

function nagelTerm<T>(algebra: Arithmetic<T>, a: Corner<T>, b: Corner<T>, c: Corner<T>) {
  const { add, sub, mul, tanHalf } = algebra;
  return mul(tanHalf(a), sub(add(b.cosHalf, c.cosHalf), a.cosHalf));
}

function ajimaTerm<T>(algebra: Arithmetic<T>, a: Corner<T>, b: Corner<T>, c: Corner<T>) {
  const { add, mul, div, n } = algebra;
  return div(
    add(n(1), a.cosHalf),
    add(add(n(1), a.cosHalf), mul(add(n(1), b.cosHalf), add(n(1), c.cosHalf))),
  );
}

function brocardTangent<T>(algebra: Arithmetic<T>, a: Corner<T>, b: Corner<T>, c: Corner<T>) {
  const { add, mul, div, n, sq } = algebra;
  return div(
    mul(mul(mul(n(2), b.side), c.side), a.sin),
    add(add(sq(a.side), sq(b.side)), sq(c.side)),
  );
}

export const LATER: Catalog = {
  130: ({ add, sub, mul, sq }, a, b, c) =>
    mul(
      mul(mul(a.sin, add(b.sin2, c.sin2)), sq(sub(b.sin2, c.sin2))),
      add(sq(a.sin2), mul(b.sin2, c.sin2)),
    ),
  134: x134,
  135: ({ add, sub, mul }, a, b, c) => {
    const [x, y, z] = [a.cos2, b.cos2, c.cos2];
    return mul(
      mul(mul(mul(b.cos, c.cos), x), sub(z, y)),
      add(mul(mul(b.sin2, z), sub(y, x)), mul(mul(c.sin2, y), sub(x, z))),
    );
  },
  136: ({ add, sub, mul, n, sq }, a, b, c) => {
    const [x, y, z] = [sq(a.side), sq(b.side), sq(c.side)];
    return [
      mul(sq(sub(y, z)), sub(add(add(sq(x), sq(y)), sq(z)), mul(mul(n(2), x), add(y, z)))),
      mul(a.side, sub(sub(x, y), z)),
    ];
  },
  137: x137,
  138: ({ add, sub, mul, n, sq }, a, b, c) => {
    const [x, y, z] = [a.sin2, b.sin2, c.sin2];
    const sum = add(add(sq(x), sq(y)), sq(z));
    return mul(
      mul(mul(b.cos, c.cos), sub(mul(n(3), sq(x)), sum)),
      add(mul(y, sub(mul(n(3), sq(z)), sum)), mul(z, sub(mul(n(3), sq(y)), sum))),
    );
  },
  139: x139,
  140: ({ add, mul, n, cosDifference }, a, b, c) => add(mul(n(2), a.cos), cosDifference(b, c)),
  141: ({ add, mul, sq }, _a, b, c) => mul(mul(b.side, c.side), add(sq(b.side), sq(c.side))),
  142: ({ add, sub, div, sq }, a, b, c) =>
    sub(add(b.side, c.side), div(sq(sub(b.side, c.side)), a.side)),
  143: ({ sub, mul, n, cosDifference }, a, b, c) =>
    mul(sub(n(1), mul(n(2), a.cos2)), cosDifference(b, c)),
  144: ({ add, sub, div, tanHalf }, a, b, c) =>
    div(sub(add(tanHalf(b), tanHalf(c)), tanHalf(a)), a.sin),
  145: ({ sub, mul, n }, a, b, c) =>
    mul(mul(b.side, c.side), sub(sub(mul(n(3), a.side), b.side), c.side)),
  154: ({ sub, mul, sq }, a, b, c) => mul(sq(a.side), sub(a.cos, mul(b.cos, c.cos))),
  155: ({ add, sub, mul, sq }, a, b, c) => mul(a.cos, sub(add(sq(b.cos), sq(c.cos)), sq(a.cos))),
  156: ({ add, sub, mul, n, sq, pow }, a, b, c) => {
    const x = sq(a.side),
      p = add(sq(b.side), sq(c.side)),
      q = sq(mul(b.side, c.side)),
      h = sub(x, p);
    return mul(
      a.side,
      sub(mul(x, pow(h, 3)), mul(q, add(mul(add(mul(n(4), x), p), h), mul(n(4), q)))),
    );
  },
  157: ({ add, sub, mul, pow }, a, b, c) =>
    mul(
      a.side,
      sub(add(mul(pow(b.side, 3), b.cos), mul(pow(c.side, 3), c.cos)), mul(pow(a.side, 3), a.cos)),
    ),
  158: ({ n, sq }, a) => [n(1), sq(a.cos)],
  159: ({ add, sub, mul, sq }, a, b, c) => {
    const [x, y, z] = [sq(a.side), sq(b.side), sq(c.side)];
    return mul(
      a.side,
      add(
        add(mul(add(add(x, y), z), a.sin2), mul(sub(sub(z, y), x), b.sin2)),
        mul(sub(sub(y, z), x), c.sin2),
      ),
    );
  },
  160: ({ add, sub, mul, sq }, a, b, c) => {
    const [x, y, z] = [sq(a.side), sq(b.side), sq(c.side)];
    return mul(
      a.side,
      add(add(mul(add(y, z), a.sin2), mul(sub(z, x), b.sin2)), mul(sub(y, x), c.sin2)),
    );
  },
  161: ({ add, sub, mul, sq }, a, b, c) => {
    const [x, y, z] = [sq(a.side), sq(b.side), sq(c.side)];
    return mul(
      a.side,
      add(
        add(mul(add(add(x, y), z), sq(a.sin2)), mul(sub(sub(z, y), x), sq(b.sin2))),
        mul(sub(sub(y, z), x), sq(c.sin2)),
      ),
    );
  },
  162: ({ add, sub, mul, n, sq }, a, b, c) => [
    n(1),
    mul(sub(sq(b.side), sq(c.side)), sub(add(sq(b.side), sq(c.side)), sq(a.side))),
  ],
  163: ({ sub, sq }, a, b, c) => [sq(a.side), sub(sq(b.side), sq(c.side))],
  164: ({ add, sub }, a, b, c) => sub(add(b.sinHalf, c.sinHalf), a.sinHalf),
  165: ({ add, sub, tanHalf }, a, b, c) => sub(add(tanHalf(b), tanHalf(c)), tanHalf(a)),
  166: (algebra, a, b, c) => {
    const { sub } = algebra;
    return sub(
      sub(gergonneTerm(algebra, a, b, c), gergonneTerm(algebra, b, c, a)),
      gergonneTerm(algebra, c, a, b),
    );
  },
  167: (algebra, a, b, c) => {
    const { add, sub } = algebra;
    return sub(
      add(nagelTerm(algebra, b, c, a), nagelTerm(algebra, c, a, b)),
      nagelTerm(algebra, a, b, c),
    );
  },
  168: ({ add, sub, div, n }, a, b, c) =>
    sub(
      add(div(b.side, sub(n(1), b.sinHalf)), div(c.side, sub(n(1), c.sinHalf))),
      div(a.side, sub(n(1), a.sinHalf)),
    ),
  169: ({ add, sub, mul, sq }, a, b, c) =>
    sub(add(mul(b.sin, sq(b.cosHalf)), mul(c.sin, sq(c.cosHalf))), mul(a.sin, sq(a.cosHalf))),
  170: ({ add, sub, div, sq, tanHalf }, a, b, c) =>
    sub(
      add(div(tanHalf(b), sq(b.cosHalf)), div(tanHalf(c), sq(c.cosHalf))),
      div(tanHalf(a), sq(a.cosHalf)),
    ),
  171: ({ add, mul, sq }, a, b, c) => add(sq(a.side), mul(b.side, c.side)),
  172: ({ add, mul, sq }, a, b, c) => mul(a.side, add(sq(a.side), mul(b.side, c.side))),
  173: ({ add, sub }, a, b, c) => sub(add(b.cosHalf, c.cosHalf), a.cosHalf),
  174: ({ div, n }, a) => div(n(1), a.cosHalf),
  175: ({ add, mul, div, n }, a, b, c) => add(n(-1), div(mul(b.cosHalf, c.cosHalf), a.cosHalf)),
  176: ({ add, mul, div, n }, a, b, c) => add(n(1), div(mul(b.cosHalf, c.cosHalf), a.cosHalf)),
  177: ({ add, div }, a, b, c) => div(add(b.cosHalf, c.cosHalf), a.cosHalf),
  178: ({ add, div }, a, b, c) => div(add(b.cosHalf, c.cosHalf), a.sin),
  179: ({ add, div, n, sq }, a) => div(n(1), sq(add(n(1), a.cosHalf))),
  180: (algebra, a, b, c) => {
    const { add, sub } = algebra;
    return sub(
      add(ajimaTerm(algebra, b, c, a), ajimaTerm(algebra, c, a, b)),
      ajimaTerm(algebra, a, b, c),
    );
  },
  181: ({ add, sub, mul, div, sq }, a, b, c) =>
    div(mul(a.side, sq(add(b.side, c.side))), sub(add(b.side, c.side), a.side)),
  182: (algebra, a, b, c) => {
    const { add, mul } = algebra;
    return add(a.cos, mul(a.sin, brocardTangent(algebra, a, b, c)));
  },
  183: (algebra, a, b, c) => {
    const { add, mul, sq } = algebra;
    return mul(sq(mul(b.side, c.side)), add(a.cos, mul(a.sin, brocardTangent(algebra, a, b, c))));
  },
  184: ({ mul, sq }, a) => mul(sq(a.side), a.cos),
  185: ({ add, mul, sq }, a, b, c) => mul(a.cos, add(sq(b.cos), sq(c.cos))),
  186: ({ sub, mul, n, sq }, a) => [sub(mul(n(4), sq(a.cos)), n(1)), a.cos],
  187: ({ sub, mul, n, sq }, a, b, c) =>
    mul(a.side, sub(sub(mul(n(2), sq(a.side)), sq(b.side)), sq(c.side))),
  188: ({ div, n }, a) => div(n(1), a.sinHalf),
  189: ({ add, sub, mul, n }, a, b, c) => [
    mul(b.side, c.side),
    sub(sub(add(b.cos, c.cos), a.cos), n(1)),
  ],
  190: ({ sub, mul }, _a, b, c) => [mul(b.side, c.side), sub(b.side, c.side)],
  191: ({ add, sub, mul, pow }, a, b, c) =>
    sub(
      add(
        add(
          mul(
            sub(add(b.side, c.side), a.side),
            add(mul(a.side, add(b.side, c.side)), mul(b.side, c.side)),
          ),
          pow(b.side, 3),
        ),
        pow(c.side, 3),
      ),
      pow(a.side, 3),
    ),
  192: ({ add, sub, mul }, a, b, c) =>
    mul(mul(b.side, c.side), sub(mul(a.side, add(b.side, c.side)), mul(b.side, c.side))),
  193: ({ add, sub, div }, a, b, c) =>
    div(sub(add(div(b.cos, b.sin), div(c.cos, c.sin)), div(a.cos, a.sin)), a.side),
  194: ({ add, sub, mul, sq }, a, b, c) =>
    mul(
      mul(b.side, c.side),
      sub(mul(sq(a.side), add(sq(b.side), sq(c.side))), sq(mul(b.side, c.side))),
    ),
  195: ({ add, sub, mul, n, sq, pow }, a, b, c) => {
    const x = sq(a.side),
      p = add(sq(b.side), sq(c.side)),
      q = sq(mul(b.side, c.side)),
      h = sub(x, p);
    return mul(
      a.side,
      add(sub(pow(h, 4), mul(mul(q, h), sub(mul(n(7), x), mul(n(6), p)))), mul(n(8), sq(q))),
    );
  },
  196: ({ add, sub, mul, n, tanHalf }, a, b, c) => [
    mul(sub(sub(add(b.cos, c.cos), a.cos), n(1)), tanHalf(a)),
    a.cos,
  ],
  197: ({ add, sub, mul, sq, tanHalf }, a, b, c) =>
    mul(
      a.side,
      sub(
        add(mul(sq(b.side), tanHalf(b)), mul(sq(c.side), tanHalf(c))),
        mul(sq(a.side), tanHalf(a)),
      ),
    ),
  198: ({ add, sub, mul, n }, a, b, c) => mul(a.side, sub(sub(add(b.cos, c.cos), a.cos), n(1))),
  199: ({ add, sub, mul, sq, fourthDifference }, a, b, c) =>
    mul(
      a.side,
      add(
        fourthDifference(a, b, c),
        mul(
          sub(add(sq(b.side), sq(c.side)), sq(a.side)),
          add(mul(a.side, add(b.side, c.side)), mul(b.side, c.side)),
        ),
      ),
    ),
  200: ({ add, sub, sq }, a, b, c) => sq(sub(add(b.side, c.side), a.side)),
};
