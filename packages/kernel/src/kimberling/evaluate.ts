import { BAND, EPS } from '@geomira/num/tolerance';
import { barycentrics } from './catalog';
import { NUMERIC, corner, cyclic, type Triple } from './coordinates';

const ROUNDOFF = 32 * Number.EPSILON;

function normalized(w: Triple<number>): Triple<number> | undefined {
  const scale = Math.max(...w.map(Math.abs));
  return scale > 0 && Number.isFinite(scale) ? cyclic(w, (u) => u / scale) : undefined;
}

/** Near a common zero, roundoff alone can give three apparently usable weights.
 * Test their projective ratios under independent changes of the sides on the
 * scale of floating-point roundoff. The cross products cover ideal points too. */
function resolved(i: number, sides: Triple<number>, reference: Triple<number>) {
  return sides.every((_, j) => {
    const nearby: Triple<number> = [
      sides[0] + (j === 0 ? ROUNDOFF : 0),
      sides[1] + (j === 1 ? ROUNDOFF : 0),
      sides[2] + (j === 2 ? ROUNDOFF : 0),
    ];
    const [a, b, c] = nearby;
    const twiceArea = Math.sqrt((a + b + c) * (b + c - a) * (a + c - b) * (a + b - c)) / 2;
    const next = normalized(
      barycentrics(
        NUMERIC,
        i,
        cyclic(nearby, (x, y, z) => corner(x, y, z, twiceArea)),
      ),
    );
    if (!next) return false;
    const [p, q, r] = reference,
      [u, v, w] = next;
    return (
      Math.max(Math.abs(p * v - q * u), Math.abs(q * w - r * v), Math.abs(r * u - p * w)) <= BAND
    );
  });
}

/** Use dimensionless lengths before taking high powers. After a rigid motion
 * equal side lengths may differ by a few ulps. Average ties symmetrically. */
export function triangleWeights(i: number, ux: number, uy: number, vx: number, vy: number) {
  const sides: Triple<number> = [
    Math.hypot(ux - vx, uy - vy),
    Math.hypot(vx, vy),
    Math.hypot(ux, uy),
  ];
  const scale = Math.max(...sides);
  const unit = cyclic(sides, (a, b, c) => {
    const equal = [a, b, c].filter((x) => Math.abs(x - a) <= ROUNDOFF * scale);
    return equal.length === 3 ? 1 : equal.reduce((s, x) => s + x / scale, 0) / equal.length;
  });
  const area = Math.abs((ux / scale) * (vy / scale) - (uy / scale) * (vx / scale));
  const weights = barycentrics(
    NUMERIC,
    i,
    cyclic(unit, (a, b, c) => corner(a, b, c, area)),
  );
  const result = normalized(weights);
  if (result && Math.max(...weights.map(Math.abs)) <= EPS && !resolved(i, unit, result))
    return undefined;
  return result;
}
