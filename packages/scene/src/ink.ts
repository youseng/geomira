import type { InkStroke } from '@geomira/kernel/ink';
import { add, sub, mul, div, toNumber, fromNumber } from '@geomira/num/rational';
import { clipLine, inside } from './clip';
import type { DisplayItem, Path } from './types';
import { PIXEL_ULPS, toScreen, type Rect, type Vec2, type View } from './viewport';

type Edge = readonly [Vec2, Vec2];

/** Set the clipped coordinate to the boundary itself. Reconstructing it from t can lose
 * the whole viewport when both ends are far away. Preserve the original pen direction. */
function trimAxis(edge: Edge, axis: 'x' | 'y', min: number, max: number): Edge | undefined {
  const [a, b] = edge;
  const lo = Math.min(a[axis], b[axis]),
    hi = Math.max(a[axis], b[axis]);
  if (hi < min || lo > max) return undefined;
  if (lo >= min && hi <= max) return edge;
  const cross = (p: Vec2, q: Vec2): Vec2 => {
    const v = Math.min(max, Math.max(min, p[axis]));
    if (v === p[axis]) return p;
    const other = axis === 'x' ? 'y' : 'x';
    const start = fromNumber(p[axis]);
    const fraction = div(sub(fromNumber(v), start), sub(fromNumber(q[axis]), start));
    const startOther = fromNumber(p[other]);
    const along = toNumber(add(startOther, mul(fraction, sub(fromNumber(q[other]), startOther))));
    return axis === 'x' ? { x: v, y: along } : { x: along, y: v };
  };
  return [cross(a, b), cross(b, a)];
}
function clipEdge(a: Vec2, b: Vec2, rect: Rect, zoom: number): Edge | undefined {
  if (inside(rect, a) && inside(rect, b)) return [a, b];
  const magnitude = Math.max(Math.abs(a.x), Math.abs(a.y), Math.abs(b.x), Math.abs(b.y));
  // Reuse the ordinary scene clipper while float interpolation resolves a screen pixel.
  if (
    Number.EPSILON * magnitude * zoom * PIXEL_ULPS <= 1 &&
    Number.isFinite(b.x - a.x) &&
    Number.isFinite(b.y - a.y)
  )
    return clipLine(a, { x: b.x - a.x, y: b.y - a.y }, 0, 1, rect) ?? undefined;
  const horizontal = trimAxis([a, b], 'x', rect.minX, rect.maxX);
  if (!horizontal) return undefined;
  const visible = trimAxis(horizontal, 'y', rect.minY, rect.maxY);
  return visible && inside(rect, visible[0]) && inside(rect, visible[1]) ? visible : undefined;
}

/** Keep consecutive visible edges in one open path, breaking it when the pen leaves the view. */
export function pathsOf(points: readonly Vec2[], view: View, rect: Rect): Path[] {
  const paths: Path[] = [];
  let run: Vec2[] = [];
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1],
      b = points[i];
    if (!a || !b) continue;
    const clipped = clipEdge(a, b, rect, view.viewport.zoom);
    if (!clipped) {
      run = [];
      continue;
    }
    const [start, end] = clipped;
    if (!run.length || !inside(rect, a)) {
      run = [toScreen(view, start)];
      paths.push({ kind: 'poly', closed: false, pts: run });
    }
    run.push(toScreen(view, end));
  }
  return paths;
}

/** Negative display IDs belong to annotations and never participate in construction picks. */
export function inkItem(
  s: InkStroke,
  index: number,
  view: View,
  rect: Rect,
): DisplayItem | undefined {
  const first = s.points[0];
  if (!first) return undefined;
  const paths: Path[] = s.points.every((p) => p.x === first.x && p.y === first.y)
    ? inside(rect, first)
      ? [{ kind: 'dot', c: toScreen(view, first), r: s.width / 2 }]
      : []
    : pathsOf(s.points, view, rect);
  if (!paths.length) return undefined;
  return {
    id: -(index + 1),
    kind: 'ink',
    name: 'Stroke ' + String(index + 1),
    style: { color: s.color, width: s.width, opacity: 1, dash: 'solid' },
    paths,
    region: null,
    fill: null,
  };
}
