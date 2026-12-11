import { rational, toNumber, type Rational } from '@geomira/num/rational';
import { bandThreshold, EPS, zeroThreshold } from '@geomira/num/tolerance';
import type { EvalContext } from '../tool';
import type { Circle, Line } from '../value';
import type { Root } from './domains';
import {
  dot,
  line,
  minus,
  norm,
  plus,
  ratioGap,
  rot,
  times,
  type Curve,
  type RatioEquation,
  type V,
} from './geometry';

export function ratioEquation(a: V, b: V, k: number, exact?: Rational): RatioEquation {
  const ab = minus(b, a);
  const left = 1 / (1 + k);
  const right = k / (1 + k);
  // Separate a literal from one before rounding. Both roots matter on a full line.
  const h = exact
    ? toNumber(rational(exact.den - exact.num, exact.den + exact.num))
    : (1 - k) / (1 + k);
  return {
    origin: k <= 1 ? plus(a, times(ab, right)) : minus(b, times(ab, left)),
    h,
    g: times(ab, left * right),
    rate: h / (left * right),
    // Centre/radius subtraction magnifies roundoff relative to the focal distance by 1/|h|.
    nearUnit: Math.abs(h) <= (32 * Number.EPSILON) / EPS,
  };
}

/** Restrict to X = origin + n*y + u*t. Vieta's product gives the smaller
 * root without subtracting two numbers of the order of the circle's radius. */
function onLine(q: RatioEquation, line: Line<number>, ctx: EvalContext): Root[] {
  const u = times(line.d, 1 / norm(line.d));
  const n = rot(u);
  const y = dot(minus(line.p, q.origin), n);
  const base = plus(q.origin, times(n, y));
  const gu = dot(q.g, u);
  const gn = dot(q.g, n);
  const c = y * (q.h * y + 2 * gn);
  const disc = gu * gu - q.h * c;
  // Rationalized radius minus distance from the centre to the line.
  const gap = disc / (Math.abs(q.h) * (norm(q.g) + Math.abs(q.h * y + gn)));
  const band = bandThreshold('length', ctx);
  if (gap < -band) return [];
  const at = (t: number) => plus(base, times(u, t));
  if (gap <= band) return [{ p: at(-gu / q.h), side: 0 }];
  const large = -gu - (gu >= 0 ? 1 : -1) * Math.sqrt(disc);
  const t = large / q.h;
  const s = c / large;
  return [
    { p: at(Math.min(t, s)), side: -1 },
    { p: at(Math.max(t, s)), side: 1 },
  ];
}

/** Subtract the host circle equation to obtain its chord in coordinates local
 * to its centre. Its normal is proportional to the line of centres. */
function onCircle(q: RatioEquation, circle: Circle<number>, ctx: EvalContext): Root[] {
  const o = minus(circle.c, q.origin);
  const normal = plus(times(o, q.h), q.g);
  const length = norm(normal);
  if (!length) return []; // concentric: the coincident case was handled by overlap
  const u = times(normal, 1 / length);
  const radius = Math.sqrt(circle.r2);
  if (norm(q.g) / Math.abs(q.h) < radius) {
    // A tiny sagitta on a large host can be an entire diameter on the ratio circle.
    const d = norm(o);
    const offset = (q.h * (d - radius) * (d + radius)) / (2 * length);
    const chord = line(plus(q.origin, times(u, offset)), times(rot(u), -Math.sign(q.h)));
    return onLine(q, chord, ctx);
  }
  const offset = -(q.h * (dot(o, o) + circle.r2) + 2 * dot(q.g, o)) / (2 * length);
  const gap = radius - Math.abs(offset);
  const band = bandThreshold('length', ctx);
  if (gap < -band) return [];
  const mid = plus(circle.c, times(u, offset));
  if (gap <= band) return [{ p: mid, side: 0 }];
  const halfChord = Math.sqrt(gap * (radius + Math.abs(offset)));
  const arm = times(rot(u), -Math.sign(q.h) * halfChord);
  return [
    { p: minus(mid, arm), side: -1 },
    { p: plus(mid, arm), side: 1 },
  ];
}

export function ratioCrossings(q: RatioEquation, host: Curve, ctx: EvalContext): Root[] {
  const roots = host.kind === 'line' ? onLine(q, host, ctx) : onCircle(q, host, ctx);
  return roots.filter((r) => {
    if (!Number.isFinite(r.p.x) || !Number.isFinite(r.p.y)) return false;
    if (r.side !== 0) return true;
    // A chord collapsed inside the tangency band must also pass incidence on the locus.
    // Rationalize the radial gap instead of subtracting the huge centre and radius.
    return Math.abs(ratioGap(q, r.p)) <= zeroThreshold('length', ctx);
  });
}
