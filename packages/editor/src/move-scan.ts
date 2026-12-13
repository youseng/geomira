import type { Rect, Vec2 } from '@geomira/scene/viewport';
import { MOVE_RESIDUAL } from '@geomira/num/tolerance';
import { refineMove, type Sample } from './move-refine';

type Segment = [Vec2, Vec2];
export interface MovePlot {
  segments: Segment[][];
  roots: Vec2[];
}
interface Vertex extends Vec2 {
  r: readonly (number | null)[];
}
const whole = (v: number | null | undefined): v is number =>
  typeof v === 'number' && Number.isFinite(v);

const satisfied = (v: number | null | undefined) => whole(v) && Math.abs(v) <= MOVE_RESIDUAL;

function promising(v: Vertex[], i: number): boolean {
  const vals = v.map((p) => p.r[i]).filter(whole);
  if (!vals.length || vals.every(satisfied)) return false;
  const mid = v[4]?.r[i],
    corners = v
      .slice(0, 4)
      .map((p) => p.r[i])
      .filter(whole);
  return (
    vals.length !== v.length ||
    (Math.min(...vals) <= 0 && Math.max(...vals) >= 0) ||
    (whole(mid) && Math.abs(mid) < 0.75 * Math.min(...corners.map(Math.abs)))
  );
}
// Check candidate edge crossings against the function itself. An undefined midpoint or a
// jump across which the residual never shrinks must not create a contour.
function crossing(a: Vertex, b: Vertex, i: number, read: (p: Vec2) => Vertex): Vec2 | undefined {
  let u = a,
    v = b,
    lo = a.r[i],
    hi = b.r[i];
  if (!whole(lo) || !whole(hi)) return;
  if (satisfied(lo)) return a;
  if (satisfied(hi)) return b;
  if (Math.sign(lo) === Math.sign(hi)) return;
  const target = Math.min(Math.abs(lo), Math.abs(hi)) / 8;
  for (let k = 0; k < 9; k++) {
    const t = k % 2 === 0 ? Math.max(0.02, Math.min(0.98, lo / (lo - hi))) : 0.5;
    const p = read({ x: u.x + (v.x - u.x) * t, y: u.y + (v.y - u.y) * t }),
      r = p.r[i];
    if (!whole(r)) return;
    if (Math.abs(r) <= Math.max(target, MOVE_RESIDUAL)) return p;
    if (Math.sign(r) === Math.sign(lo)) {
      u = p;
      lo = r;
    } else {
      v = p;
      hi = r;
    }
  }
  return;
}
function contour(v: Vertex[], i: number, read: (p: Vec2) => Vertex, out: Segment[]) {
  const center = v[4];
  if (!center || !whole(center.r[i])) return;
  for (let k = 0; k < 4; k++) {
    const a = v[k],
      b = v[(k + 1) % 4];
    if (!a || !b || !whole(a.r[i]) || !whole(b.r[i])) continue;
    if ([a, b, center].every((p) => satisfied(p.r[i]))) continue;
    const hits = [
      crossing(a, b, i, read),
      crossing(b, center, i, read),
      crossing(center, a, i, read),
    ];
    const first = hits.find((p) => p !== undefined);
    if (!first) continue;
    const last = hits.find((p) => p && (p.x !== first.x || p.y !== first.y));
    if (last && whole(read({ x: (first.x + last.x) / 2, y: (first.y + last.y) / 2 }).r[i]))
      out.push([first, last]);
  }
}
function cachedSamples(sample: Sample) {
  const cache = new Map<string, Vertex>();
  return (p: Vec2) => {
    const key = [p.x, p.y].join(',');
    const old = cache.get(key);
    if (old) return old;
    const v = { ...p, r: sample(p) };
    cache.set(key, v);
    return v;
  };
}
/** Conditions already satisfied across a cell need no contour of their own. */
function sharedCrossing(v: Vertex[], possible: boolean[]) {
  return (
    possible.some(Boolean) &&
    possible.every((crosses, i) => crosses || v.every(({ r }) => satisfied(r[i])))
  );
}

/** Bounded adaptive search. Yield between cells so the browser can repaint and cancel.
 * Roots are numerical witnesses, and undiscovered or out-of-view components are possible. */
export function* scanMove(
  sample: Sample,
  box: Rect,
  start: Vec2,
  count: number,
): Generator<void, MovePlot> {
  const segments: Segment[][] = Array.from({ length: count }, () => []),
    roots: Vec2[] = [];
  const w = box.maxX - box.minX,
    h = box.maxY - box.minY;
  const read = cachedSamples(sample);
  const find = (p: Vec2) => {
    const q = refineMove(sample, box, p);
    if (
      q &&
      !roots.some((r) => Math.hypot((r.x - q.x) / w, (r.y - q.y) / h) < Math.sqrt(MOVE_RESIDUAL))
    )
      roots.push(q);
  };
  find(start);
  const coarse = 12,
    units = coarse * 4;
  const cells: { x: number; y: number; size: number }[] = [];
  for (let y = 0; y < units; y += 4)
    for (let x = 0; x < units; x += 4) cells.push({ x, y, size: 4 });
  const vertex = (x: number, y: number) =>
    read({ x: box.minX + (w * x) / units, y: box.minY + (h * y) / units });
  for (let n = 0; n < cells.length; n++) {
    const cell = cells[n];
    if (!cell) continue;
    const { x, y, size: s } = cell,
      m = s / 2;
    const center = vertex(x + m, y + m);
    const v = [vertex(x, y), vertex(x + s, y), vertex(x + s, y + s), vertex(x, y + s), center];
    const possible = segments.map((_, i) => promising(v, i));
    if (s > 1 && possible.some(Boolean)) {
      for (const dy of [0, m])
        for (const dx of [0, m]) cells.push({ x: x + dx, y: y + dy, size: m });
    } else {
      segments.forEach((out, i) => {
        if (possible[i]) contour(v, i, read, out);
      });
    }
    const low = (p: Vertex) => (p.r.every(whole) ? Math.hypot(...p.r) : Infinity);
    const minimum = s === 4 && low(center) < Math.min(...v.slice(0, 4).map(low));
    const crossingCell = s === 1 && sharedCrossing(v, possible);
    if (roots.length < 48 && (count > 1 || !roots.length) && (minimum || crossingCell))
      find(center);
    yield;
  }
  return { segments, roots };
}
