import type { InkStroke } from '@geomira/kernel/ink';
import { clipLine, inside } from './clip';
import type { DisplayItem, Path } from './types';
import { toScreen, type Rect, type Vec2, type View } from './viewport';

/** Keep consecutive visible edges in one open path, breaking it when the pen leaves the view. */
function pathsOf(points: readonly Vec2[], view: View, rect: Rect): Path[] {
  const paths: Path[] = [];
  let run: Vec2[] = [];
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1],
      b = points[i];
    if (!a || !b) continue;
    const clipped = clipLine(a, { x: b.x - a.x, y: b.y - a.y }, 0, 1, rect);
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
