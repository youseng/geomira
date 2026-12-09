import { EARLY } from './early';
import { LATER } from './later';
import { cyclic, weights, type Catalog, type Corner, type Triple } from './coordinates';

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

const sum = ([u, v, w]: Triple<number>) => u + v + w;

/** Affine combination in homogeneous barycentrics. Retains zero coordinates
 * at a singularity and works for negative weights outside the triangle. */
function combine(p: Triple<number>, q: Triple<number>, k: number): Triple<number> {
  const u = (1 - k) * sum(q),
    v = k * sum(p);
  return [u * p[0] + v * q[0], u * p[1] + v * q[1], u * p[2] + v * q[2]];
}

/** The ETC complement is (v+w : w+u : u+v). Its inverse is
 * (v+w-u : w+u-v : u+v-w). Antipodes on the nine-point circle are
 * reflections in X(5). Only the requested center's formulas are evaluated. */
export function barycentrics(index: number, corners: Triple<Corner>): Triple<number> {
  const complement = COMPLEMENTS[index - 113];
  if (complement !== undefined)
    return cyclic(barycentrics(complement, corners), (_a, b, c) => b + c);
  const anticomplement = ANTICOMPLEMENTS[index - 146];
  if (anticomplement !== undefined)
    return cyclic(barycentrics(anticomplement, corners), (a, b, c) => b + c - a);
  const antipode = ANTIPODES[index];
  if (antipode !== undefined)
    return combine(barycentrics(antipode, corners), barycentrics(5, corners), 2);
  const reciprocal = index >= 54 && index <= 97;
  const source = !reciprocal ? index : index === 54 ? 5 : index <= 60 ? index - 48 : index - 44;
  const formula = COORDINATES[source];
  if (!formula) throw new Error(`Missing formula for X(${String(index)})`);
  return weights(corners, formula, reciprocal);
}
