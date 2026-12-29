/**
 * The drawn curves as an automatic point label sees them (labels.ts): the directions of those
 * that pass through its point, and those that would run under its text (ADR-0274). Screen
 * paths, CSS px; pure, no state between calls.
 */
import { clipCircle, clipLine } from './clip';
import type { DisplayItem, Path } from './types';
import type { Rect, Vec2 } from './viewport';

/** Curves passing this close to a point (px) block label directions. */
export const NEAR_PX = 3;

const TAU = 2 * Math.PI;

/** Screen angle (counter-clockwise as seen) of the direction a → b, radians. */
export function screenAngle(a: Vec2, b: Vec2): number {
  return Math.atan2(a.y - b.y, b.x - a.x);
}

export function inSpan(a: number, from: number, to: number): boolean {
  const w = (((a - from) % TAU) + TAU) % TAU;
  return w <= to - from;
}

/** A point farther than this from a segment's carrier line is surely not near it (cheap test). */
const CARRIER_PX = NEAR_PX + 1;

function segmentDirections(c: Vec2, a: Vec2, b: Vec2, out: number[]): void {
  const d = { x: b.x - a.x, y: b.y - a.y };
  const len2 = d.x * d.x + d.y * d.y;
  if (!(len2 > 0)) return;
  // The distance to the segment is at least the distance to its carrier: reject far points
  // first, with a pixel to spare, so the exact test below decides every point it could accept.
  const cross = (c.x - a.x) * d.y - (c.y - a.y) * d.x;
  if (cross * cross > CARRIER_PX * CARRIER_PX * len2) return;
  const t = Math.max(0, Math.min(1, ((c.x - a.x) * d.x + (c.y - a.y) * d.y) / len2));
  const q = { x: a.x + t * d.x, y: a.y + t * d.y };
  if (Math.hypot(c.x - q.x, c.y - q.y) > NEAR_PX) return;
  const phi = screenAngle(a, b);
  const len = Math.sqrt(len2);
  if (t * len > NEAR_PX) out.push(phi + Math.PI);
  if ((1 - t) * len > NEAR_PX) out.push(phi);
}

/** A drawn curve's path with its screen bounding box grown by NEAR_PX (labels avoid curves). */
export interface CurvePath {
  readonly id: number;
  readonly path: Path;
  readonly box: Rect;
}

function grownBox(p: Path): Rect {
  if (p.kind === 'poly') {
    const [a, b] = p.pts;
    if (a && b && p.pts.length === 2)
      return {
        minX: Math.min(a.x, b.x) - NEAR_PX,
        maxX: Math.max(a.x, b.x) + NEAR_PX,
        minY: Math.min(a.y, b.y) - NEAR_PX,
        maxY: Math.max(a.y, b.y) + NEAR_PX,
      };
    const xs = p.pts.map((q) => q.x);
    const ys = p.pts.map((q) => q.y);
    return {
      minX: Math.min(...xs) - NEAR_PX,
      maxX: Math.max(...xs) + NEAR_PX,
      minY: Math.min(...ys) - NEAR_PX,
      maxY: Math.max(...ys) + NEAR_PX,
    };
  }
  const r = p.r + NEAR_PX;
  return { minX: p.c.x - r, maxX: p.c.x + r, minY: p.c.y - r, maxY: p.c.y + r };
}

/**
 * The paths a point label avoids (every stroke of every item but points), each with its grown
 * box. A point outside a path's box is farther than NEAR_PX from it (a segment lies in its
 * box; an arc in its circle's), so blocked() skips that path without changing its result.
 */
export function curvePaths(items: readonly DisplayItem[]): CurvePath[] {
  return items.flatMap((item) =>
    item.kind === 'point'
      ? []
      : item.paths.flatMap((path) =>
          path.kind === 'dot' || (path.kind === 'poly' && path.pts.length === 0)
            ? []
            : [{ id: item.id, path, box: grownBox(path) }],
        ),
  );
}

/** Whether c can be within NEAR_PX of the circle of an arc (a cheap test, a pixel to spare). */
function nearRing(c: Vec2, p: Extract<Path, { kind: 'arc' }>): boolean {
  const dx = c.x - p.c.x,
    dy = c.y - p.c.y;
  const d2 = dx * dx + dy * dy;
  const inner = Math.max(0, p.r - CARRIER_PX);
  const outer = p.r + CARRIER_PX;
  return d2 >= inner * inner && d2 <= outer * outer;
}

/** Directions (radians) of the curves that pass within NEAR_PX of c. */
export function blocked(c: Vec2, curves: readonly CurvePath[], self: number): number[] {
  const out: number[] = [];
  for (const { id, path: p, box } of curves) {
    if (id === self || c.x < box.minX || c.x > box.maxX || c.y < box.minY || c.y > box.maxY)
      continue;
    if (p.kind === 'poly') {
      for (let i = 0; i + 1 < p.pts.length; i++) {
        const a = p.pts[i],
          b = p.pts[i + 1];
        if (a !== undefined && b !== undefined) segmentDirections(c, a, b, out);
      }
    } else if (p.kind === 'arc' && nearRing(c, p)) {
      const a = Math.atan2(p.c.y - c.y, c.x - p.c.x);
      if (
        Math.abs(Math.hypot(c.x - p.c.x, c.y - p.c.y) - p.r) <= NEAR_PX &&
        inSpan(a, p.from, p.to)
      )
        out.push(a + Math.PI / 2, a - Math.PI / 2);
    }
  }
  return out;
}

export function gap(a: number, b: number): number {
  // Most directions are within a turn. Preserve the rounding of the
  // original two remainders at the half-degree ranking boundaries.
  const delta = a - b;
  const shifted = (Math.abs(delta) < TAU ? delta : delta % TAU) + TAU;
  const d = shifted < TAU ? shifted : shifted - TAU;
  return Math.min(d, TAU - d);
}

/** A stroke may graze the estimated text box by this much (px): glyphs do not fill their box. */
const GRAZE_PX = 2;

function shrunk(r: Rect): Rect {
  const [w, h] = [r.maxX - r.minX, r.maxY - r.minY];
  const [dx, dy] = [Math.min(GRAZE_PX, w / 4), Math.min(GRAZE_PX, h / 4)];
  return { minX: r.minX + dx, minY: r.minY + dy, maxX: r.maxX - dx, maxY: r.maxY - dy };
}

function disjoint(a: Rect, b: Rect): boolean {
  return a.maxX < b.minX || b.maxX < a.minX || a.maxY < b.minY || b.maxY < a.minY;
}

function segmentMeets(a: Vec2, b: Vec2, r: Rect): boolean {
  if (Math.max(a.x, b.x) < r.minX || Math.min(a.x, b.x) > r.maxX) return false;
  if (Math.max(a.y, b.y) < r.minY || Math.min(a.y, b.y) > r.maxY) return false;
  return clipLine(a, { x: b.x - a.x, y: b.y - a.y }, 0, 1, r) !== null;
}

/** Whether an arc enters `r`: clipped with y up, the orientation its angles are measured in. */
function arcMeets(p: Extract<Path, { kind: 'arc' }>, r: Rect): boolean {
  // A box entirely inside or outside the circle cannot cross its arc. Keep a pixel
  // of slack so the existing clipper makes every close decision, including tangencies.
  const left = r.minX - p.c.x,
    right = r.maxX - p.c.x,
    top = r.minY - p.c.y,
    bottom = r.maxY - p.c.y;
  const farX = Math.max(Math.abs(left), Math.abs(right)),
    farY = Math.max(Math.abs(top), Math.abs(bottom));
  if (p.r > 1 && farX * farX + farY * farY < (p.r - 1) * (p.r - 1)) return false;
  const nearX = Math.max(0, left, -right),
    nearY = Math.max(0, top, -bottom);
  if (nearX * nearX + nearY * nearY > (p.r + 1) * (p.r + 1)) return false;
  const up = { minX: r.minX, minY: -r.maxY, maxX: r.maxX, maxY: -r.minY };
  return clipCircle({ x: p.c.x, y: -p.c.y }, p.r, { from: p.from, to: p.to }, up).kind !== 'none';
}

/**
 * Whether a stroke of another item runs under a label's box. A dot has no stroke; a stroke
 * that only grazes the box does not count (GRAZE_PX).
 */
export function strokeUnder(box: Rect, curves: readonly CurvePath[], self: number): boolean {
  const r = shrunk(box);
  for (const { id, path: p, box: reach } of curves) {
    if (id === self || disjoint(r, reach)) continue;
    if (p.kind === 'arc') {
      if (arcMeets(p, r)) return true;
    } else if (p.kind === 'poly') {
      let a = p.closed ? p.pts.at(-1) : undefined;
      for (const b of p.pts) {
        if (a && segmentMeets(a, b, r)) return true;
        a = b;
      }
    }
  }
  return false;
}
