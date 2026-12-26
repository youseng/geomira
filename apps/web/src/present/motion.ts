import { assertNever } from '@geomira/num/assert';
import type { DisplayList } from '@geomira/scene/display';
import type { DisplayItem, Path, PlacedLabel } from '@geomira/scene/types';
import type { Vec2 } from '@geomira/scene/viewport';

export const MOVE_MS = 250;
const LEAVE_MS = 150;

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function point(a: Vec2, b: Vec2, t: number): Vec2 {
  return { x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t) };
}

function vertices(a: readonly Vec2[], b: readonly Vec2[], t: number): readonly Vec2[] {
  if (a.length !== b.length) return b;
  return b.map((p, i) => point(a[i] ?? p, p, t));
}

/** Only like-shaped paths can move together. A change of clipping can split a path. */
function path(a: Path | undefined, b: Path, t: number): Path {
  switch (b.kind) {
    case 'dot':
      return a?.kind === 'dot' ? { ...b, c: point(a.c, b.c, t) } : b;
    case 'arc': {
      if (a?.kind !== 'arc') return b;
      // Take the short rotation across the 0/2π seam, always retaining a positive span.
      const delta = b.from - a.from;
      const from = a.from + Math.atan2(Math.sin(delta), Math.cos(delta)) * t;
      const to = from + lerp(a.to - a.from, b.to - b.from, t);
      return { ...b, c: point(a.c, b.c, t), r: lerp(a.r, b.r, t), from, to };
    }
    case 'poly':
      return a?.kind === 'poly' ? { ...b, pts: vertices(a.pts, b.pts, t) } : b;
    default:
      return assertNever(b, 'display path');
  }
}

function moveItem(a: DisplayItem, b: DisplayItem, t: number): DisplayItem {
  const region = a.region && b.region ? vertices(a.region, b.region, t) : b.region;
  return {
    ...b,
    region,
    fill: b.fill === null ? null : region,
    paths:
      a.paths.length === b.paths.length ? b.paths.map((p, i) => path(a.paths[i], p, t)) : b.paths,
  };
}

function fade(item: DisplayItem, t: number): DisplayItem {
  return { ...item, style: { ...item.style, opacity: item.style.opacity * t } };
}

function fadeLabel(l: PlacedLabel, t: number): PlacedLabel {
  return { ...l, opacity: l.opacity * t };
}

function moveLabel(a: PlacedLabel, b: PlacedLabel, t: number): PlacedLabel {
  return { ...b, at: point(a.at, b.at, t), anchor: point(a.anchor, b.anchor, t) };
}

/** Match only shapes present at both ends. An undefined point has no display item. */
function interpolate<T extends { readonly id: number }>(
  from: readonly T[],
  to: readonly T[],
  ms: number,
  move: (a: T, b: T, t: number) => T,
  opacity: (x: T, t: number) => T,
): T[] {
  const entering = ms / MOVE_MS;
  const eased = 1 - (1 - entering) ** 3;
  const old = new Map(from.map((item) => [item.id, item]));
  const items = to.map((item) => {
    const before = old.get(item.id);
    old.delete(item.id);
    return before ? move(before, item, eased) : opacity(item, entering);
  });
  if (ms < LEAVE_MS) for (const item of old.values()) items.push(opacity(item, 1 - ms / LEAVE_MS));
  return items;
}

/** This is a transient picture only. Neither editing nor picking sees intermediate geometry. */
export function transition(from: DisplayList, to: DisplayList, ms: number): DisplayList {
  if (ms >= MOVE_MS) return to;
  if (ms <= 0) return from;
  return {
    ...to,
    items: interpolate(from.items, to.items, ms, moveItem, fade),
    labels: interpolate(from.labels, to.labels, ms, moveLabel, fadeLabel),
  };
}
