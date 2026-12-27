/** Angle measurements share their arc radius. Stagger only automatic values along
 * their bisectors, leaving the arcs, user offsets and ordinary angle marks untouched. */
import { boxesOverlap, labelBox } from './label-box';
import { CURVE_LABEL_DIST } from './style';
import type { PlacedLabel, Primitive } from './types';
import type { Rect, View } from './viewport';

/** Limit offsets to the range available when dragging the label (ADR-0049). */
const LIMIT_PX = 100;
const STEP_PX = 4;

function spaced(label: PlacedLabel, taken: readonly Rect[], view: View): PlacedLabel {
  const first = labelBox(label);
  if (!taken.some((box) => boxesOverlap(first, box))) return label;
  const rad = (label.angle * Math.PI) / 180;
  const dx = Math.cos(rad);
  const dy = -Math.sin(rad);
  for (let r = CURVE_LABEL_DIST + STEP_PX; r <= LIMIT_PX; r += STEP_PX) {
    const at = { x: label.anchor.x + r * dx, y: label.anchor.y + r * dy };
    const candidate = { ...label, at };
    const box = labelBox(candidate);
    if (box.minX < 0 || box.minY < 0 || box.maxX > view.size.width || box.maxY > view.size.height)
      break;
    if (!taken.some((other) => boxesOverlap(box, other))) return candidate;
  }
  // No readable position within reach. Keep the original so the user can drag it.
  return label;
}

/** Reserve all fixed labels first, then each automatic angle in draw order. */
export function spaceAngleValues(
  placed: Map<number, PlacedLabel>,
  byId: ReadonlyMap<number, Primitive>,
  view: View,
): Rect[] {
  const taken: Rect[] = [];
  const auto: PlacedLabel[] = [];
  for (const label of placed.values()) {
    if (byId.get(label.id)?.label?.autoAngleValue) auto.push(label);
    else taken.push(labelBox(label));
  }
  for (const label of auto) {
    const next = spaced(label, taken, view);
    placed.set(next.id, next);
    taken.push(labelBox(next));
  }
  return taken;
}

/** The original angle spacing and point directions get first choice.
 * If a value covers a dot, move it along its bisector only when the new
 * position clears every other label, including nearby point names. */
export function clearAngleValues(
  placed: Map<number, PlacedLabel>,
  byId: ReadonlyMap<number, Primitive>,
  dots: readonly Rect[],
  view: View,
): void {
  for (const label of placed.values()) {
    if (!byId.get(label.id)?.label?.autoAngleValue) continue;
    const box = labelBox(label);
    if (!dots.some((d) => boxesOverlap(d, box))) continue;
    const others = Array.from(placed.values())
      .filter((l) => l.id !== label.id)
      .map(labelBox);
    placed.set(label.id, spaced(label, others.concat(dots), view));
  }
}
