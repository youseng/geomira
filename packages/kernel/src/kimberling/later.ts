/** First trilinears for later ETC entries. X(113)–X(127) and X(146)–X(153)
 * are obtained from the corresponding circumcircle points in catalog.ts. */
import {
  cosDifference,
  fourthDifference,
  sq,
  tanHalf,
  type Catalog,
  type Corner,
} from './coordinates';

import { x134, x137, x139 } from './orthic';

function gergonneTerm(a: Corner, b: Corner, c: Corner) {
  return tanHalf(a) / (b.cosHalf + c.cosHalf - a.cosHalf);
}
function nagelTerm(a: Corner, b: Corner, c: Corner) {
  return tanHalf(a) * (b.cosHalf + c.cosHalf - a.cosHalf);
}
function ajimaTerm(a: Corner, b: Corner, c: Corner) {
  return (1 + a.cosHalf) / (1 + a.cosHalf + (1 + b.cosHalf) * (1 + c.cosHalf));
}
function brocardTangent(a: Corner, b: Corner, c: Corner) {
  return (2 * b.side * c.side * a.sin) / (sq(a.side) + sq(b.side) + sq(c.side));
}

export const LATER: Catalog = {
  130: (a, b, c) =>
    a.sin * (b.sin2 + c.sin2) * sq(b.sin2 - c.sin2) * (sq(a.sin2) + b.sin2 * c.sin2),
  134: x134,
  135: (a, b, c) => {
    const [x, y, z] = [a.cos2, b.cos2, c.cos2];
    return b.cos * c.cos * x * (z - y) * (b.sin2 * z * (y - x) + c.sin2 * y * (x - z));
  },
  136: (a, b, c) => {
    const [x, y, z] = [sq(a.side), sq(b.side), sq(c.side)];
    return [sq(y - z) * (sq(x) + sq(y) + sq(z) - 2 * x * (y + z)), a.side * (x - y - z)];
  },
  137: x137,
  138: (a, b, c) => {
    const [x, y, z] = [a.sin2, b.sin2, c.sin2];
    const sum = sq(x) + sq(y) + sq(z);
    return b.cos * c.cos * (3 * sq(x) - sum) * (y * (3 * sq(z) - sum) + z * (3 * sq(y) - sum));
  },
  139: x139,
  140: (a, b, c) => 2 * a.cos + cosDifference(b, c),
  141: (_a, b, c) => b.side * c.side * (sq(b.side) + sq(c.side)),
  142: (a, b, c) => b.side + c.side - sq(b.side - c.side) / a.side,
  143: (a, b, c) => (1 - 2 * a.cos2) * cosDifference(b, c),
  144: (a, b, c) => (tanHalf(b) + tanHalf(c) - tanHalf(a)) / a.sin,
  145: (a, b, c) => b.side * c.side * (3 * a.side - b.side - c.side),
  154: (a, b, c) => sq(a.side) * (a.cos - b.cos * c.cos),
  155: (a, b, c) => a.cos * (sq(b.cos) + sq(c.cos) - sq(a.cos)),
  156: (a, b, c) => {
    const x = sq(a.side),
      p = sq(b.side) + sq(c.side),
      q = sq(b.side * c.side),
      h = x - p;
    return a.side * (x * h ** 3 - q * ((4 * x + p) * h + 4 * q));
  },
  157: (a, b, c) => a.side * (b.side ** 3 * b.cos + c.side ** 3 * c.cos - a.side ** 3 * a.cos),
  158: (a) => [1, sq(a.cos)],
  159: (a, b, c) => {
    const [x, y, z] = [sq(a.side), sq(b.side), sq(c.side)];
    return a.side * ((x + y + z) * a.sin2 + (z - y - x) * b.sin2 + (y - z - x) * c.sin2);
  },
  160: (a, b, c) => {
    const [x, y, z] = [sq(a.side), sq(b.side), sq(c.side)];
    return a.side * ((y + z) * a.sin2 + (z - x) * b.sin2 + (y - x) * c.sin2);
  },
  161: (a, b, c) => {
    const [x, y, z] = [sq(a.side), sq(b.side), sq(c.side)];
    return (
      a.side * ((x + y + z) * sq(a.sin2) + (z - y - x) * sq(b.sin2) + (y - z - x) * sq(c.sin2))
    );
  },
  162: (a, b, c) => [1, (sq(b.side) - sq(c.side)) * (sq(b.side) + sq(c.side) - sq(a.side))],
  163: (a, b, c) => [sq(a.side), sq(b.side) - sq(c.side)],
  164: (a, b, c) => b.sinHalf + c.sinHalf - a.sinHalf,
  165: (a, b, c) => tanHalf(b) + tanHalf(c) - tanHalf(a),
  166: (a, b, c) => gergonneTerm(a, b, c) - gergonneTerm(b, c, a) - gergonneTerm(c, a, b),
  167: (a, b, c) => nagelTerm(b, c, a) + nagelTerm(c, a, b) - nagelTerm(a, b, c),
  168: (a, b, c) => b.side / (1 - b.sinHalf) + c.side / (1 - c.sinHalf) - a.side / (1 - a.sinHalf),
  169: (a, b, c) => b.sin * sq(b.cosHalf) + c.sin * sq(c.cosHalf) - a.sin * sq(a.cosHalf),
  170: (a, b, c) =>
    tanHalf(b) / sq(b.cosHalf) + tanHalf(c) / sq(c.cosHalf) - tanHalf(a) / sq(a.cosHalf),
  171: (a, b, c) => sq(a.side) + b.side * c.side,
  172: (a, b, c) => a.side * (sq(a.side) + b.side * c.side),
  173: (a, b, c) => b.cosHalf + c.cosHalf - a.cosHalf,
  174: (a) => 1 / a.cosHalf,
  175: (a, b, c) => -1 + (b.cosHalf * c.cosHalf) / a.cosHalf,
  176: (a, b, c) => 1 + (b.cosHalf * c.cosHalf) / a.cosHalf,
  177: (a, b, c) => (b.cosHalf + c.cosHalf) / a.cosHalf,
  178: (a, b, c) => (b.cosHalf + c.cosHalf) / a.sin,
  179: (a) => 1 / sq(1 + a.cosHalf),
  180: (a, b, c) => ajimaTerm(b, c, a) + ajimaTerm(c, a, b) - ajimaTerm(a, b, c),
  181: (a, b, c) => (a.side * sq(b.side + c.side)) / (b.side + c.side - a.side),
  182: (a, b, c) => a.cos + a.sin * brocardTangent(a, b, c),
  183: (a, b, c) => sq(b.side * c.side) * (a.cos + a.sin * brocardTangent(a, b, c)),
  184: (a) => sq(a.side) * a.cos,
  185: (a, b, c) => a.cos * (sq(b.cos) + sq(c.cos)),
  186: (a) => [4 * sq(a.cos) - 1, a.cos],
  187: (a, b, c) => a.side * (2 * sq(a.side) - sq(b.side) - sq(c.side)),
  188: (a) => 1 / a.sinHalf,
  189: (a, b, c) => [b.side * c.side, b.cos + c.cos - a.cos - 1],
  190: (_a, b, c) => [b.side * c.side, b.side - c.side],
  191: (a, b, c) =>
    (b.side + c.side - a.side) * (a.side * (b.side + c.side) + b.side * c.side) +
    b.side ** 3 +
    c.side ** 3 -
    a.side ** 3,
  192: (a, b, c) => b.side * c.side * (a.side * (b.side + c.side) - b.side * c.side),
  193: (a, b, c) => (b.cos / b.sin + c.cos / c.sin - a.cos / a.sin) / a.side,
  194: (a, b, c) =>
    b.side * c.side * (sq(a.side) * (sq(b.side) + sq(c.side)) - sq(b.side * c.side)),
  195: (a, b, c) => {
    const x = sq(a.side),
      p = sq(b.side) + sq(c.side),
      q = sq(b.side * c.side),
      h = x - p;
    return a.side * (h ** 4 - q * h * (7 * x - 6 * p) + 8 * sq(q));
  },
  196: (a, b, c) => [(b.cos + c.cos - a.cos - 1) * tanHalf(a), a.cos],
  197: (a, b, c) =>
    a.side * (sq(b.side) * tanHalf(b) + sq(c.side) * tanHalf(c) - sq(a.side) * tanHalf(a)),
  198: (a, b, c) => a.side * (b.cos + c.cos - a.cos - 1),
  199: (a, b, c) =>
    a.side *
    (fourthDifference(a, b, c) +
      (sq(b.side) + sq(c.side) - sq(a.side)) * (a.side * (b.side + c.side) + b.side * c.side)),
  200: (a, b, c) => sq(b.side + c.side - a.side),
};
