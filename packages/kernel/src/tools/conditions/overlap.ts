/**
 * Whether two ranges of ONE curve share a stretch (ADR-0087 decision 3): the carrier and a piece
 * of a locus can lie on the same full line or circle and still meet only at an end (a segment
 * behind a ray's vertex, the upper and lower halves of the circle on diameter AB for ∠APB = 90°).
 * Only a shared stretch is "infinitely many"; ends alone are points, and the ends of a piece are
 * the condition's excluded points.
 *
 * Exact in every field with an order: two ranges I, J of one curve share a stretch iff an end of
 * one lies strictly inside the other, or a point strictly inside J lies inside I. The interior
 * point is rational: the middle of a segment, a step along a ray, any point of a line; on an
 * arc, the second intersection of the circle with a line through the arc's start turned from
 * the chord towards the arc by half the angle to the tangent (Vieta, no square root).
 *
 * Degenerate cases: an end within the band of the other range's end counts as that end (no
 * stretch); a field without an order → Inexact (from the range and arc decisions).
 */
import { isInexact, type Field, type Inexact } from '@geomira/num/field';
import { isZeroVec, two, vAdd, vDot, vRot90, vScale, vSub } from '../../geom';
import type { EvalContext } from '../../tool';
import type { Circle, Line, Vec } from '../../value';
import { arcStatus } from '../arc-range';
import { paramOn } from '../pairs';
import { rangeStatus } from '../range';

type Curve<T> = Line<T> | Circle<T>;

function ends<T>(F: Field<T>, c: Curve<T>): Vec<T>[] {
  if (c.kind === 'circle') return c.arc === null ? [] : [c.arc.from, c.arc.to];
  const at = (t: T | null) => (t === null ? [] : [vAdd(F, c.p, vScale(F, c.d, t))]);
  return [...at(c.lo), ...at(c.hi)];
}

function lineInterior<T>(F: Field<T>, l: Line<T>): Vec<T> {
  const t =
    l.lo !== null && l.hi !== null
      ? F.div(F.add(l.lo, l.hi), two(F))
      : l.lo !== null
        ? F.add(l.lo, F.one)
        : l.hi !== null
          ? F.sub(l.hi, F.one)
          : F.zero;
  return vAdd(F, l.p, vScale(F, l.d, t));
}

/** A point strictly inside an arc (see the module comment). */
function arcInterior<T>(
  F: Field<T>,
  c: Circle<T>,
  from: Vec<T>,
  to: Vec<T>,
  ctx: EvalContext,
): Vec<T> {
  const chord = vSub(F, to, from);
  // The arc runs counter-clockwise from `from` to `to`: it lies on the right of the chord.
  const w = F.neg(F.one);
  const right = vScale(F, vRot90(F, chord), w);
  const out = vSub(F, from, c.c);
  const lean = vDot(F, right, out);
  const half = F.div(vDot(F, chord, chord), F.add(two(F), two(F)));
  // s = half the slope at which the direction chord + s·right meets the tangent at `from`.
  const s = F.sign(lean, 'area', ctx) === 1 ? F.div(half, lean) : F.one;
  const v = vAdd(F, chord, vScale(F, right, s));
  const t = F.neg(F.div(F.mul(two(F), vDot(F, out, v)), vDot(F, v, v)));
  return vAdd(F, from, vScale(F, v, t));
}

/** 'in' when X lies strictly inside c's range (not within the band of an end). */
function strictlyIn<T>(F: Field<T>, c: Curve<T>, X: Vec<T>, ctx: EvalContext): boolean | Inexact {
  if (ends(F, c).some((E) => isZeroVec(F, vSub(F, X, E), ctx))) return false;
  const s =
    c.kind === 'line'
      ? rangeStatus(F, c, paramOn(F, c, X), ctx, 'solution')
      : arcStatus(F, c, X, ctx, 'solution');
  if (s === 'in') return true;
  if (s === 'out') return false;
  return isInexact(s) ? s : false;
}

/** Whether ranges a and b of one full curve share a stretch (see the module comment). */
export function shareStretch<T>(
  F: Field<T>,
  a: Curve<T>,
  b: Curve<T>,
  ctx: EvalContext,
): boolean | Inexact {
  // A full circle holds every arc of positive length.
  if ((a.kind === 'circle' && a.arc === null) || (b.kind === 'circle' && b.arc === null))
    return true;
  const inside =
    b.kind === 'line'
      ? lineInterior(F, b)
      : b.arc === null
        ? b.c
        : arcInterior(F, b, b.arc.from, b.arc.to, ctx);
  const tests: [Curve<T>, Vec<T>][] = [
    ...ends(F, b).map((E): [Curve<T>, Vec<T>] => [a, E]),
    ...ends(F, a).map((E): [Curve<T>, Vec<T>] => [b, E]),
    [a, inside],
  ];
  for (const [c, X] of tests) {
    const r = strictlyIn(F, c, X, ctx);
    if (r !== false) return r;
  }
  return false;
}
