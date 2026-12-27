import { screenAngle } from './label-curves';
import { CURVE_LABEL_DIST } from './style';
import type { DisplayItem } from './types';

/** When several named lines share a point, the immediate compass positions
 * can all be occupied. Walk each way along the visible line, keeping the name
 * a few pixels to its side and within the 100 px label drag range (ADR-0049).
 * The original midpoint stays the anchor for both drawing and dragging. */
export function* alongLine(item: DisplayItem) {
  const path = item.paths[0];
  if (path?.kind !== 'poly') return;
  const [a, b] = path.pts;
  if (!a || !b) return;
  const angle = screenAngle(a, b);
  const limit = Math.min(96, Math.hypot(a.x - b.x, a.y - b.y) / 2);
  for (let shift = 16; shift <= limit; shift += 16) {
    const dist = Math.hypot(shift, CURVE_LABEL_DIST);
    for (const dx of [shift, -shift]) {
      for (const dy of [CURVE_LABEL_DIST, -CURVE_LABEL_DIST]) {
        const deg = ((angle + Math.atan2(dy, dx)) * 180) / Math.PI;
        yield { deg: (deg + 360) % 360, dist };
      }
    }
  }
}
