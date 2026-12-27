import type { Field } from '@geomira/num/field';
import type { Point, Value } from '../value';

/** At unit ratio a bounded carrier has just one crossing. Older files may
 * have bound that point to either signed slot. On the segment joining the
 * foci there is only one possible division for *every* finite ratio. The
 * exterior root passes through infinity as k crosses one, swapping the
 * signed slots. Keep the primary name on the single admissible crossing
 * (-1) and make the secondary inactive. Never renumber a clipped pair on
 * another carrier or override an explicit orientation selector. */
export function ratioSlot<T>(
  F: Field<T>,
  slot: number,
  kind: string,
  role: string | undefined,
  host: Value<T>,
  linear: boolean,
  a: Point<T>,
  b: Point<T>,
): number | undefined {
  if (
    (kind !== 'quotient' && kind !== 'ratio') ||
    host.kind !== 'line' ||
    (host.lo === null && host.hi === null) ||
    (slot !== 0 && slot !== 1) ||
    (role !== 'primary' && role !== 'secondary')
  )
    return slot;
  if (linear) return role === 'primary' ? 0 : 1;
  if (
    host.outside ||
    host.lo === null ||
    host.hi === null ||
    !F.eq(host.lo, F.zero) ||
    !F.eq(host.hi, F.one)
  )
    return slot;
  const spans = (u: Point<T>, v: Point<T>) =>
    F.eq(host.p.x, u.x) &&
    F.eq(host.p.y, u.y) &&
    F.eq(host.d.x, F.sub(v.x, u.x)) &&
    F.eq(host.d.y, F.sub(v.y, u.y));
  if (!spans(a, b) && !spans(b, a)) return slot;
  return role === 'primary' ? -1 : undefined;
}
