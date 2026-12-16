import type { Value } from '../value';

/** Older segment/ray files could bind their only admissible ratio root to slot 1
 * when an external root in slot 0 was clipped away. At unit ratio the two lines
 * have just one intersection. Retain the primary name and its dependants. */
export function ratioSlot<T>(
  slot: number,
  kind: string,
  role: string | undefined,
  host: Value<T>,
  linear: boolean,
): number {
  if (
    (kind === 'quotient' || kind === 'ratio') &&
    linear &&
    host.kind === 'line' &&
    (host.lo !== null || host.hi !== null) &&
    (slot === 0 || slot === 1) &&
    (role === 'primary' || role === 'secondary')
  )
    return role === 'primary' ? 0 : 1;
  return slot;
}
