import { MOVE_RESIDUAL } from '@geomira/num/tolerance';
import type { Rect, Vec2 } from '@geomira/scene/viewport';
import { MOVE_DECIMALS } from './move-config';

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
interface Row {
  x: number;
  y: number;
  residual: number;
}

/** A Givens rotation eliminates one derivative while preserving the sum of squares. */
function eliminate(pivot: Row, row: Row, axis: 'x' | 'y') {
  if (row[axis] === 0) return;
  const norm = Math.hypot(pivot[axis], row[axis]);
  const c = pivot[axis] / norm,
    s = row[axis] / norm;
  for (const key of ['x', 'y', 'residual'] as const) {
    const u = pivot[key],
      v = row[key];
    pivot[key] = c * u + s * v;
    row[key] = c * v - s * u;
  }
  row[axis] = 0;
}

function direction(
  a: readonly number[],
  b: readonly number[],
  r: readonly number[],
): Vec2 | undefined {
  const rows = r.map((residual, i) => ({ x: a[i] ?? 0, y: b[i] ?? 0, residual }));
  const [top, bottom = { x: 0, y: 0, residual: 0 }, ...remaining] = rows;
  if (!top) return;
  // Reduce a taller Jacobian to two rows by QR. The remaining residuals are
  // independent of the step. The line search still checks every original row.
  if (remaining.length) {
    eliminate(top, bottom, 'x');
    for (const row of remaining) {
      eliminate(top, row, 'x');
      eliminate(bottom, row, 'y');
    }
  }
  const { x, y, residual: first } = top,
    { x: u, y: v, residual: second } = bottom;
  // Solve directly. Normal equations can lose a shallow crossing.
  const det = x * v - y * u;
  const scale = remaining.length
    ? Math.hypot(...a) * Math.hypot(...b)
    : Math.hypot(x, y) * Math.hypot(u, v);
  if (Math.abs(det) > Number.EPSILON * 16 * scale)
    return { x: (y * second - v * first) / det, y: (u * first - x * second) / det };
  // Minimum-norm correction for a single condition or parallel rows.
  const norm2 = x * x + y * y + u * u + v * v;
  if (!(norm2 > 0 && Number.isFinite(norm2))) return;
  return { x: -(x * first + u * second) / norm2, y: -(y * first + v * second) / norm2 };
}

function improve(at: Sample, p: Vec2, r: readonly number[], attempts = 16): Vec2 | undefined {
  const d = direction(derivative(at, p, 'x', r), derivative(at, p, 'y', r), r);
  if (!d) return;
  const norm = Math.hypot(...r);
  let t = Math.min(1, 0.25 / Math.hypot(d.x, d.y));
  for (let retry = 0; retry < attempts; retry++) {
    const next = { x: clip(p.x + d.x * t), y: clip(p.y + d.y * t) };
    if (next.x === p.x && next.y === p.y) return;
    const trial = at(next);
    if (valid(trial) && Math.hypot(...trial) < norm) return next;
    t /= 2;
  }
  return;
}

/** The view transform can turn 1 into 0.9999999999999996. Try the displayed
 * coordinates only within roundoff, in view, and with zero error in every row. */
function witness(sample: Sample, box: Rect, p: Vec2): Vec2 {
  function display(value: number, min: number, max: number) {
    const q = Number(value.toFixed(MOVE_DECIMALS));
    const roundoff = Number.EPSILON * 16 * Math.max(Math.abs(min), Math.abs(max));
    return q >= min && q <= max && Math.abs(q - value) <= roundoff ? q : value;
  }
  const x = display(p.x, box.minX, box.maxX),
    y = display(p.y, box.minY, box.maxY);
  if (x === p.x && y === p.y) return p;
  const r = sample({ x, y });
  return r.length > 0 && r.every((v) => v === 0) ? { x, y } : p;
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
    if (withinMoveTolerance(r)) {
      // Nearly parallel conditions can give a tiny residual before the position
      // has settled. Try one more correction, keeping an already valid witness.
      if (n > 0 && r.some((v) => v !== 0)) {
        // For one or two rows try just one final step and keep it local.
        // Near a simple bisector this can reach an exactly representable point.
        const q = improve(at, p, r, r.length > 2 ? 16 : 1);
        if (
          q &&
          (r.length > 2 || Math.hypot((p.x - q.x) * w, (p.y - q.y) * h) <= 10 ** -MOVE_DECIMALS) &&
          withinMoveTolerance(at(q))
        )
          return witness(sample, box, world(q));
      }
      return witness(sample, box, world(p));
    }
    const next = improve(at, p, r);
    if (!next) return;
    p = next;
  }
  return;
}
