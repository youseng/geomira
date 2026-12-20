/** ADR-0166. A chord cut by a sixth of a turn equals the two radii.
 * Keep this as a checked, inspectable configuration. */
import { ONE } from '@geomira/num/rational';
import type { Attempts, Configuration, ConfigurationView } from './configuration-library-view';

function* match(v: ConfigurationView): Attempts {
  for (const { map, pre, img } of v.c.terms.images) {
    yield undefined;
    const m = v.c.terms.maps.get(map);
    const center = m?.fixedPoints[0];
    if (!m?.rotation || !center || !m.turn || m.turn.den !== 1n) continue;
    // A turn of 120° agrees with −60° on directions but gives a different chord.
    const angle = ((m.turn.num % 360n) + 360n) % 360n;
    if (angle !== 60n && angle !== 300n) continue;
    const [o, x, y] = [center, pre, img].map((k) => v.points.get(v.c.points.find(k)));
    if (
      o === undefined ||
      x === undefined ||
      y === undefined ||
      !v.distinct(o, x, y) ||
      !v.proper(o, x, y)
    )
      continue;
    for (const t of [x, y])
      yield { kind: 'length', ids: [x, y, t, o], scale: ONE, triangle: [o, x, y] };
  }
}
export const EQUILATERAL: Configuration = {
  name: 'Equilateral triangle',
  reason: 'A 60° rotation in either direction makes the chord as long as both radii.',
  match,
};
