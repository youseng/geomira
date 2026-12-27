import type { DisplayItem } from './types';
import type { Rect } from './viewport';

/** A point can have a visible dot even when the author hid its name.
 * Zero-radius handles for text do not occupy any space. */
export function dotBoxes(items: readonly DisplayItem[]): Rect[] {
  const boxes: Rect[] = [];
  for (const item of items) {
    for (const path of item.paths) {
      if (path.kind !== 'dot' || path.r <= 0) continue;
      const { c, r } = path;
      boxes.push({ minX: c.x - r, maxX: c.x + r, minY: c.y - r, maxY: c.y + r });
    }
  }
  return boxes;
}

/** Text extents are estimates. Avoid hiding an entire point, keeping the
 * existing stroke and label priorities for partial contact at the edges. */
export function coversDot(box: Rect, dots: readonly Rect[]): boolean {
  return dots.some(
    (d) => d.minX >= box.minX && d.maxX <= box.maxX && d.minY >= box.minY && d.maxY <= box.maxY,
  );
}
