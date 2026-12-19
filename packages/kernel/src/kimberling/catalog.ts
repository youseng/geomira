import { EARLY } from './early';
import { LATER } from './later';
import {
  cyclic,
  weights,
  type Arithmetic,
  type Catalog,
  type Corner,
  type Triple,
} from './coordinates';

const COORDINATES: Catalog = { ...EARLY, ...LATER };
// One source for each target, consecutively from X(113) and X(146).
const COMPLEMENTS = [
  74, 98, 99, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112,
] as const;
const ANTICOMPLEMENTS = [74, 98, 99, 100, 101, 102, 103, 104] as const;
const ANTIPODES: Readonly<Partial<Record<number, number>>> = {
  128: 137,
  129: 130,
  131: 136,
  132: 127,
  133: 122,
};

/** Homogeneous reflection of p in q. Retain zero coordinates at
 * singularities and negative weights outside the triangle. */
function antipodal<T>(ops: Arithmetic<T>, p: Triple<T>, q: Triple<T>): Triple<T> {
  const { add, mul, n } = ops;
  const sum = ([a, b, c]: Triple<T>) => add(add(a, b), c);
  const u = mul(n(-1), sum(q)),
    v = mul(n(2), sum(p));
  const coord = (i: 0 | 1 | 2) => add(mul(u, p[i]), mul(v, q[i]));
  return [coord(0), coord(1), coord(2)];
}

/** The ETC complement is (v+w : w+u : u+v). Its inverse is
 * (v+w-u : w+u-v : u+v-w). Antipodes on the nine-point circle are
 * reflections in X(5). Only the requested center's formulas are evaluated. */
export function barycentrics<T>(
  ops: Arithmetic<T>,
  index: number,
  corners: Triple<Corner<T>>,
): Triple<T> {
  const { add, sub } = ops;
  const at = (id: number) => barycentrics(ops, id, corners);
  const complement = COMPLEMENTS[index - 113];
  if (complement !== undefined) return cyclic(at(complement), (_a, b, c) => add(b, c));
  const anticomplement = ANTICOMPLEMENTS[index - 146];
  if (anticomplement !== undefined)
    return cyclic(at(anticomplement), (a, b, c) => sub(add(b, c), a));
  const antipode = ANTIPODES[index];
  if (antipode !== undefined) return antipodal(ops, at(antipode), at(5));
  const reciprocal = index >= 54 && index <= 97;
  const source = !reciprocal ? index : index === 54 ? 5 : index <= 60 ? index - 48 : index - 44;
  const formula = COORDINATES[source];
  if (!formula) throw new Error(`Missing formula for X(${String(index)})`);
  return weights(ops, corners, formula, reciprocal);
}
