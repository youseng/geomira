/** ADR-0130. Recompute a finite nearest solution in the rejecting interval field.
 * Never reuse a floating coordinate, a root index or a rounded distance. */
import { isInexact, type Field } from '@geomira/num/field';
import { fromNumber } from '@geomira/num/rational';
import { bandThreshold, zeroThreshold } from '@geomira/num/tolerance';
import { vAdd, vCross, vDot, vRot90, vScale, vSub } from '../geom';
import type { EvalContext } from '../tool';
import { midOff, paramOn } from '../tools/pairs';
import { rangeStatus } from '../tools/range';
import { pointOf, type Circle, type Line, type Point, type Vec } from '../value';

type Curve<T> = Line<T> | Circle<T>;
type Roots<T> = readonly Vec<T>[] | undefined;
interface Part<T> {
  readonly curve: Curve<T>;
  readonly side?: 1 | -1;
  readonly excluded: readonly Vec<T>[];
}

function norm2<T>(F: Field<T>, d: Vec<T>): T {
  return vDot(F, d, d);
}

/** The midpoint of a chord is a projection or the foot of the radical axis.
 * Negative squared offset gives no roots. Ambiguity is not a double root. */
function chord<T>(F: Field<T>, c: Circle<T>, p: Vec<T>, d: Vec<T>, ctx: EvalContext): Roots<T> {
  const gap = F.sub(c.r2, norm2(F, vSub(F, p, c.c)));
  const sign = F.sign(gap, 'area', ctx);
  if (sign === -1) return [];
  if (sign === 0) return [p];
  if (sign !== 1) return undefined;
  const pair = midOff(F, 2, p, F.div(gap, norm2(F, d)), d, false);
  return isInexact(pair) ? undefined : pair.map((x) => x.at);
}

/** Full carriers only. Parallel distinct lines and concentric distinct circles have
 * no finite roots. Coincident carriers or uncertain directions are unsupported. */
function roots<T>(F: Field<T>, h: Curve<T>, s: Curve<T>, ctx: EvalContext): Roots<T> {
  for (const curve of [h, s]) {
    const size = curve.kind === 'circle' ? curve.r2 : norm2(F, curve.d);
    if (F.sign(size, 'area', ctx) !== 1) return undefined;
  }
  if (h.kind === 'circle' && s.kind === 'line') return roots(F, s, h, ctx);
  if (h.kind === 'line') {
    if (s.kind === 'circle') {
      const p = vAdd(F, h.p, vScale(F, h.d, paramOn(F, h, s.c)));
      return chord(F, s, p, h.d, ctx);
    }
    const den = vCross(F, h.d, s.d),
      num = vCross(F, vSub(F, s.p, h.p), s.d);
    if (F.isZero(den, 'area', ctx)) {
      const offset = F.sign(num, 'area', ctx);
      return offset === 1 || offset === -1 ? [] : undefined;
    }
    return [vAdd(F, h.p, vScale(F, h.d, F.div(num, den)))];
  }
  if (s.kind !== 'circle') return undefined;
  const d = vSub(F, s.c, h.c),
    n = norm2(F, d);
  if (F.isZero(n, 'area', ctx)) {
    const diff = F.sign(F.sub(h.r2, s.r2), 'area', ctx);
    return diff === 1 || diff === -1 ? [] : undefined;
  }
  const u = F.div(F.add(n, F.sub(h.r2, s.r2)), F.add(n, n));
  return chord(F, h, vAdd(F, h.c, vScale(F, d, u)), vRot90(F, d), ctx);
}

/** Rotate the base direction for a known vertex. For an unknown vertex the
 * arc centre lies half a chord times cot(k) from its midpoint. For 0 < k < 180
 * the sign of cross(B-A, X-A) picks the open ray or arc in both constructions. */
function angleParts<T>(
  F: Field<T>,
  kind: string,
  a: Point<T>,
  b: Point<T>,
  k: T,
  ctx: EvalContext,
): Part<T>[] | undefined {
  const straight = F.fromRational(fromNumber(180));
  if (
    isInexact(straight) ||
    F.sign(k, 'dimensionless', ctx) !== 1 ||
    F.sign(F.sub(straight, k), 'dimensionless', ctx) !== 1
  )
    return undefined;
  const sn = F.sin(k),
    cs = F.cos(k);
  if (isInexact(sn) || isInexact(cs) || F.sign(sn, 'dimensionless', ctx) !== 1) return undefined;
  const d = vSub(F, b, a),
    normal = vRot90(F, d),
    two = F.add(F.one, F.one);
  if (F.sign(norm2(F, d), 'area', ctx) !== 1) return undefined;
  return ([1, -1] as const).map((side): Part<T> => {
    const v = side === 1 ? normal : vScale(F, normal, F.neg(F.one));
    if (kind === 'vertex') {
      const dir = vAdd(F, vScale(F, d, cs), vScale(F, v, sn));
      return {
        curve: { kind: 'line', p: a, d: dir, lo: null, hi: null, chiral: false },
        side,
        excluded: [a],
      };
    }
    const w = vScale(F, vAdd(F, d, vScale(F, v, F.div(cs, sn))), F.div(F.one, two));
    return {
      curve: { kind: 'circle', c: vAdd(F, a, w), r2: norm2(F, w), arc: null },
      side,
      excluded: [a, b],
    };
  });
}

/** Exclude endpoints before checking side and range. A certain miss is
 * harmless. An unresolved comparison could change which point is nearest. */
function accepts<T>(
  F: Field<T>,
  x: Vec<T>,
  h: Curve<T>,
  p: Part<T>,
  a: Vec<T>,
  d: Vec<T>,
  ctx: EvalContext,
): boolean | undefined {
  const eps = F.fromRational(fromNumber(zeroThreshold('length', ctx)));
  if (isInexact(eps)) return undefined;
  for (const end of p.excluded) {
    const sign = F.sign(F.sub(norm2(F, vSub(F, x, end)), F.mul(eps, eps)), 'area', ctx);
    if (sign === 0 || sign === -1) return false;
    if (sign !== 1) return undefined;
  }
  if (p.side) {
    const side = F.sign(vCross(F, d, vSub(F, x, a)), 'area', ctx);
    if (side !== 1 && side !== -1) return undefined;
    if (side !== p.side) return false;
  }
  if (h.kind === 'circle') return true;
  const r = rangeStatus(F, h, paramOn(F, h, x), ctx, 'solution');
  return r === 'in' ? true : r === 'out' ? false : undefined;
}

/** Require sqrt(b) > sqrt(a) + band without taking a root at an anchor.
 * A tie, including an interval crossing the tie band, cannot select a point. */
function closer<T>(F: Field<T>, a: T, b: T, band2: T, ctx: EvalContext): boolean {
  const gap = F.sub(F.sub(b, a), band2);
  const twice = F.add(a, a);
  return (
    F.sign(gap, 'area', ctx) === 1 &&
    F.sign(F.sub(F.mul(gap, gap), F.mul(F.add(twice, twice), band2)), 'dimensionless', ctx) === 1
  );
}

function closest<T>(
  F: Field<T>,
  items: Vec<T>[],
  anchor: Point<T>,
  ctx: EvalContext,
): Point<T> | undefined {
  const band = F.fromRational(fromNumber(bandThreshold('length', ctx)));
  if (isInexact(band)) return undefined;
  const band2 = F.mul(band, band);
  const ranked = items.map((x) => ({ x, r: norm2(F, vSub(F, x, anchor)) }));
  const win = ranked.find((p) => ranked.every((q) => p === q || closer(F, p.r, q.r, band2, ctx)));
  return win ? pointOf(win.x.x, win.x.y) : undefined;
}

/** A host arc, continuum, no winner or an ambiguous branch remains unavailable. */
export function nearestPoint<T>(
  F: Field<T>,
  kind: string,
  a: Point<T>,
  b: Point<T>,
  k: T,
  h: Curve<T>,
  anchor: Point<T>,
  base: Curve<T> | Point<T> | undefined,
  ctx: EvalContext,
): Point<T> | undefined {
  if (h.kind === 'circle' && h.arc) return undefined;
  const excluded =
    kind === 'perpendicular' || kind === 'parallel' ? [a] : kind === 'quotient' ? [b] : [];
  const parts =
    kind === 'angle' || kind === 'vertex'
      ? angleParts(F, kind, a, b, k, ctx)
      : base && base.kind !== 'point'
        ? [{ curve: base, excluded }]
        : undefined;
  if (!parts) return undefined;
  const items: Vec<T>[] = [];
  const d = vSub(F, b, a);
  for (const part of parts) {
    const candidates = roots(F, h, part.curve, ctx);
    if (!candidates) return undefined;
    for (const x of candidates) {
      const keep = accepts(F, x, h, part, a, d, ctx);
      if (keep === undefined) return undefined;
      if (keep) items.push(x);
    }
  }
  return closest(F, items, anchor, ctx);
}
