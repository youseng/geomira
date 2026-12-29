/**
 * Incidence decisions (internal): "P lies on the circle" and "P lies on the line", used by
 * tangent(P, c) and other(a, b, P). A conic's: conic-incidence.ts (ADR-0042). Each is a DECISION with the banded sign of num
 * (ADR-0002): a gap of zero (within EPS·scale) is "on"; a gap inside the band is
 * ambiguous (Undefined, never silently on or off); anything larger is "not on". The gap
 * is measured as a length, so small circles and short segments are judged like large ones
 * (ADR-0004). In exact fields the tests are exact and need no normalisation.
 */
import { BAND } from '@geomira/num/tolerance';
import { assertNever } from '@geomira/num/assert';
import { isInexact, type Field, type FieldSign } from '@geomira/num/field';
import { signNormalized, vCross, vDot, vSub } from './geom';
import type { EvalContext } from './tool';
import { undef, type Circle, type Line, type Undefined, type Vec } from './value';

/**
 * √a2 − √b2 as a length, from two squares a2, b2 ≥ 0: (a2 − b2) / (√a2 + √b2) when both
 * roots are representable (always in FloatField), else a2 − b2 (exact fields, where only
 * its zero and sign are used; they are the same). Measuring a discriminant this way keeps
 * a rounding residue of a zero tiny (no square root of it is taken) and judges small and
 * large circles alike (ADR-0004 item 1, ADR-0006). Degenerate: a2 = b2 = 0 → 0.
 */
export function rootGap<T>(F: Field<T>, a2: T, b2: T): T {
  const raw = F.sub(a2, b2);
  const [a, b] = [F.sqrt(a2), F.sqrt(b2)];
  if (isInexact(a) || isInexact(b)) return raw;
  const sum = F.add(a, b);
  return F.eq(sum, F.zero) ? raw : F.div(raw, sum);
}

/**
 * |P − O| − r as a length (rootGap of d² and r²). Degenerate: none (r2 > 0 is the
 * caller's check, so d + r > 0).
 */
export function circleGap<T>(F: Field<T>, P: Vec<T>, c: Circle<T>): T {
  const w = vSub(F, P, c.c);
  return rootGap(F, vDot(F, w, w), c.r2);
}

/**
 * ADR-0324. Measure a circle's length gap against at most its own radius
 * (the smaller radius for a pair). A far point or the unit floor must
 * never make distinct chord ends count as one. A large derived circle
 * retains the tighter drawing band. Exact signs need no rescaling.
 * Callers supply positive squared radii of nondegenerate circles.
 */
export function circleGapSign<T>(
  F: Field<T>,
  gap: T,
  ctx: EvalContext,
  first: Circle<T>,
  second: Circle<T> = first,
): FieldSign {
  if (F.kind === 'float') {
    const smaller = F.toNumber(first.r2) <= F.toNumber(second.r2) ? first.r2 : second.r2;
    if (F.toNumber(smaller) < ctx.scale * ctx.scale)
      return signNormalized(F, gap, smaller, 'dimensionless', ctx);
  }
  return F.sign(gap, 'length', ctx);
}

/**
 * The count from a gap (a length) and its exact zero test mod p. Degenerate cases: clearly
 * negative → Undefined(`missing`); within the band → 1 (the double point).
 */
export function countFromGap<T>(
  F: Field<T>,
  gap: T,
  ctx: EvalContext,
  circle: Circle<T>,
  missing: string,
): 1 | 2 | Undefined {
  const s = circleGapSign(F, gap, ctx, circle);
  if (s === -1) return undef(missing);
  if (s === 'none') return F.isZero(gap, 'length', ctx) ? 1 : 2;
  return s === 1 ? 2 : 1;
}

// ADR-0124. Conditional evaluation for rejection only. If the incidence
// hypothesis remains possible, enclose the tangent or other intersection
// under that hypothesis. All ordinary construction decisions stay independent.
function decide<T>(
  F: Field<T>,
  s: FieldSign,
  zero: () => boolean,
  what: string,
): Undefined | undefined {
  if (F.kind === 'interval' && s === 'ambiguous') return undefined;
  switch (s) {
    case 0:
      return undefined;
    case 'ambiguous':
      return undef(`ambiguous: within the band of incidence (${what})`);
    case 1:
    case -1:
      return undef(what);
    case 'none':
      return zero() ? undefined : undef(what);
    default:
      return assertNever(s, 'field sign');
  }
}

/**
 * Undefined unless P lies on c; `what` is the reason ("tangent(P, c) needs P on c").
 * Degenerate cases: P off c → Undefined(what); within the band → Undefined("ambiguous:
 * within the band of incidence (what)"); mod p (no order) → the exact zero test.
 */
export function requireOnCircle<T>(
  F: Field<T>,
  P: Vec<T>,
  c: Circle<T>,
  ctx: EvalContext,
  what: string,
): Undefined | undefined {
  const gap = circleGap(F, P, c);
  return decide(F, circleGapSign(F, gap, ctx, c), () => F.isZero(gap, 'length', ctx), what);
}

/**
 * Undefined unless P lies on the carrier line of l (the distance cross / |d| as a
 * length). Degenerate cases as requireOnCircle; l must have a direction (caller's check).
 */
export function requireOnLine<T>(
  F: Field<T>,
  P: Vec<T>,
  l: Line<T>,
  ctx: EvalContext,
  what: string,
): Undefined | undefined {
  const cross = vCross(F, vSub(F, P, l.p), l.d);
  const dd = vDot(F, l.d, l.d);
  const s = signNormalized(F, cross, dd, 'length', ctx);
  return decide(F, s, () => F.isZero(cross, 'length', ctx), what);
}

/**
 * ADR-0324. A computed circle crossing can lose its low bits when translated
 * back to the drawing. Test both supports before branch selection. Preserve
 * the double point inside the contact band. A point outside it makes the
 * pair ambiguous, since dropping just that point could select the other one.
 * Exact and interval branches keep their own arithmetic.
 */
export function crossingIssue<T>(
  F: Field<T>,
  ctx: EvalContext,
  candidates: readonly { readonly at: Vec<T> }[],
  c: Circle<T>,
  other: Circle<T> | Line<T>,
): Undefined | undefined {
  if (F.kind !== 'float') return undefined;
  const within = (p: Vec<T>, curve: Circle<T> | Line<T>) => {
    let gap: T;
    if (curve.kind === 'circle') {
      gap = circleGap(F, p, curve);
    } else {
      const norm = F.sqrt(vDot(F, curve.d, curve.d));
      if (isInexact(norm) || F.eq(norm, F.zero)) return false;
      gap = F.div(vCross(F, vSub(F, p, curve.p), curve.d), norm);
    }
    const radius = Math.sqrt(F.toNumber(curve.kind === 'circle' ? curve.r2 : c.r2));
    return Math.abs(F.toNumber(gap)) < BAND * Math.min(ctx.scale, radius);
  };
  return candidates.every(({ at }) => within(at, c) && within(at, other))
    ? undefined
    : undef('ambiguous: the intersection cannot be located accurately on both curves');
}
