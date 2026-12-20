import { directionInputs, lineInputs, perpKey } from './closure-reasons';
import type { ClosureState } from './closure-view';
import type { Instance } from './closure-data';

export const STATED_RIGHT = 'Right angle specified by the construction';
export const STATED_ANGLE = 'Stated angle condition';

// ADR-0230. This is an ordinary angle, so two identical summands
// totaling 180° leave only 90° in either orientation.
export function statedRight(x: Instance) {
  if (x.origin !== 'condition_path' || x.claim !== 'angle_sum') return undefined;
  const [a, p, b, d, q, e, k] = x.args;
  if (!a || !p || !b || a !== d || p !== q || b !== e || k !== 'q180') return undefined;
  return { a, p, b };
}

/** Retain a perpendicular between known carriers as well as an angle
 * row. The circle on the diameter can then explain other angles. */
export function rightCarriers(c: ClosureState, x: Instance) {
  const angle = statedRight(x);
  if (!angle || !c.reasons) return undefined;
  const { a, p, b } = angle;
  if (!c.apart(a, p) || !c.apart(b, p) || !c.apart(a, b)) return undefined;
  const l = c.lineThrough(p, a),
    r = c.lineThrough(p, b);
  if (!l || !r) return undefined;
  const u = c.parallelClass(l),
    v = c.parallelClass(r);
  if (u === v) return undefined;
  const known = c.reasons.put(perpKey(u, v), STATED_RIGHT, [
    c.reasons.instance(x),
    ...lineInputs(c, p, a, l),
    ...lineInputs(c, p, b, r),
    ...directionInputs(c, l),
    ...directionInputs(c, r),
  ]);
  return known && ([u, v] as const);
}
