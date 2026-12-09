/**
 * The loci of the length, area and power conditions (ADR-0087), field-generic and exact wherever
 * the condition is (squares, never square roots, except where a distance to a line or a unit
 * normal needs one):
 *   - equidistant: PA = PB → the perpendicular bisector of AB (direction rot90(B − A));
 *   - at_distance: PA = r, or PA = BC → the circle centred at A (r² = r·r or |BC|²);
 *   - in_ratio: PA = k·PB (k > 0, k ≠ 1) → the Apollonius circle, centre (A − k²B)/(1 − k²),
 *     r² = k²|AB|²/(1 − k²)²;
 *   - dist_line: dist(P, ℓ) = r → two parallels ℓ ± r·n (n the unit normal rot90(d)/|d|),
 *     orient(+) on the left of ℓ's direction;
 *   - equidistant_lines: dist(P, ℓ) = dist(P, m) → the two bisectors s_ℓ = s_m (orient(+)) and
 *     s_ℓ = −s_m (orient(−)), s the signed distances along the unit normals; parallel lines:
 *     the midline alone;
 *   - area_point: [PAB] = k (k > 0, unsigned) → two parallels to AB, cross(B − A, P − A) = ±2k,
 *     orient(+) on the left of A → B;
 *   - sq_sum: PA² + PB² = k → the circle centred at M = (A + B)/2, r² = (k − |AB|²/2)/2;
 *   - sq_diff: PA² − PB² = k → the line ⟂ AB through M + (k / 2|AB|²)·(B − A);
 *   - equal_power: pow(P, ω) = pow(P, γ) → the radical axis;
 *   - at_power: pow(P, ω) = k → the circle concentric with ω, r² = r_ω² + k.
 * Degenerate cases (each → Undefined): coincident defining points (A = B; for at_distance B = C
 * only when r is then 0); r ≤ 0 or k ≤ 0 where a positive size is needed (r = 0, k = 0 name
 * the curve itself: "P lies on it"); k = 1 for in_ratio ("use equidistant"); an empty circle
 * (sq_sum below |AB|²/2, at_power below −r_ω²); coincident lines (equidistant_lines: every
 * point); concentric circles (equal_power). A unit normal not representable → Inexact.
 */
import { inexact, isInexact, type Field, type Inexact } from '@geomira/num/field';
import { half, isZeroVec, vAdd, vDot, vRot90, vScale, vSub } from '../../geom';
import type { EvalContext } from '../../tool';
import { undef, type Line, type Undefined, type Value, type Vec } from '../../value';
import { circleAt, lineAt, numAt, pointAt } from '../args';
import { parallelism } from '../parallel-lines';
import type { Locus, Piece } from './solutions';

type Out<T> = Locus<T> | Undefined | Inexact | 'bad';

const line = <T>(p: Vec<T>, d: Vec<T>): Line<T> => ({
  kind: 'line',
  p,
  d,
  lo: null,
  hi: null,
  chiral: false,
});

function one<T>(curve: Piece<T>['curve'], what: string): Locus<T> {
  return { pieces: [{ curve, label: 0 }], excluded: [], excludedWhy: '', what };
}

function sq<T>(F: Field<T>, a: Vec<T>, b: Vec<T>): T {
  const w = vSub(F, a, b);
  return vDot(F, w, w);
}

function mid<T>(F: Field<T>, a: Vec<T>, b: Vec<T>): Vec<T> {
  return vScale(F, vAdd(F, a, b), half(F));
}

/** A positive size: Undefined (with `zero` when it is 0) unless n > 0. */
function positive<T>(
  F: Field<T>,
  n: T,
  zero: string,
  ctx: EvalContext,
): Undefined | Inexact | undefined {
  const s = F.sign(n, 'dimensionless', ctx);
  if (s === 'none') return inexact(`the sign of the size needs an order, which ${F.name} lacks`);
  if (s === 1) return undefined;
  return undef(s === -1 ? 'the size must be positive' : zero);
}

/** PA = PB. */
export function equidistantLocus<T>(
  F: Field<T>,
  args: readonly Value<T>[],
  ctx: EvalContext,
): Out<T> {
  const [A, B] = [pointAt(args, 0), pointAt(args, 1)];
  if (A === undefined || B === undefined || args.length !== 2) return 'bad';
  const d = vSub(F, B, A);
  if (isZeroVec(F, d, ctx)) return undef('A = B: every point is as far from A as from B');
  return one(line(mid(F, A, B), vRot90(F, d)), 'PA = PB');
}

/** PA = r (a number) or PA = BC. */
export function atDistanceLocus<T>(
  F: Field<T>,
  args: readonly Value<T>[],
  ctx: EvalContext,
): Out<T> {
  const A = pointAt(args, 0);
  const r = numAt(args, 1);
  const [B, C] = [pointAt(args, 1), pointAt(args, 2)];
  if (A === undefined) return 'bad';
  let r2: T;
  if (r !== undefined && args.length === 2) {
    const bad = positive(F, r.v, 'r = 0: the only point is A itself', ctx);
    if (bad !== undefined) return bad;
    r2 = F.mul(r.v, r.v);
  } else if (B !== undefined && C !== undefined && args.length === 3) {
    if (isZeroVec(F, vSub(F, C, B), ctx)) return undef('B = C: the only point is A itself');
    r2 = sq(F, B, C);
  } else return 'bad';
  return one({ kind: 'circle', c: A, r2, arc: null }, 'PA = r');
}

/** PA = k·PB, k > 0, k ≠ 1. */
export function inRatioLocus<T>(F: Field<T>, args: readonly Value<T>[], ctx: EvalContext): Out<T> {
  const [A, B, k] = [pointAt(args, 0), pointAt(args, 1), numAt(args, 2)];
  if (A === undefined || B === undefined || k === undefined || args.length !== 3) return 'bad';
  if (isZeroVec(F, vSub(F, B, A), ctx)) return undef('A = B: PA / PB is 1 everywhere');
  const bad = positive(F, k.v, 'k = 0: the only point is A itself', ctx);
  if (bad !== undefined) return bad;
  const k2 = F.mul(k.v, k.v);
  const den = F.sub(F.one, k2);
  if (F.isZero(den, 'dimensionless', ctx))
    return undef('k = 1: the locus is the perpendicular bisector; use equidistant(…)');
  const c = vScale(F, vSub(F, A, vScale(F, B, k2)), F.div(F.one, den));
  const r2 = F.div(F.mul(k2, sq(F, A, B)), F.mul(den, den));
  return one({ kind: 'circle', c, r2, arc: null }, 'PA = k·PB');
}

/** The unit normal rot90(d)/|d| of a line (Inexact when |d| is not representable). */
function unitNormal<T>(F: Field<T>, l: Line<T>): Vec<T> | Inexact {
  const n = F.sqrt(vDot(F, l.d, l.d));
  return isInexact(n) ? n : vScale(F, vRot90(F, l.d), F.div(F.one, n));
}

/** dist(P, ℓ) = r. */
export function distLineLocus<T>(F: Field<T>, args: readonly Value<T>[], ctx: EvalContext): Out<T> {
  const [l, r] = [lineAt(args, 0), numAt(args, 1)];
  if (l === undefined || r === undefined || args.length !== 2) return 'bad';
  if (isZeroVec(F, l.d, ctx)) return undef('the line has no direction');
  const bad = positive(F, r.v, 'r = 0: P lies on ℓ itself', ctx);
  if (bad !== undefined) return bad;
  const n = unitNormal(F, l);
  if (isInexact(n)) return n;
  const off = vScale(F, n, r.v);
  return {
    pieces: [
      { curve: line(vAdd(F, l.p, off), l.d), label: 1 },
      { curve: line(vSub(F, l.p, off), l.d), label: -1 },
    ],
    excluded: [],
    excludedWhy: '',
    what: 'dist(P, ℓ) = r',
  };
}

/** dist(P, ℓ) = dist(P, m). */
export function equidistantLinesLocus<T>(
  F: Field<T>,
  args: readonly Value<T>[],
  ctx: EvalContext,
): Out<T> {
  const [l, m] = [lineAt(args, 0), lineAt(args, 1)];
  if (l === undefined || m === undefined || args.length !== 2) return 'bad';
  if (isZeroVec(F, l.d, ctx) || isZeroVec(F, m.d, ctx)) return undef('a line has no direction');
  const how = parallelism(F, l, m, ctx);
  if (how === 'coincident') return undef('ℓ = m: every point is as far from ℓ as from m');
  const [nl, nm] = [unitNormal(F, l), unitNormal(F, m)];
  if (isInexact(nl)) return nl;
  if (isInexact(nm)) return nm;
  const what = 'dist(P, ℓ) = dist(P, m)';
  if (how === 'parallel') {
    const foot = vSub(F, l.p, vScale(F, nl, vDot(F, nl, vSub(F, l.p, m.p))));
    // The midline alone, labelled orient(+): orient(−) names no branch of parallel lines.
    return {
      ...one(line(mid(F, l.p, foot), l.d), what),
      pieces: [{ curve: line(mid(F, l.p, foot), l.d), label: 1 }],
    };
  }
  const X = meet(F, l, m);
  const bisector = (sign: 1 | -1): Piece<T> => {
    const normal = sign === 1 ? vSub(F, nl, nm) : vAdd(F, nl, nm);
    return { curve: line(X, vRot90(F, normal)), label: sign };
  };
  return { pieces: [bisector(1), bisector(-1)], excluded: [], excludedWhy: '', what };
}

/** The common point of two lines that are not parallel. */
function meet<T>(F: Field<T>, a: Line<T>, b: Line<T>): Vec<T> {
  const w = vSub(F, b.p, a.p);
  const den = F.sub(F.mul(a.d.x, b.d.y), F.mul(a.d.y, b.d.x));
  const t = F.div(F.sub(F.mul(w.x, b.d.y), F.mul(w.y, b.d.x)), den);
  return vAdd(F, a.p, vScale(F, a.d, t));
}

/** [PAB] = k (unsigned). */
export function areaLocus<T>(F: Field<T>, args: readonly Value<T>[], ctx: EvalContext): Out<T> {
  const [A, B, k] = [pointAt(args, 0), pointAt(args, 1), numAt(args, 2)];
  if (A === undefined || B === undefined || k === undefined || args.length !== 3) return 'bad';
  const d = vSub(F, B, A);
  if (isZeroVec(F, d, ctx)) return undef('A = B: every triangle PAB is flat');
  const bad = positive(F, k.v, 'k = 0: P lies on line AB', ctx);
  if (bad !== undefined) return bad;
  const off = vScale(F, vRot90(F, d), F.div(F.add(k.v, k.v), vDot(F, d, d)));
  return {
    pieces: [
      { curve: line(vAdd(F, A, off), d), label: 1 },
      { curve: line(vSub(F, A, off), d), label: -1 },
    ],
    excluded: [],
    excludedWhy: '',
    what: '[PAB] = k',
  };
}

/** PA² + PB² = k. */
export function sqSumLocus<T>(F: Field<T>, args: readonly Value<T>[], ctx: EvalContext): Out<T> {
  const [A, B, k] = [pointAt(args, 0), pointAt(args, 1), numAt(args, 2)];
  if (A === undefined || B === undefined || k === undefined || args.length !== 3) return 'bad';
  const r2 = F.mul(half(F), F.sub(k.v, F.mul(half(F), sq(F, A, B))));
  const s = F.sign(r2, 'area', ctx);
  if (s === 'none') return inexact(`the size needs an order, which ${F.name} lacks`);
  if (s !== 1) return undef('no point: PA² + PB² is at least AB²/2 (at the midpoint)');
  return one({ kind: 'circle', c: mid(F, A, B), r2, arc: null }, 'PA² + PB² = k');
}

/** PA² − PB² = k. */
export function sqDiffLocus<T>(F: Field<T>, args: readonly Value<T>[], ctx: EvalContext): Out<T> {
  const [A, B, k] = [pointAt(args, 0), pointAt(args, 1), numAt(args, 2)];
  if (A === undefined || B === undefined || k === undefined || args.length !== 3) return 'bad';
  const d = vSub(F, B, A);
  if (isZeroVec(F, d, ctx)) return undef('A = B: PA² − PB² is 0 everywhere');
  const p = vAdd(F, mid(F, A, B), vScale(F, d, F.div(F.mul(half(F), k.v), vDot(F, d, d))));
  return one(line(p, vRot90(F, d)), 'PA² − PB² = k');
}

/** pow(P, ω) = pow(P, γ). */
export function equalPowerLocus<T>(
  F: Field<T>,
  args: readonly Value<T>[],
  ctx: EvalContext,
): Out<T> {
  const [w, g] = [circleAt(args, 0), circleAt(args, 1)];
  if (w === undefined || g === undefined || args.length !== 2) return 'bad';
  const d = vSub(F, g.c, w.c);
  if (isZeroVec(F, d, ctx)) return undef('concentric circles: no point has equal powers');
  const t = F.div(F.add(F.sub(w.r2, g.r2), vDot(F, d, d)), F.add(vDot(F, d, d), vDot(F, d, d)));
  return one(line(vAdd(F, w.c, vScale(F, d, t)), vRot90(F, d)), 'pow(P, ω) = pow(P, γ)');
}

/** pow(P, ω) = k. */
export function atPowerLocus<T>(F: Field<T>, args: readonly Value<T>[], ctx: EvalContext): Out<T> {
  const [w, k] = [circleAt(args, 0), numAt(args, 1)];
  if (w === undefined || k === undefined || args.length !== 2) return 'bad';
  const r2 = F.add(w.r2, k.v);
  const s = F.sign(r2, 'area', ctx);
  if (s === 'none') return inexact(`the size needs an order, which ${F.name} lacks`);
  if (s !== 1) return undef('no point: the power of a point is at least −r² (at the centre)');
  return one({ kind: 'circle', c: w.c, r2, arc: null }, 'pow(P, ω) = k');
}
