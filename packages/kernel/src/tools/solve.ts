/**
 * The one-unknown solver (ADR-0087 decision 5): the points X of a line, segment, ray, circle
 * or arc where a condition lhs(X) = rhs(X) holds, found numerically, and the one nearest a
 * stored hint. The object is parameterised (X = p + t·d on a line, X = c + r(cos t, sin t)
 * with t in degrees on a circle); the residual lhs − rhs (or sin(lhs − rhs) for a directed
 * angle condition, mode 1: equal mod 180°) is sampled at SOLVE_SAMPLES parameters, every sign
 * change is refined by bisection, and every sample minimum is refined by a golden-section
 * search; a refined parameter is a root only if |residual| ≤ SOLVE_ACCEPT·max(1, |lhs|, |rhs|)
 * there (so a jump, such as an undirected angle passing 180°, or a pole, is never a root).
 *
 * Degenerate cases:
 *   - an exact field (Q, mod p) → Inexact (the roots are found numerically);
 *   - a circle of radius 0 → Undefined; a line with d = 0 → Undefined;
 *   - the residual 0 at every sample (≥ half of them defined), or at three consecutive
 *     samples (a whole stretch, such as an arc seeing AB at the given angle) → Undefined
 *     "infinitely many";
 *   - no root → Undefined "no solution: no point of the … satisfies the condition";
 *   - two roots equally near the hint (within BAND of the object's parameter span) →
 *     Undefined (ambiguous), never a silent pick;
 *   - a full line or ray is searched within SOLVE_REACH·scale of its base point; two roots
 *     closer than one sample step with no sign change between them may be missed.
 */
import { isInexact, type Field, type Inexact } from '@geomira/num/field';
import { fromNumber } from '@geomira/num/rational';
import {
  BAND,
  SOLVE_ACCEPT,
  SOLVE_ITERATIONS,
  SOLVE_REACH,
  SOLVE_SAMPLES,
} from '@geomira/num/tolerance';
import type { EvalContext } from '../tool';
import {
  pointOf,
  undef,
  type Circle,
  type Line,
  type Undefined,
  type Value,
  type Vec,
} from '../value';
import { curveName } from './conditions/solutions';

/** The two sides of the condition at X, or why they are not defined there. */
export type Residual<T> = (X: Vec<T>) => { readonly l: T; readonly r: T } | Undefined | Inexact;

/** 0: lhs = rhs; 1: lhs ≡ rhs (mod 180°), for directed angles. */
export type SolveMode = 0 | 1;

interface Param<T> {
  readonly lo: number;
  readonly hi: number;
  readonly periodic: boolean;
  readonly what: string;
  at(t: number): Vec<T> | Inexact;
}

function lift<T>(F: Field<T>, x: number): T | Inexact {
  return F.fromRational(fromNumber(x));
}

function lineParam<T>(F: Field<T>, l: Line<T>, ctx: EvalContext): Param<T> | Undefined {
  const [dx, dy] = [F.toNumber(l.d.x), F.toNumber(l.d.y)];
  const len = Math.hypot(dx, dy);
  if (!(len > 0)) return undef('solve: the line has no direction');
  const reach = (SOLVE_REACH * Math.max(ctx.scale, 1)) / len;
  const lo =
    l.lo === null ? (l.hi === null ? -reach : F.toNumber(l.hi) - 2 * reach) : F.toNumber(l.lo);
  const hi = l.hi === null ? (l.lo === null ? reach : lo + 2 * reach) : F.toNumber(l.hi);
  const at = (t: number): Vec<T> | Inexact => {
    const s = lift(F, t);
    if (isInexact(s)) return s;
    return { x: F.add(l.p.x, F.mul(s, l.d.x)), y: F.add(l.p.y, F.mul(s, l.d.y)) };
  };
  return { lo, hi, periodic: false, what: curveName(l), at };
}

function circleParam<T>(F: Field<T>, c: Circle<T>): Param<T> | Undefined | Inexact {
  if (!(F.toNumber(c.r2) > 0)) return undef('solve: the circle has radius 0');
  const r = F.sqrt(c.r2);
  if (isInexact(r)) return r;
  if (!(F.toNumber(r) > 0)) return undef('solve: the circle has radius 0');
  const at = (t: number): Vec<T> | Inexact => {
    const s = lift(F, t);
    if (isInexact(s)) return s;
    const [cos, sin] = [F.cos(s), F.sin(s)];
    if (isInexact(cos)) return cos;
    if (isInexact(sin)) return sin;
    return { x: F.add(c.c.x, F.mul(r, cos)), y: F.add(c.c.y, F.mul(r, sin)) };
  };
  if (c.arc === null) return { lo: 0, hi: 360, periodic: true, what: 'circle', at };
  const [a0, a1] = [angleAt(F, c.c, c.arc.from), angleAt(F, c.c, c.arc.to)];
  const span = (((a1 - a0) % 360) + 360) % 360;
  return { lo: a0, hi: a0 + span, periodic: false, what: 'arc', at };
}

/** The direction of X − c in degrees. */
function angleAt<T>(F: Field<T>, c: Vec<T>, X: Vec<T>): number {
  const [x, y] = [F.toNumber(X.x) - F.toNumber(c.x), F.toNumber(X.y) - F.toNumber(c.y)];
  return (Math.atan2(y, x) * 180) / Math.PI;
}

function paramOf<T>(
  F: Field<T>,
  carrier: Line<T> | Circle<T>,
  ctx: EvalContext,
): Param<T> | Undefined | Inexact {
  return carrier.kind === 'line' ? lineParam(F, carrier, ctx) : circleParam(F, carrier);
}

const NUMERIC = 'solve finds its roots numerically: not exact over Q';

/** The residual at t as a number with its size, or undefined where it is not defined. */
type Probe = (t: number) => { readonly f: number; readonly s: number } | undefined;

function probeOf<T>(F: Field<T>, p: Param<T>, residual: Residual<T>, mode: SolveMode): Probe {
  return (t) => {
    const X = p.at(t);
    if (isInexact(X)) return undefined;
    const v = residual(X);
    if ('kind' in v) return undefined;
    const [l, r] = [F.toNumber(v.l), F.toNumber(v.r)];
    const d = mode === 1 ? Math.sin(((l - r) * Math.PI) / 180) : l - r;
    const s = mode === 1 ? 1 : Math.max(1, Math.abs(l), Math.abs(r));
    return Number.isFinite(d) ? { f: d, s } : undefined;
  };
}

function bisect(probe: Probe, a: number, b: number, fa: number): number | undefined {
  let [lo, hi, flo] = [a, b, fa];
  for (let i = 0; i < SOLVE_ITERATIONS; i += 1) {
    const mid = (lo + hi) / 2;
    const m = probe(mid);
    if (m === undefined) return undefined;
    if (m.f === 0) return mid;
    if (Math.sign(m.f) === Math.sign(flo)) [lo, flo] = [mid, m.f];
    else hi = mid;
  }
  return (lo + hi) / 2;
}

function golden(probe: Probe, a: number, b: number): number {
  const g = (Math.sqrt(5) - 1) / 2;
  let [lo, hi] = [a, b];
  const size = (t: number): number => Math.abs(probe(t)?.f ?? Infinity);
  for (let i = 0; i < SOLVE_ITERATIONS; i += 1) {
    const [x1, x2] = [hi - g * (hi - lo), lo + g * (hi - lo)];
    if (size(x1) <= size(x2)) hi = x2;
    else lo = x1;
  }
  return (lo + hi) / 2;
}

function accepted(probe: Probe, t: number | undefined): boolean {
  const v = t === undefined ? undefined : probe(t);
  return v !== undefined && Math.abs(v.f) <= SOLVE_ACCEPT * v.s;
}

/** The roots' parameters, 'infinite', or why there are none to look for. */
function rootsIn(p: Param<unknown>, probe: Probe): number[] | 'infinite' | 'stretch' {
  const n = SOLVE_SAMPLES;
  const ts = Array.from({ length: n + 1 }, (_, k) => p.lo + ((p.hi - p.lo) * k) / n);
  const fs = ts.map((t) => probe(t));
  const defined = fs.filter((v) => v !== undefined);
  const zero = fs.map((v) => v !== undefined && Math.abs(v.f) <= SOLVE_ACCEPT * v.s);
  if (defined.length * 2 >= n && zero.filter(Boolean).length === defined.length) return 'infinite';
  if (zero.some((z, k) => z && zero[k + 1] === true && zero[k + 2] === true)) return 'stretch';
  const roots: number[] = [];
  const add = (t: number | undefined): void => {
    if (t === undefined || !accepted(probe, t)) return;
    const near = (p.hi - p.lo) / n ** 3;
    if (!roots.some((u) => Math.abs(u - t) <= near)) roots.push(t);
  };
  for (let k = 0; k <= n; k += 1) {
    const [a, b, c] = [fs[k - 1], fs[k], fs[k + 1]];
    const t = ts[k] ?? p.lo;
    if (b === undefined) continue;
    if (b.f === 0) add(t);
    if (c !== undefined && b.f * c.f < 0) add(bisect(probe, t, ts[k + 1] ?? t, b.f));
    const touching =
      a !== undefined &&
      c !== undefined &&
      Math.abs(b.f) < Math.abs(a.f) &&
      Math.abs(b.f) <= Math.abs(c.f) &&
      a.f * b.f > 0 &&
      b.f * c.f > 0;
    if (touching) add(golden(probe, ts[k - 1] ?? t, ts[k + 1] ?? t));
  }
  return roots.sort((x, y) => x - y);
}

/** Every root's parameter on the carrier (ascending), or why there is none to give. */
export function solveRoots<T>(
  F: Field<T>,
  carrier: Line<T> | Circle<T>,
  residual: Residual<T>,
  mode: SolveMode,
  ctx: EvalContext,
):
  | { readonly roots: readonly number[] | 'infinite' | 'stretch'; readonly what: string }
  | Undefined
  | Inexact {
  if (F.kind !== 'float') return { kind: 'inexact', reason: NUMERIC };
  const p = paramOf(F, carrier, ctx);
  if ('kind' in p) return p;
  return { roots: rootsIn(p, probeOf(F, p, residual, mode)), what: p.what };
}

/** The distance of two parameters (on a full circle: the shorter way round). */
function gap(periodic: boolean, a: number, b: number): number {
  const d = Math.abs(a - b);
  return periodic ? Math.min(d % 360, 360 - (d % 360)) : d;
}

/** The root nearest the hint, as a point. Degenerate cases: see the module comment. */
export function solveNear<T>(
  F: Field<T>,
  carrier: Line<T> | Circle<T>,
  hint: number,
  residual: Residual<T>,
  mode: SolveMode,
  ctx: EvalContext,
): Value<T> {
  if (F.kind !== 'float') return { kind: 'inexact', reason: NUMERIC };
  const p = paramOf(F, carrier, ctx);
  if ('kind' in p) return p;
  const found = solveRoots(F, carrier, residual, mode, ctx);
  if ('kind' in found) return found;
  if (found.roots === 'infinite')
    return undef(`infinitely many: every point of the ${p.what} satisfies the condition`);
  if (found.roots === 'stretch')
    return undef(
      `infinitely many: every point of a stretch of the ${p.what} satisfies the condition`,
    );
  const ranked = [...found.roots].sort(
    (a, b) => gap(p.periodic, a, hint) - gap(p.periodic, b, hint),
  );
  const [first, second] = ranked;
  if (first === undefined)
    return undef(`no solution: no point of the ${p.what} satisfies the condition`);
  const tie =
    second !== undefined &&
    gap(p.periodic, second, hint) - gap(p.periodic, first, hint) <= BAND * (p.hi - p.lo);
  if (tie) return undef('ambiguous: two solutions are equally near the stored hint');
  const X = p.at(first);
  return isInexact(X) ? X : pointOf(X.x, X.y);
}

/** The parameter of X on the carrier (the stored hint of a solution at X), in floats. */
export function parameterOf(carrier: Line<number> | Circle<number>, X: Vec<number>): number {
  if (carrier.kind === 'line') {
    const { p, d } = carrier;
    return ((X.x - p.x) * d.x + (X.y - p.y) * d.y) / (d.x * d.x + d.y * d.y);
  }
  const t = (Math.atan2(X.y - carrier.c.y, X.x - carrier.c.x) * 180) / Math.PI;
  const start =
    carrier.arc === null
      ? 0
      : (Math.atan2(carrier.arc.from.y - carrier.c.y, carrier.arc.from.x - carrier.c.x) * 180) /
        Math.PI;
  return start + ((((t - start) % 360) + 360) % 360);
}
