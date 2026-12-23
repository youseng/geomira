import { assertNever } from '@geomira/num/assert';
import type { DisplayList } from '@geomira/scene/display';
import type { Path } from '@geomira/scene/types';
import type { Size, Vec2 } from '@geomira/scene/viewport';

/**
 * Where the selection bar goes on the canvas (ADR-0275): beside what is selected, and never
 * over a drawn point, so the next click still reaches the figure (ADR-0074). Among the free
 * places it takes the one that hides the least of the drawing. Pure: CSS px from the canvas's
 * corner, y down.
 *
 * Degenerate cases: nothing of the selection is on the canvas, the canvas is too small, or
 * every place beside it would cover a point → null, and the bar stays in the strip under the
 * drawing; a selection without a path (a measurement, a text) → null as well.
 */

/** The gap between the selected spot and the bar, and between the bar and any point. */
export const BAR_GAP = 18;
const POINT_ROOM = 14;
const EDGE = 8;
/** Strokes are sampled this far apart, CSS px. */
const STEP = 12;

export interface Rect {
  readonly left: number;
  readonly top: number;
  readonly right: number;
  readonly bottom: number;
}

function onCanvas(p: Vec2, size: Size): boolean {
  return p.x >= 0 && p.y >= 0 && p.x <= size.width && p.y <= size.height;
}

/** Places along a path that are on the canvas, about STEP apart; a dot gives its centre. */
function walk(p: Path, size: Size): Vec2[] {
  const between = (length: number, at: (t: number) => Vec2): Vec2[] => {
    const n = Math.min(400, Math.max(2, Math.ceil(length / STEP)));
    return Array.from({ length: n + 1 }, (_, i) => at(i / n));
  };
  const all = (): Vec2[] => {
    switch (p.kind) {
      case 'dot':
        return [p.c];
      case 'arc':
        return between(p.r * (p.to - p.from), (t) => {
          const a = p.from + (p.to - p.from) * t;
          return { x: p.c.x + p.r * Math.cos(a), y: p.c.y - p.r * Math.sin(a) };
        });
      case 'poly':
        return p.pts.slice(1).flatMap((b, i) => {
          const a = p.pts[i] ?? b;
          return between(Math.hypot(b.x - a.x, b.y - a.y), (t) => ({
            x: a.x + (b.x - a.x) * t,
            y: a.y + (b.y - a.y) * t,
          }));
        });
      default:
        return assertNever(p, 'path');
    }
  };
  return all().filter((q) => onCanvas(q, size));
}

/** The spot of a path that the bar goes beside: a circle's lowest place, a line's middle one. */
export function spotOf(p: Path, size: Size): Vec2 | undefined {
  const seen = walk(p, size);
  if (p.kind !== 'arc') return seen[Math.floor(seen.length / 2)];
  return seen.reduce<Vec2 | undefined>((a, q) => (a === undefined || q.y > a.y ? q : a), undefined);
}

export interface BarScene {
  /** The box around the spots of the selected objects on the canvas, or null. */
  readonly box: Rect | null;
  readonly points: readonly Vec2[];
  readonly strokes: readonly Vec2[];
}

/** What the bar has to go beside, and what it should not hide, of the drawn figure. */
export function barScene(display: DisplayList, ids: readonly number[]): BarScene {
  const { size } = display.view;
  const spots = display.items
    .filter((i) => ids.includes(i.id))
    .flatMap((i) => i.paths.flatMap((p) => spotOf(p, size) ?? []));
  const xs = spots.map((s) => s.x);
  const ys = spots.map((s) => s.y);
  const paths = display.items.flatMap((i) => i.paths);
  return {
    box:
      spots.length === 0
        ? null
        : {
            ...{ left: Math.min(...xs), right: Math.max(...xs) },
            ...{ top: Math.min(...ys), bottom: Math.max(...ys) },
          },
    points: paths.flatMap((p) => (p.kind === 'dot' ? walk(p, size) : [])),
    strokes: paths.flatMap((p) => (p.kind === 'dot' ? [] : walk(p, size))),
  };
}

function covers(at: Vec2, bar: Size, p: Vec2, room: number): boolean {
  return (
    p.x > at.x - room &&
    p.x < at.x + bar.width + room &&
    p.y > at.y - room &&
    p.y < at.y + bar.height + room
  );
}

/**
 * The bar's corner beside the selection (see the module comment), or null: no place is free.
 * `keep` is where it already is: it stays there while that place is free, so a bar whose
 * buttons change does not move away from the pointer.
 */
export function placeBar(
  scene: BarScene,
  bar: Size,
  canvas: Size,
  keep: Vec2 | null = null,
): Vec2 | null {
  const { box, points, strokes } = scene;
  const maxX = canvas.width - bar.width - EDGE;
  const maxY = canvas.height - bar.height - EDGE;
  if (box === null || maxX < EDGE || maxY < EDGE) return null;
  const free = (at: Vec2) =>
    at.x >= EDGE &&
    at.x <= maxX &&
    at.y >= EDGE &&
    at.y <= maxY &&
    !points.some((p) => covers(at, bar, p, POINT_ROOM));
  if (keep !== null && free(keep)) return keep;
  const slide = (x: number) => Math.max(EDGE, Math.min(maxX, x));
  const middleX = (box.left + box.right - bar.width) / 2;
  const middleY = (box.top + box.bottom - bar.height) / 2;
  const shifts = [0, bar.width / 3, -bar.width / 3, bar.width / 2, -bar.width / 2];
  // Each place with what it costs: strokes hidden (in steps), then distance from the selection.
  let best: { at: Vec2; cost: number } | null = null;
  for (const [k, gap] of [BAR_GAP, 2.5 * BAR_GAP, 4.5 * BAR_GAP].entries()) {
    const places = [
      ...shifts.flatMap((d) => [
        { x: slide(middleX + d), y: box.top - gap - bar.height },
        { x: slide(middleX + d), y: box.bottom + gap },
      ]),
      { x: box.right + gap, y: middleY },
      { x: box.left - gap - bar.width, y: middleY },
    ];
    for (const [i, at] of places.entries()) {
      if (!free(at)) continue;
      const hidden = strokes.filter((p) => covers(at, bar, p, 0)).length;
      const cost = hidden + 4 * k + i / 4;
      if (best === null || cost < best.cost) best = { at, cost };
    }
  }
  return best?.at ?? null;
}
