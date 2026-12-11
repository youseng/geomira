import { zeroThreshold } from '@geomira/num/tolerance';
import type { EvalContext } from '../tool';
import type { Circle, Line, Point, Vec } from '../value';

export type V = Vec<number>;
/** In local coordinates z = X − origin the ratio circle satisfies h |z|² + 2 g·z = 0. */
export interface RatioEquation {
  origin: V;
  h: number;
  g: V;
  rate: number;
  nearUnit: boolean;
}
export type Curve = Line<number> | (Circle<number> & { readonly ratio?: RatioEquation });
export type Shape = Curve | Point<number>;
export type Track = Shape & {
  readonly excluded?: readonly V[];
  readonly componentKey?: number;
  readonly components?: readonly Track[];
};
export function componentAt(parts: readonly Track[], key: number): Track | undefined {
  return parts.find((p, i) => (p.componentKey ?? i) === key);
}
export const TAU = 2 * Math.PI;
export const plus = (a: V, b: V): V => ({ x: a.x + b.x, y: a.y + b.y });
export const minus = (a: V, b: V): V => ({ x: a.x - b.x, y: a.y - b.y });
export const times = (a: V, t: number): V => ({ x: a.x * t, y: a.y * t });
export const dot = (a: V, b: V): number => a.x * b.x + a.y * b.y;
export const cross = (a: V, b: V): number => a.x * b.y - a.y * b.x;
export const rot = (v: V): V => ({ x: -v.y, y: v.x });
export const norm = (v: V): number => Math.hypot(v.x, v.y);
export const distance = (a: V, b: V): number => norm(minus(a, b));
export const point = (v: V): Point<number> => ({ kind: 'point', x: v.x, y: v.y });
export const line = (
  p: V,
  d: V,
  lo: number | null = null,
  hi: number | null = null,
): Line<number> => ({ kind: 'line', p, d, lo, hi, chiral: false });
export const circle = (c: V, r: number): Circle<number> => ({
  kind: 'circle',
  c,
  r2: r * r,
  arc: null,
});
export const wrap = (a: number): number => ((a % TAU) + TAU) % TAU;

/** Rotate from the known internal division point without subtracting the centre and radius. */
export function ratioAt(q: RatioEquation, angle: number): V {
  const half = Math.sin(angle / 2);
  return plus(
    q.origin,
    plus(times(q.g, (-2 * half * half) / q.h), times(rot(q.g), Math.sin(angle) / q.h)),
  );
}

/** Arc length from the internal division point in units of the distance between the foci.
 * This coordinate remains well conditioned on the finite branch as the ratio crosses one. */
export function ratioParameter(q: RatioEquation, where: V): number {
  const z = minus(where, q.origin);
  const length = norm(q.g);
  const unit = times(q.g, 1 / length);
  return Math.atan2(q.h * cross(unit, z), length + q.h * dot(unit, z)) / q.rate;
}

export function ratioGap(q: RatioEquation, p: V): number {
  const z = minus(p, q.origin);
  return (q.h * dot(z, z) + 2 * dot(q.g, z)) / (norm(plus(times(z, q.h), q.g)) + norm(q.g));
}

export function parameter(c: Curve, p: V): number {
  if (c.kind === 'circle') return wrap(Math.atan2(p.y - c.c.y, p.x - c.c.x));
  return dot(minus(p, c.p), c.d) / dot(c.d, c.d);
}
export function at(c: Curve, t: number): V {
  if (c.kind === 'circle' && c.ratio?.nearUnit) {
    // Legacy documents measure the angle from the positive x-axis.
    const q = c.ratio;
    const sign = Math.sign(q.h);
    const delta = t - Math.atan2(sign * q.g.y, sign * q.g.x);
    return ratioAt(q, delta - TAU * Math.round(delta / TAU));
  }
  return c.kind === 'line'
    ? plus(c.p, times(c.d, t))
    : plus(c.c, times({ x: Math.cos(t), y: Math.sin(t) }, Math.sqrt(c.r2)));
}
export function ends(c: Curve): V[] {
  if (c.kind === 'circle') return c.arc ? [c.arc.from, c.arc.to] : [];
  return [c.lo, c.hi].flatMap((t) => (t === null ? [] : [at(c, t)]));
}
export function contains(s: Shape, p: V, ctx: EvalContext): boolean {
  const eps = zeroThreshold('length', ctx);
  if (s.kind === 'point') return distance(s, p) <= eps;
  if (s.kind === 'circle') {
    const gap = s.ratio?.nearUnit ? ratioGap(s.ratio, p) : distance(p, s.c) - Math.sqrt(s.r2);
    if (Math.abs(gap) > eps) return false;
    if (!s.arc) return true;
    const { from, to } = s.arc;
    return cross(minus(to, from), minus(p, from)) <= eps * distance(from, to);
  }
  const d = norm(s.d);
  if (Math.abs(cross(minus(p, s.p), s.d)) > eps * d) return false;
  const t = parameter(s, p),
    tol = eps / d;
  if (s.outside && s.lo !== null && s.hi !== null) return t <= s.lo + tol || t >= s.hi - tol;
  return (s.lo === null || t >= s.lo - tol) && (s.hi === null || t <= s.hi + tol);
}
export function allowed(s: Track, p: V, ctx: EvalContext): boolean {
  return (
    contains(s, p, ctx) && !s.excluded?.some((v) => distance(v, p) <= zeroThreshold('length', ctx))
  );
}
export function sameCarrier(a: Curve, b: Curve): boolean {
  // A continuum requires coincident supporting curves. Use round-off accuracy here:
  // the normal drawing tolerance would classify distinct close parallels as coincident.
  const close = (x: number, y: number, scale: number) =>
    Math.abs(x - y) <= 32 * Number.EPSILON * scale;
  if (a.kind === 'circle' && b.kind === 'circle') {
    const r = Math.max(Math.sqrt(a.r2), Math.sqrt(b.r2));
    return close(a.c.x, b.c.x, r) && close(a.c.y, b.c.y, r) && close(a.r2, b.r2, r * r);
  }
  if (a.kind !== 'line' || b.kind !== 'line') return false;
  const w = minus(b.p, a.p);
  return (
    close(cross(a.d, b.d), 0, norm(a.d) * norm(b.d)) && close(cross(a.d, w), 0, norm(a.d) * norm(w))
  );
}
