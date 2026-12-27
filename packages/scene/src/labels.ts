/**
 * Label placement (SPEC §13 "offsets as (angle, pixels)", ADR-0010). A label sits at its
 * ANCHOR moved by its offset: `dist` pixels in the direction `angle` (degrees,
 * counter-clockwise as seen on the screen). Anchors: a point's dot; the middle of the
 * visible part of a line, segment or ray; the point of a circle at 45° if it is visible,
 * else the middle of its first visible arc; a polygon's vertex centroid; an angle mark's
 * outermost arc at its middle (or the corner of its square); a segment mark's middle tick; a
 * text's anchor (ADR-0011); a distance measurement's middle (ADR-0048). A label whose anchor
 * is off the surface is not placed.
 *
 * Automatic direction (points without `label_angle`): of the eight compass directions,
 * preferring 45°, 135°, 315°, 225°, 90°, 0°, 270°, 180° in that order, the one farthest
 * (in angle) from the directions of the drawn curves that pass within NEAR_PX of the point;
 * so labels avoid the lines through their point, and among those the first whose text has no
 * stroke under it (ADR-0274). An angle mark's label points along the
 * bisector of its angle, out of the angle (an angle measurement's too); a distance
 * measurement's to the left of its ends' direction; other kinds default to 45°. A line
 * name can turn to avoid a collision at the visible midpoint. A text without
 * `label_angle` is centred on its anchor (its string is the label, at distance 0 by default).
 *
 * The text box is aligned away from the anchor: left-aligned when the offset points right,
 * bottom-aligned when it points up, centred in between (renderer: textAlign/textBaseline).
 */
import { clipLine } from './clip';
import { boxesOverlap, labelBox, MIN_CLEAR_DEG } from './label-box';
import {
  blocked,
  curvePaths,
  gap,
  inSpan,
  screenAngle,
  strokeUnder,
  type CurvePath,
} from './label-curves';
import { clearAngleValues, spaceAngleValues } from './labels-angle';
import { alongLine } from './labels-line';
import { coversDot, dotBoxes } from './label-points';
import { paletteColour } from './palette';
import { CURVE_LABEL_DIST } from './style';
import { wrapLines, type TextBoxStyle } from './text-box';
import { distanceLabelAngle, middle } from './measure';
import type { DisplayItem, Path, PlacedLabel, Primitive, Scene } from './types';
import { toScreen, type Rect, type Vec2, type View } from './viewport';

export type { PlacedBox, PlacedLabel } from './types';
export { NEAR_PX } from './label-curves';

const PREFERRED = [45, 135, 315, 225, 90, 0, 270, 180];
const TILT = Math.sin(Math.PI / 8);

function surface(view: View): Rect {
  return { minX: 0, minY: 0, maxX: view.size.width, maxY: view.size.height };
}

function onSurface(view: View, p: Vec2): boolean {
  return p.x >= 0 && p.y >= 0 && p.x <= view.size.width && p.y <= view.size.height;
}

function fitsSurface(view: View, box: Rect): boolean {
  return (
    box.minX >= 0 && box.minY >= 0 && box.maxX <= view.size.width && box.maxY <= view.size.height
  );
}

function arcPoint(p: Extract<Path, { kind: 'arc' }>, a: number): Vec2 {
  return { x: p.c.x + p.r * Math.cos(a), y: p.c.y - p.r * Math.sin(a) };
}

function polyMiddle(view: View, pts: readonly Vec2[]): Vec2 | undefined {
  const [a, b] = [pts[0], pts[pts.length - 1]];
  if (a === undefined || b === undefined) return undefined;
  if (pts.length > 2) return pts[Math.floor(pts.length / 2)];
  const seg = clipLine(a, { x: b.x - a.x, y: b.y - a.y }, 0, 1, surface(view));
  return seg === null ? undefined : { x: (seg[0].x + seg[1].x) / 2, y: (seg[0].y + seg[1].y) / 2 };
}

function circleAnchor(view: View, paths: readonly Path[]): Vec2 | undefined {
  for (const p of paths)
    if (p.kind === 'arc' && inSpan(Math.PI / 4, p.from, p.to)) {
      const q = arcPoint(p, Math.PI / 4);
      if (onSurface(view, q)) return q;
    }
  for (const p of paths) {
    const q =
      p.kind === 'arc'
        ? arcPoint(p, (p.from + p.to) / 2)
        : p.kind === 'poly'
          ? polyMiddle(view, p.pts)
          : p.c;
    if (q !== undefined && onSurface(view, q)) return q;
  }
  return undefined;
}

/** The middle of the outermost arc of an angle mark (arcs are laid out innermost first). */
function markAnchor(paths: readonly Path[]): Vec2 | undefined {
  const last = paths[paths.length - 1];
  if (last?.kind === 'arc') return arcPoint(last, (last.from + last.to) / 2);
  return last?.kind === 'poly' ? last.pts[1] : undefined;
}

/** The bisector direction of an angle mark, degrees (screen and world agree on angles). */
function bisector(paths: readonly Path[]): number | undefined {
  const p = paths[0];
  if (p?.kind === 'arc') return (((p.from + p.to) / 2) * 180) / Math.PI;
  if (p?.kind !== 'poly') return undefined;
  const [a, c, b] = p.pts;
  return a === undefined || b === undefined || c === undefined
    ? undefined
    : (screenAngle({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }, c) * 180) / Math.PI;
}

/**
 * The middle tick of a segment mark: the centre of its ticks' midpoints (the middle tick for
 * an odd count, between the two middle ones for an even count; ADR-0028).
 */
function tickCentre(paths: readonly Path[]): Vec2 | undefined {
  const mids = paths.flatMap((p) => {
    const [a, b] = p.kind === 'poly' ? [p.pts[0], p.pts[p.pts.length - 1]] : [];
    return a === undefined || b === undefined ? [] : [{ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }];
  });
  return mids.length === 0 ? undefined : centroid(mids);
}

function anchorOf(view: View, item: DisplayItem): Vec2 | undefined {
  const first = item.paths[0];
  const q =
    item.kind === 'point' ||
    item.kind === 'text' ||
    (item.kind === 'trace' && first?.kind === 'dot')
      ? first?.kind === 'dot'
        ? first.c
        : undefined
      : item.kind === 'angle_mark'
        ? markAnchor(item.paths)
        : item.kind === 'segment_mark'
          ? tickCentre(item.paths)
          : item.kind === 'circle'
            ? circleAnchor(view, item.paths)
            : item.kind === 'polygon' && item.region !== null
              ? centroid(item.region)
              : first?.kind === 'poly'
                ? polyMiddle(view, first.pts)
                : undefined;
  return q !== undefined && onSurface(view, q) ? q : undefined;
}

function centroid(pts: readonly Vec2[]): Vec2 {
  const s = pts.reduce((a, p) => ({ x: a.x + p.x, y: a.y + p.y }), { x: 0, y: 0 });
  return { x: s.x / pts.length, y: s.y / pts.length };
}

/**
 * The automatic directions of a point label, degrees, best first: each preferred direction
 * is scored by its angular gap to every blocked direction, in whole degrees and capped at
 * 45° (a direction 45° clear of every curve is as good as any other, so the preference order
 * decides; rounding keeps that decision free of float noise); higher scores first, ties in
 * preference order. The first is the direction a lone label takes.
 */
function autoAngles(c: Vec2, curves: readonly CurvePath[], self: number): readonly Ranked[] {
  const dirs = blocked(c, curves, self);
  const ranked = PREFERRED.map((deg, order) => {
    const a = (deg * Math.PI) / 180;
    const g = dirs.reduce((m, d) => Math.min(m, gap(a, d)), Math.PI);
    return { deg, order, score: Math.min(45, Math.round((g * 180) / Math.PI)) };
  });
  return ranked.sort((x, y) => y.score - x.score || x.order - y.order);
}

interface Ranked {
  readonly deg: number;
  readonly order: number;
  readonly score: number;
}

/** The label of `p` placed in direction `angle` (degrees) from `anchor`. */
function placedAt(
  p: Primitive,
  item: DisplayItem,
  anchor: Vec2,
  angle: number,
  dist = p.label?.dist ?? 0,
): PlacedLabel {
  const label = p.label;
  if (p.box !== undefined) return placedBox(p, p.box, anchor);
  const rad = (angle * Math.PI) / 180;
  const centred = item.kind === 'text' && label?.angle === null;
  const [cos, sin] = centred ? [0, 0] : [Math.cos(rad), Math.sin(rad)];
  return {
    id: p.id,
    runs: label?.runs ?? [],
    text: label?.text ?? '',
    anchor,
    at: { x: anchor.x + dist * cos, y: anchor.y - dist * sin },
    angle,
    align: cos > TILT ? 'left' : cos < -TILT ? 'right' : 'center',
    baseline: sin > TILT ? 'bottom' : sin < -TILT ? 'top' : 'middle',
    color: paletteColour(p.style.color),
    opacity: p.style.opacity,
  };
}

/** A text box's label: its top-left corner at the anchor, its plain reading wrapped. */
function placedBox(p: Primitive, style: TextBoxStyle, anchor: Vec2): PlacedLabel {
  const plain = p.label?.runs.map((r) => r.text).join('') ?? '';
  return {
    id: p.id,
    runs: p.label?.runs ?? [],
    text: p.label?.text ?? '',
    anchor,
    at: anchor,
    angle: 0,
    align: 'left',
    baseline: 'top',
    color: paletteColour(p.style.color),
    opacity: p.style.opacity,
    box: { style, lines: wrapLines(plain, style.size, style.width) },
  };
}

/** Whether a label's direction is chosen here (a point without `label_angle`). */
function automatic(p: Primitive, item: DisplayItem): boolean {
  return item.kind === 'point' && p.label !== null && p.label.angle === null;
}

/**
 * A label with a fixed direction: explicit, or by kind (marks: the bisector; a distance
 * measurement: the left of its ends' direction, ADR-0048; others 45°).
 */
function placeFixed(view: View, p: Primitive, item: DisplayItem): PlacedLabel | undefined {
  const s = p.shape;
  const anchor = s.kind === 'distance' ? distanceAnchor(view, s.p, s.q) : anchorOf(view, item);
  if (p.label === null || anchor === undefined) return undefined;
  const angle =
    p.label.angle ??
    (item.kind === 'angle_mark'
      ? (((bisector(item.paths) ?? 45) % 360) + 360) % 360
      : s.kind === 'distance'
        ? distanceLabelAngle(s.p, s.q)
        : 45);
  return placedAt(p, item, anchor, angle);
}

/** A distance measurement's anchor: the middle of its ends, on the surface (else none). */
function distanceAnchor(view: View, p: Vec2, q: Vec2): Vec2 | undefined {
  const a = toScreen(view, middle(p, q));
  return onSurface(view, a) ? a : undefined;
}

/**
 * An automatic point label: the first direction in rank order that keeps at least
 * MIN_CLEAR_DEG from the curves through the point and clears the labels, whole dots
 * and strokes already present (ADR-0274, ADR-0317). When crowded, allow strokes
 * first, then dots, then fall back to the highest-ranked direction (note C of Run 8b).
 */
function placeAuto(
  view: View,
  p: Primitive,
  item: DisplayItem,
  curves: readonly CurvePath[],
  taken: readonly Rect[],
  dots: readonly Rect[],
): PlacedLabel | undefined {
  const anchor = anchorOf(view, item);
  if (anchor === undefined) return undefined;
  let ranked = autoAngles(anchor, curves, item.id);
  // Shared names and custom captions may extend beyond the fit margin. Prefer an
  // on-screen placement when there is one, keeping the usual order within it.
  if (p.sharedLabel || (p.label && p.label.text !== p.name)) {
    const fits = ranked.filter(({ deg }) =>
      fitsSurface(view, labelBox(placedAt(p, item, anchor, deg))),
    );
    if (fits.length) ranked = fits;
  }
  const best = ranked[0]?.score ?? 45;
  const first = placedAt(p, item, anchor, ranked[0]?.deg ?? 45);
  let crossed: PlacedLabel | undefined;
  let crowded: PlacedLabel | undefined;
  for (const r of ranked) {
    if (r.score < Math.min(best, MIN_CLEAR_DEG)) break;
    const l = r.deg === first.angle ? first : placedAt(p, item, anchor, r.deg);
    const box = labelBox(l);
    if (taken.some((t) => boxesOverlap(box, t))) continue;
    if (coversDot(box, dots)) {
      crowded ??= l;
      continue;
    }
    if (!strokeUnder(box, curves, item.id)) return l;
    crossed ??= l;
  }
  return crossed ?? crowded ?? first;
}

/** Different lines can have the same visible midpoint. Turn only conflicting
 * default names, keeping both their anchors and hand-set offsets intact.
 * All lines, including the named one, count when testing for a stroke. */
function separateLineNames(
  placed: Map<number, PlacedLabel>,
  byId: ReadonlyMap<number, Primitive>,
  items: readonly DisplayItem[],
  dots: readonly Rect[],
  curves: readonly CurvePath[],
  view: View,
): void {
  let boxes: Map<number, Rect> | undefined;
  for (const item of items) {
    if (item.kind !== 'line') continue;
    const p = byId.get(item.id);
    const current = placed.get(item.id);
    if (!current || p?.label?.angle !== null || p.label.dist !== CURVE_LABEL_DIST) continue;
    boxes ??= new Map([...placed].map(([id, label]) => [id, labelBox(label)]));
    const others = [...boxes].filter(([id]) => id !== item.id).map(([, box]) => box);
    const free = (box: Rect) =>
      fitsSurface(view, box) &&
      !others.some((other) => boxesOverlap(box, other)) &&
      !dots.some((dot) => boxesOverlap(box, dot));
    if (free(labelBox(current))) continue;
    let candidate: PlacedLabel | undefined;
    const compass = autoAngles(current.anchor, curves, -1).map(({ deg }) => ({
      deg,
      dist: CURVE_LABEL_DIST,
    }));
    for (const { deg, dist } of [...compass, ...alongLine(item)]) {
      const label = placedAt(p, item, current.anchor, deg, dist);
      const box = labelBox(label);
      if (!free(box)) continue;
      candidate ??= label;
      if (!strokeUnder(box, curves, -1)) {
        candidate = label;
        break;
      }
    }
    if (candidate) {
      placed.set(item.id, candidate);
      boxes.set(item.id, labelBox(candidate));
    }
  }
}

/**
 * The labels of the drawn items, in draw order. Fixed labels are placed first, followed
 * by automatic angle values (staggered along the bisector), then automatic point labels.
 * Deterministic: the same display list gives the same placement.
 */
export function placeLabels(
  scene: Scene,
  items: readonly DisplayItem[],
  view: View,
): PlacedLabel[] {
  // Layout, collision checks, label hits and exporters must all see the same text.
  const byId = new Map(
    scene.primitives.map((p) => [
      p.id,
      p.sharedLabel === undefined ? p : { ...p, label: p.sharedLabel },
    ]),
  );
  const placed = new Map<number, PlacedLabel>();
  for (const item of items) {
    const p = byId.get(item.id);
    const l = p === undefined || automatic(p, item) ? undefined : placeFixed(view, p, item);
    if (l !== undefined) placed.set(item.id, l);
  }
  const dots = dotBoxes(items);
  const taken = spaceAngleValues(placed, byId, view);
  const curves = curvePaths(items);
  for (const item of items) {
    const p = byId.get(item.id);
    if (p === undefined || !automatic(p, item)) continue;
    const l = placeAuto(view, p, item, curves, taken, dots);
    if (l === undefined) continue;
    placed.set(item.id, l);
    taken.push(labelBox(l));
  }
  clearAngleValues(placed, byId, dots, view);
  separateLineNames(placed, byId, items, dots, curves, view);
  return items.flatMap((item) => {
    const l = placed.get(item.id);
    return l === undefined ? [] : [l];
  });
}
