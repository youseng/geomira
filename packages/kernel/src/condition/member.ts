import { zeroThreshold } from '@geomira/num/tolerance';
import type { EvalContext } from '../tool';
import {
  allowed,
  at,
  distance,
  parameter,
  point,
  ratioAt,
  ratioParameter,
  wrap,
  TAU,
  type Curve,
  type Track,
  type V,
} from './geometry';

function frame(s: Curve): { start: number; span: number } {
  if (s.kind === 'circle') {
    const start = s.arc ? parameter(s, s.arc.from) : 0;
    return { start, span: s.arc ? wrap(parameter(s, s.arc.to) - start) : TAU };
  }
  if (s.lo !== null && s.hi !== null) return { start: s.lo, span: s.hi - s.lo };
  return { start: s.lo ?? s.hi ?? 0, span: s.hi !== null ? -1 : 1 };
}
/** Relative position along the actual segment or arc. A finite solution ignores t. */
export function member(s: Track, t: number, ctx: EvalContext, focal = false): Track | string {
  if (s.kind === 'point') return s;
  const { start, span } = frame(s);
  const p =
    focal && s.kind === 'circle' && s.ratio && !s.arc
      ? ratioAt(s.ratio, t * s.ratio.rate)
      : at(s, start + span * t);
  if (!Number.isFinite(p.x) || !Number.isFinite(p.y))
    return 'This position is outside numerical range.';
  // On a full circle the rotation itself establishes incidence. Rechecking it
  // at the distant end of a near-bisector circle can discard a valid saved angle.
  if (s.kind === 'circle' && s.ratio?.nearUnit && !s.arc && !s.excluded?.length) return point(p);
  return allowed(s, p, ctx)
    ? point(p)
    : 'This position is outside the locus or at an excluded endpoint.';
}
export function dragMember(s: Track, where: V, ctx: EvalContext, focal = false): number | string {
  if (s.kind === 'point') return 'An isolated solution is determined by its parents.';
  if (s.kind === 'circle' && distance(where, s.c) <= zeroThreshold('length', ctx))
    return 'The circle center has no nearest direction.';
  if (focal && s.kind === 'circle' && s.ratio && !s.arc) return ratioParameter(s.ratio, where);
  const { start, span } = frame(s);
  const raw = parameter(s, where);
  let t = (s.kind === 'circle' ? wrap(raw - start) : raw - start) / span;
  if (s.kind === 'circle' && s.arc && t > 1)
    t = distance(where, s.arc.from) < distance(where, s.arc.to) ? 0 : 1;
  if (s.kind === 'line' && (s.lo !== null || s.hi !== null)) t = Math.max(0, t);
  if (s.kind === 'line' && s.lo !== null && s.hi !== null) t = Math.min(1, t);
  return typeof member(s, t, ctx) === 'string' ? 'The endpoint is excluded.' : t;
}

/** Project a board click onto the closest admissible component, including an isolated contact. */
export function positionOnLocus(track: Track, where: V, ctx: EvalContext) {
  let best: { index: number; t: number; gap: number } | undefined;
  for (const [index, s] of (track.components ?? [track]).entries()) {
    const t = s.kind === 'point' ? 0 : dragMember(s, where, ctx);
    if (typeof t !== 'number') continue;
    const p = member(s, t, ctx);
    if (typeof p === 'string' || p.kind !== 'point') continue;
    const gap = distance(p, where);
    if (!best || gap < best.gap) best = { index: s.componentKey ?? index, t, gap };
  }
  return best;
}
