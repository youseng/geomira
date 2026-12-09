import { MOVE_RESIDUAL } from '@geomira/num/tolerance';
import type { Rect, Vec2 } from '@geomira/scene/viewport';

export type Sample = (p: Vec2) => readonly (number | null)[];
export function withinMoveTolerance(r: readonly (number | null)[]): boolean {
  return r.length > 0 && r.every((v) => v !== null && Math.abs(v) <= MOVE_RESIDUAL);
}
function valid(v: readonly (number | null)[]): v is readonly number[] {
  return v.length > 0 && v.every((x) => x !== null && Number.isFinite(x));
}
function clip(x: number) {
  return Math.max(0, Math.min(1, x));
}
function derivative(
  at: (p: Vec2) => readonly (number | null)[],
  p: Vec2,
  axis: 'x' | 'y',
  r: readonly number[],
) {
  const h = Math.cbrt(Number.EPSILON);
  const hi = { ...p, [axis]: clip(p[axis] + h) },
    lo = { ...p, [axis]: clip(p[axis] - h) };
  const plus = at(hi),
    minus = at(lo);
  const a = valid(plus) ? plus : r,
    b = valid(minus) ? minus : r;
  const span = (a === r ? p : hi)[axis] - (b === r ? p : lo)[axis];
  return r.map((_, i) => (span ? ((a[i] ?? 0) - (b[i] ?? 0)) / span : 0));
}
function direction(
  a: readonly number[],
  b: readonly number[],
  r: readonly number[],
): Vec2 | undefined {
  const [x = 0, u = 0] = a,
    [y = 0, v = 0] = b,
    [first = 0, second = 0] = r;
  // Solve the Jacobian directly. Normal equations square the condition number and
  // can discard distinct loci that meet at a small angle.
  const det = x * v - y * u;
  if (Math.abs(det) > Number.EPSILON * 16 * Math.hypot(x, y) * Math.hypot(u, v))
    return { x: (y * second - v * first) / det, y: (u * first - x * second) / det };
  // Minimum-norm least-squares correction for one row or parallel rows.
  const norm2 = x * x + y * y + u * u + v * v;
  if (!(norm2 > 0 && Number.isFinite(norm2))) return;
  return { x: -(x * first + u * second) / norm2, y: -(y * first + v * second) / norm2 };
}

/** Damped local least squares in viewport coordinates. Undefined includes stationary nonzero
 * minima, singular domains, points outside the view and an exhausted iteration budget. */
export function refineMove(sample: Sample, box: Rect, seed: Vec2): Vec2 | undefined {
  const w = box.maxX - box.minX,
    h = box.maxY - box.minY;
  if (!(w > 0 && h > 0 && Number.isFinite(w) && Number.isFinite(h))) return;
  const world = (q: Vec2) => ({ x: box.minX + w * q.x, y: box.minY + h * q.y });
  const at = (q: Vec2) => sample(world(q));
  let p = { x: clip((seed.x - box.minX) / w), y: clip((seed.y - box.minY) / h) };
  for (let n = 0; n < 48; n++) {
    const r = at(p);
    if (!valid(r)) return;
    if (withinMoveTolerance(r)) return world(p);
    const d = direction(derivative(at, p, 'x', r), derivative(at, p, 'y', r), r);
    if (!d) return;
    const norm = Math.hypot(...r);
    let moved = false;
    let t = Math.min(1, 0.25 / Math.hypot(d.x, d.y));
    for (let retry = 0; retry < 16 && !moved; retry++) {
      const next = { x: clip(p.x + d.x * t), y: clip(p.y + d.y * t) };
      if (next.x === p.x && next.y === p.y) break;
      const trial = at(next);
      if (valid(trial) && Math.hypot(...trial) < norm) {
        p = next;
        moved = true;
      } else t /= 2;
    }
    if (!moved) return;
  }
  return;
}
