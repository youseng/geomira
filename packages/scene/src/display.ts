/**
 * The layout: Scene + View → DisplayList, the screen-space paths (CSS pixels, y down) that
 * the canvas renderer draws AND that hit-testing tests (law L8: one list, so what is hit is
 * exactly what is drawn). Shapes are clipped in world coordinates to the visible rectangle
 * grown by MARGIN_PX (clip.ts), then mapped by the viewport, so every coordinate is finite
 * and within MARGIN_PX of the surface (law L9). A View with a viewProblem gives an empty
 * list carrying the reason. A circle or line that may pass through the view but cannot be
 * placed within half a pixel at its zoom (placement.ts), or a polygon with such an edge, is
 * not drawn and is listed in `undrawable` instead (ADR-0023, ADR-0028).
 *
 * Colours (ADR-0016 decision 20): an item's and a label's style colour is resolved through
 * the named-colour palette (palette.ts), so the canvas and every export draw the same hex.
 * A polygon is an outline; it has a fill (its clipped interior, drawn at the theme's
 * fillAlpha) only when its style gives it a colour, as before the outline default.
 *
 * Paths: a dot (points), a polyline (lines, segments, rays, polygon edges, and arcs whose
 * screen radius exceeds MAX_ARC_RADIUS, sampled finely enough that the chords stay within
 * ARC_SAGITTA of the circle), and an arc (screen centre and radius; `from` < `to` are
 * counter-clockwise angles as seen on the screen, i.e. in the world's orientation; the
 * renderer draws ctx.arc(x, y, r, −from, −to, true)). Marks and text (ADR-0011) are laid
 * out by mark-paths.ts: arcs and short polylines of a fixed pixel size, and a text's handle.
 * A conic (ADR-0042) is drawn as polylines of its visible part, one per branch and interval
 * (conic-paths.ts), and placed like a circle.
 */
import { assertNever } from '@geomira/num/assert';
import { inkItem, pathsOf } from './ink';
import { claimArrow } from './claim-arrow';
import { conicPaths, conicPlacement } from './conic-paths';
import { clipCircle, clipLine, clipPolygon, inside, type Span } from './clip';
import { placeLabels, type PlacedLabel } from './labels';
import { markPaths } from './mark-paths';
import { middle } from './measure';
import { paletteColour } from './palette';
import { curvePlacement, polygonPlacement, type Placement } from './placement';
import { MAX_WIDTH } from './style';
import type { DisplayItem, Path, Primitive, Scene, Undrawable } from './types';
import { toScreen, viewProblem, worldRect, type Rect, type Vec2, type View } from './viewport';

export type { DisplayItem, Path } from './types';

export interface DisplayList {
  readonly view: View;
  /** Back to front (the scene's order); only items with something on screen. */
  readonly items: readonly DisplayItem[];
  readonly labels: readonly PlacedLabel[];
  /** Why nothing is drawn (an invalid view), or null. */
  readonly problem: string | null;
  /**
   * Curves that may pass through the view but cannot be placed within PLACEMENT_PX at its
   * zoom (placement.ts, ADR-0023): not drawn, and listed as "not drawable at this zoom".
   */
  readonly undrawable: readonly Undrawable[];
}

/** Shapes are clipped this far outside the surface, so no stroke or dot is cut visibly. */
export const MARGIN_PX = MAX_WIDTH + 4;

/** Arcs with a larger screen radius are drawn as polylines. */
export const MAX_ARC_RADIUS = 1 << 15;

/** Largest distance, in px, between a sampled huge arc and its chords. */
export const ARC_SAGITTA = 1 / 4;

/** Most samples of one span of a huge arc. */
const MAX_ARC_SAMPLES = 2048;

function dotPaths(view: View, at: Vec2, r: number, rect: Rect): Path[] {
  return inside(rect, at) ? [{ kind: 'dot', c: toScreen(view, at), r }] : [];
}

function sampledArc(view: View, c: Vec2, radius: number, s: Span, rPx: number): Path {
  const step = Math.sqrt((8 * ARC_SAGITTA) / rPx);
  const n = Math.min(MAX_ARC_SAMPLES, Math.max(2, Math.ceil((s.to - s.from) / step)));
  const pts: Vec2[] = [];
  for (let i = 0; i <= n; i++) {
    const a = s.from + ((s.to - s.from) * i) / n;
    pts.push(toScreen(view, { x: c.x + radius * Math.cos(a), y: c.y + radius * Math.sin(a) }));
  }
  return { kind: 'poly', pts, closed: false };
}

function circlePaths(view: View, p: Extract<Primitive['shape'], { kind: 'circle' }>, rect: Rect) {
  const clip = clipCircle(p.c, p.r, p.arc, rect);
  if (clip.kind === 'none') return [];
  const rPx = p.r * view.viewport.zoom;
  return clip.spans.map((s): Path => {
    if (rPx > MAX_ARC_RADIUS || !Number.isFinite(rPx)) return sampledArc(view, p.c, p.r, s, rPx);
    return { kind: 'arc', c: toScreen(view, p.c), r: rPx, from: s.from, to: s.to };
  });
}

function polygonEdges(view: View, pts: readonly Vec2[], rect: Rect): Path[] {
  const out: Path[] = [];
  for (const [i, a] of pts.entries()) {
    const b = pts[(i + 1) % pts.length] ?? a;
    const u = { x: b.x - a.x, y: b.y - a.y };
    const seg = clipLine(a, u, 0, 1, rect);
    if (seg !== null)
      out.push({ kind: 'poly', pts: seg.map((q) => toScreen(view, q)), closed: false });
  }
  return out;
}

/** The clipped interior of a polygon, or null when less than a triangle of it is visible. */
function polygonRegion(view: View, pts: readonly Vec2[], rect: Rect): Vec2[] | null {
  const f = clipPolygon(pts, rect);
  return f.length >= 3 ? f.map((q) => toScreen(view, q)) : null;
}

function traceStroke(view: View, points: readonly Vec2[], width: number, rect: Rect): Path[] {
  const first = points[0];
  if (!first) return [];
  return points.every((p) => p.x === first.x && p.y === first.y)
    ? dotPaths(view, first, Math.max(width, 3), rect)
    : pathsOf(points, view, rect);
}

function itemOf(view: View, p: Primitive, rect: Rect): DisplayItem | null {
  const s = p.shape;
  let paths: Path[];
  let region: Vec2[] | null = null;
  switch (s.kind) {
    case 'point':
      paths = dotPaths(view, s.at, p.style.width, rect);
      break;
    case 'line': {
      // Two rays (ADR-0032) are drawn, and hit, as two clipped pieces.
      const spans: [number | null, number | null][] =
        s.outside === true
          ? [
              [null, s.lo],
              [s.hi, null],
            ]
          : [[s.lo, s.hi]];
      paths = spans.flatMap(([lo, hi]) => {
        const seg = clipLine(s.p, s.u, lo, hi, rect);
        return seg === null
          ? []
          : [{ kind: 'poly' as const, pts: seg.map((q) => toScreen(view, q)), closed: false }];
      });
      break;
    }
    case 'circle':
      paths = circlePaths(view, s, rect);
      break;
    case 'conic':
      paths = conicPaths(view, s, rect);
      break;
    case 'trace':
      paths = s.paths.flatMap((points) => traceStroke(view, points, p.style.width, rect));
      break;
    case 'polygon': {
      paths = polygonEdges(view, s.pts, rect);
      region = polygonRegion(view, s.pts, rect);
      break;
    }
    case 'angle_mark':
    case 'segment_mark':
    case 'text':
      paths = markPaths(view, s, rect);
      break;
    case 'distance':
      // No stroke (ADR-0048): the item is its label, kept while the middle of pq is in view.
      if (!inside(rect, middle(s.p, s.q))) return null;
      paths = [];
      break;
    default:
      return assertNever(s, 'shape');
  }
  if (paths.length === 0 && region === null && s.kind !== 'distance') return null;
  const style = { ...p.style, color: paletteColour(p.style.color) };
  const fill = p.style.color === null ? null : region;
  return { id: p.id, name: p.name, kind: s.kind, style, paths, region, fill };
}

/** Curves and polygon edges are placed in doubles (ADR-0023); the rest is exact. */
function placement(s: Primitive['shape'], rect: Rect, zoom: number): Placement {
  switch (s.kind) {
    case 'circle':
    case 'line':
      return curvePlacement(s, rect, zoom);
    case 'conic':
      return conicPlacement(s, rect, zoom);
    case 'trace':
      return 'ok';
    case 'polygon':
      return polygonPlacement(s.pts, rect, zoom);
    case 'point':
    case 'angle_mark':
    case 'segment_mark':
    case 'text':
    case 'distance':
      return 'ok';
    default:
      return assertNever(s, 'shape');
  }
}

/** The display list of `scene` in `view` (see the module comment). */
export function layout(scene: Scene, view: View): DisplayList {
  const problem = viewProblem(view) ?? null;
  if (problem !== null) return { view, items: [], labels: [], problem, undrawable: [] };
  const rect = worldRect(view, MARGIN_PX);
  const items: DisplayItem[] = [];
  const undrawable: Undrawable[] = [];
  for (const p of scene.primitives) {
    if (placement(p.shape, rect, view.viewport.zoom) === 'unplaceable') {
      if (!undrawable.some((u) => u.id === p.id)) undrawable.push({ id: p.id, name: p.name });
      continue;
    }
    const item = itemOf(view, p, rect);
    if (item !== null) items.push(item);
  }
  const labels = placeLabels(scene, items, view);
  for (const mark of scene.claimMarks ?? []) {
    if (placement(mark.shape, rect, view.viewport.zoom) !== 'ok') continue;
    const item = itemOf(view, mark, rect);
    if (item) items.push({ ...item, paths: claimArrow(item.paths, mark.arrow), claimMark: true });
  }
  for (const [i, stroke] of (scene.strokes ?? []).entries()) {
    const item = inkItem(stroke, i, view, rect);
    if (item) items.push(item);
  }
  return { view, items, labels, problem: null, undrawable };
}
