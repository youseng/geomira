/**
 * If adding the nominal movement to a coordinate has no effect, several
 * identical rounded samples can manufacture a zero noise floor (ADR-0319).
 * Check the construction used by a claim only. The exact rungs do not
 * depend on this test.
 */
import { FLOOR_DELTA } from '@geomira/num/tolerance';
import type { Value } from '@geomira/kernel/value';

export function lostResolution(v: Value<number> | undefined, size: number): boolean {
  const p =
    v?.kind === 'point' ? v : v?.kind === 'line' ? v.p : v?.kind === 'circle' ? v.c : undefined;
  if (!p) return false;
  const magnitude = Math.max(Math.abs(p.x), Math.abs(p.y));
  return magnitude + FLOOR_DELTA * size === magnitude;
}

export function unresolved(): { kind: 'ill-conditioned'; reason: string } {
  return {
    kind: 'ill-conditioned',
    reason: 'ill-conditioned: move the figure closer to the origin to check this claim',
  };
}
