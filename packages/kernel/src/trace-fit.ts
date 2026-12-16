/**
 * Numerical hints for a sampled locus (ADR-0100). Fit a single supporting curve to ALL
 * runs; never replace the traced paths by an extrapolation through a gap or past an end.
 */
import { FloatField as F } from '@geomira/num/float-field';
import { BAND, EPS, MAX_SCALE } from '@geomira/num/tolerance';
import {
  coeffsOf,
  conicDet,
  conicType,
  halfGradient,
  makeConic,
  qValue,
  type Coeffs,
} from './conic';
import { mapConicAround } from './conic-around';
import { FLOAT_ARG_LIMIT } from './limits';
import type { TraceFit, TracePaths, TraceVertex, Vec } from './value';

export type { TraceFit } from './value';

type XY = Vec<number>;
interface Data {
  readonly world: readonly TraceVertex[];
  readonly local: readonly XY[];
  readonly origin: XY;
  readonly span: number;
  readonly scale: number;
  readonly tolerance: number;
}

interface Column {
  readonly values: number[];
  readonly factors: number[];
}

/** The signal and the same linear combination of the original basis columns. */
function subtract(a: Column, b: Column, multiple: number): Column {
  const fn = (xs: number[], ys: number[]) => xs.map((x, i) => x - multiple * (ys[i] ?? 0));
  return { values: fn(a.values, b.values), factors: fn(a.factors, b.factors) };
}

function dot(a: number[], b: number[]): number {
  let total = 0;
  for (let i = 0; i < a.length; i++) total += (a[i] ?? 0) * (b[i] ?? 0);
  return total;
}

/**
 * Pivoted modified Gram-Schmidt on the three to six monomial columns. The last column is
 * its residual after least-squares projection on the others. Its accumulated factors give
 * the coefficients of the implicit curve. Reject rank loss and poor leverage (a tiny arc,
 * nearly collinear samples, etc.) before testing the fit at every sample. Using the original
 * columns avoids squaring the condition number with the normal equations.
 */
function implicit(rows: number[][]): number[] | undefined {
  const columns = (rows[0] ?? []).map((_, j) => ({
    values: rows.map((row) => row[j] ?? 0),
    factors: (rows[0] ?? []).map((_, i) => (i === j ? 1 : 0)),
  }));
  let remaining: Column[] = columns;
  while (remaining.length > 1) {
    let best: Column | undefined;
    let norm = 0;
    for (const candidate of remaining) {
      const n = dot(candidate.values, candidate.values);
      if (n > norm) {
        best = candidate;
        norm = n;
      }
    }
    if (!best || norm <= BAND * rows.length) return undefined;
    const basis = best;
    remaining = remaining
      .filter((c) => c !== basis)
      .map((c) => subtract(c, basis, dot(c.values, basis.values) / norm));
  }
  return remaining[0]?.factors;
}

/** Require independent positions beyond the five that would interpolate a conic exactly. */
function enoughPositions(local: readonly XY[]): boolean {
  const distinct: XY[] = [];
  for (const p of local) {
    if (distinct.every((q) => Math.hypot(p.x - q.x, p.y - q.y) > BAND)) distinct.push(p);
    if (distinct.length >= 8) return true;
  }
  return false;
}

function lineFit({ world, local, origin, span, tolerance }: Data): TraceFit | undefined {
  const [a = 0, b = 0, c = 0] = implicit(local.map(({ x, y }) => [x, y, 1])) ?? [];
  const n = Math.hypot(a, b);
  if (n === 0) return undefined;
  const p = { x: origin.x - (a * span * c) / (n * n), y: origin.y - (b * span * c) / (n * n) };
  // Orient by the first resolved motion rather than the arbitrary sign of the QR pivot.
  const first = local[0];
  if (!first) return undefined;
  const next = local.find((q) => Math.hypot(q.x - first.x, q.y - first.y) > BAND);
  if (!next) return undefined;
  const sign = (next.y - first.y) * a - (next.x - first.x) * b < 0 ? -1 : 1;
  const d = { x: (-sign * b) / n, y: (sign * a) / n };
  let maxError = 0;
  for (const q of world)
    maxError = Math.max(maxError, Math.abs((q.x - p.x) * d.y - (q.y - p.y) * d.x));
  if (!(maxError <= tolerance)) return undefined;
  return {
    kind: 'line',
    line: { kind: 'line', p, d, chiral: false, lo: null, hi: null },
    maxError,
  };
}

function circleFit({ world, local, origin, span, tolerance }: Data): TraceFit | undefined {
  const [a = 0, b = 0, c = 0, k = 0] =
    implicit(local.map(({ x, y }) => [2 * x, 2 * y, 1, x * x + y * y])) ?? [];
  if (k === 0) return undefined;
  const u = -a / k,
    v = -b / k;
  const r = Math.sqrt(u * u + v * v - c / k);
  // The centre cannot be reliably inferred from a very short arc.
  if (!(r > 0 && r <= 8)) return undefined;
  const center = { x: origin.x + span * u, y: origin.y + span * v };
  const radius = r * span;
  let maxError = 0;
  for (const q of world)
    maxError = Math.max(maxError, Math.abs(Math.hypot(q.x - center.x, q.y - center.y) - radius));
  if (!(maxError <= tolerance)) return undefined;
  const first = world[0];
  if (!first) return undefined;
  const dx = first.x - center.x,
    dy = first.y - center.y;
  const length = Math.hypot(dx, dy);
  if (length === 0) return undefined;
  const anchor = { x: center.x + (radius * dx) / length, y: center.y + (radius * dy) / length };
  return {
    kind: 'circle',
    circle: { kind: 'circle', c: center, r2: radius * radius, arc: null, anchor },
    maxError,
  };
}

/** A pole can put most of the adaptive samples far beyond the original figure. Estimate the
 * conic's frame from one position per parameter bin in that case. Every position still has
 * to pass the distance check. No bin contributes more than once to the reference frame. */
function chart({ world, origin, span, scale }: Data): { origin: XY; span: number } {
  if (span <= 8 * scale) return { origin, span };
  const bins = new Map<number, XY>();
  for (const p of world) bins.set(Math.round(p.t * 64), p);
  const points = [...bins.values()];
  const median = (select: (p: XY) => number) =>
    points.map(select).sort((a, b) => a - b)[Math.floor(points.length / 2)] ?? 0;
  const x = median((p) => p.x),
    y = median((p) => p.y);
  const radius = median((p) => Math.hypot(p.x - x, p.y - y));
  return radius > EPS * scale ? { origin: { x, y }, span: radius } : { origin, span };
}

/** Project a sample onto the fitted conic before using it as a known point for gliders. */
function conicAnchor(q: Coeffs<number>, p: XY, scale: number): XY | undefined {
  const g = halfGradient(F, q, p);
  const s = qValue(F, q, p) / (2 * (g.x * g.x + g.y * g.y));
  const a = { x: p.x - s * g.x, y: p.y - s * g.y };
  if (!Number.isFinite(a.x) || !Number.isFinite(a.y)) return undefined;
  const h = halfGradient(F, q, a);
  const error = Math.abs(qValue(F, q, a)) / (2 * Math.hypot(h.x, h.y));
  return error <= EPS * scale ? a : undefined;
}

/** A parabola has rank-one quadratic part. Noise in the samples can otherwise turn it into
 * an ellipse or hyperbola with a distant centre. Snap only within the uncertainty of the fit,
 * then require the resulting curve to pass the same all-samples distance check. */
function quadratic(a: number, b: number, c: number, error: number): [number, number] {
  const norm = a * a + 2 * b * b + c * c;
  if (norm === 0 || Math.abs(a * c - b * b) > norm * Math.min(Math.sqrt(EPS), 64 * error))
    return [a, c];
  return Math.abs(a) > Math.abs(c) ? [a, (b * b) / a] : [(b * b) / c, c];
}

function conicFit(data: Data): TraceFit | undefined {
  const { world, scale, tolerance } = data;
  const { origin, span } = chart(data);
  // Keep monomials bounded even for samples on the far side of an asymptote.
  const fit = implicit(
    world.map((p) => {
      const x = (p.x - origin.x) / span,
        y = (p.y - origin.y) / span,
        w = 1 / (1 + x * x + y * y);
      return [w * x * x, 2 * w * x * y, w * y * y, 2 * w * x, 2 * w * y, w];
    }),
  );
  if (!fit) return undefined;
  const [u = 0, b = 0, v = 0, d = 0, e = 0, f = 0] = fit;
  const [a, c] = quadratic(u, b, v, tolerance / span);
  const q: Coeffs<number> = [a, b, c, d * span, e * span, f * span * span];
  if (Math.abs(conicDet(F, [a, b, c, d, e, f])) <= BAND) return undefined;
  const k = makeConic(F, q, undefined, { scale });
  if (k.kind !== 'conic') return undefined;
  const m = [1, 0, origin.x, 0, 1, origin.y, 0, 0, 1] as const;
  const conic = mapConicAround(F, coeffsOf(k), m, { x: 0, y: 0 }, origin, false);
  if (conic.kind !== 'conic') return undefined;
  const kind = conicType(F, conic, { scale });
  if (typeof kind !== 'string') return undefined;
  const coeffs = coeffsOf(conic);
  // |Q|/|∇Q| is the same first-order distance used for conic incidence in the kernel.
  let maxError = 0;
  let anchor: XY | undefined;
  for (const p of world) {
    const g = halfGradient(F, coeffs, p);
    const error = Math.abs(qValue(F, coeffs, p)) / (2 * Math.hypot(g.x, g.y));
    maxError = Math.max(maxError, error);
    // At a distant pole even the last bit of the direction moves X by O(|X|).
    if (!(error <= tolerance + EPS * Math.hypot(p.x - origin.x, p.y - origin.y))) return undefined;
    anchor ??= conicAnchor(coeffs, p, scale);
  }
  return { kind, conic: anchor ? { ...conic, anchor } : conic, maxError };
}

/**
 * Candidate shapes ordered by simplicity. Work in a translated, scaled frame so recognition
 * depends on the observed motion. Degenerate cases: no reliable spread, too few samples,
 * ambiguous rank or excessive residual → unclassified. A resolved stationary path is a point.
 */
export function fitTrace(paths: TracePaths, scale: number): TraceFit {
  const unknown: TraceFit = { kind: 'unclassified' };
  const world = paths.flat();
  if (world.length < 8 || !(scale >= 1 && scale <= MAX_SCALE)) return unknown;
  let left = Infinity,
    bottom = Infinity,
    right = -Infinity,
    top = -Infinity;
  for (const { x, y, t } of world) {
    if (!(Math.abs(x) <= FLOAT_ARG_LIMIT && Math.abs(y) <= FLOAT_ARG_LIMIT && t >= 0 && t <= 1))
      return unknown;
    left = Math.min(left, x);
    right = Math.max(right, x);
    bottom = Math.min(bottom, y);
    top = Math.max(top, y);
  }
  const span = Math.hypot(right - left, top - bottom);
  const origin = { x: (left + right) / 2, y: (bottom + top) / 2 };
  if (span <= EPS * scale) {
    let maxError = 0;
    for (const p of world)
      maxError = Math.max(maxError, Math.hypot(p.x - origin.x, p.y - origin.y));
    return { kind: 'point', point: { kind: 'point', ...origin }, maxError };
  }
  const rounding = Number.EPSILON * Math.max(Math.abs(origin.x), Math.abs(origin.y)) * 4;
  if (span <= BAND * scale || rounding > Math.sqrt(EPS) * span) return unknown;
  const local = world.map((p) => ({ x: (p.x - origin.x) / span, y: (p.y - origin.y) / span }));
  if (!enoughPositions(local)) return unknown;
  const tolerance = EPS * Math.min(scale, span) + rounding;
  const data = { world, local, origin, span, scale, tolerance };
  return lineFit(data) ?? circleFit(data) ?? conicFit(data) ?? unknown;
}
