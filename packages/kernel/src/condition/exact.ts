import { fromNumber } from '@geomira/num/rational';
import { inexact, isInexact, type Field } from '@geomira/num/field';
import { vAdd, vSub, vDot, vRot90, vScale } from '../geom';
import type { EvalContext } from '../tool';
import { pointOf, type Value, type Line, type Circle, type Point, type Vec } from '../value';
import { lineLinePair, lineCirclePair, circleCirclePair } from '../tools/pairs';
import { nearestPoint } from './selected';
import { ratioSlot } from './ratio-slot';

type Path<T> = Line<T> | Circle<T> | Point<T>;
const unresolved = () =>
  inexact('The exact field cannot represent this conditional locus or its ordered branch.');
function straight<T>(p: Vec<T>, d: Vec<T>, chiral = false): Line<T> {
  return { kind: 'line', p, d, lo: null, hi: null, chiral };
}
function round<T>(c: Vec<T>, r2: T): Circle<T> {
  return { kind: 'circle', c, r2, arc: null };
}
/** Rational loci computed directly in the field. No float coordinate is lifted as an exact result. */
function piece<T>(
  F: Field<T>,
  kind: string,
  a: Point<T>,
  b: Point<T>,
  k: T,
  third: Point<T>,
  part: number,
): Path<T> | undefined {
  const d = vSub(F, b, a),
    n = vDot(F, d, d),
    two = F.add(F.one, F.one);
  const mid = vAdd(F, a, vScale(F, d, F.div(F.one, two)));
  if (kind === 'radius') {
    const s = F.sign(k, 'length', { scale: 1 });
    return s === 0 ? a : s === 1 ? round(a, F.mul(k, k)) : undefined;
  }
  if (F.eq(n, F.zero)) return undefined;
  if (kind === 'equal' || ((kind === 'ratio' || kind === 'quotient') && F.eq(k, F.one)))
    return straight(mid, vRot90(F, d));
  if (kind === 'ratio' || kind === 'quotient') {
    if (F.sign(k, 'dimensionless', { scale: 1 }) !== 1) return F.eq(k, F.zero) ? a : undefined;
    const k2 = F.mul(k, k),
      den = F.sub(F.one, k2),
      v = F.div(F.one, den);
    return round(vSub(F, b, vScale(F, d, v)), F.mul(n, F.mul(k2, F.mul(v, v))));
  }
  if (kind === 'collinear') return straight(a, d);
  if (kind === 'perpendicular' || kind === 'parallel') {
    const diff = vSub(F, third, b);
    if (F.eq(vDot(F, diff, diff), F.zero)) return undefined;
    return straight(a, kind === 'parallel' ? diff : vRot90(F, diff));
  }
  if (kind === 'angle') {
    const degrees = F.toNumber(k);
    if (![45, 90, 135].includes(degrees)) return undefined;
    const exact = F.fromRational(fromNumber(degrees));
    if (isInexact(exact) || !F.eq(k, exact)) return undefined;
    const z = degrees === 90 ? F.zero : (degrees === 45) === (part === 0) ? F.one : F.neg(F.one);
    const c = vAdd(F, mid, vScale(F, vRot90(F, d), F.div(z, two))),
      w = vSub(F, a, c);
    return {
      ...round(c, vDot(F, w, w)),
      arc: part === 0 ? { from: b, to: a } : { from: a, to: b },
    };
  }
  return undefined;
}
function pairFor<T>(F: Field<T>, h: Line<T> | Circle<T>, s: Line<T> | Circle<T>, ctx: EvalContext) {
  if (h.kind === 'line')
    return s.kind === 'line' ? lineLinePair(F, h, s, ctx) : lineCirclePair(F, h, s, ctx, true);
  return s.kind === 'line' ? lineCirclePair(F, s, h, ctx, false) : circleCirclePair(F, h, s, ctx);
}

export function exactPath<T>(F: Field<T>, args: readonly Value<T>[], ctx: EvalContext): Value<T> {
  const [desc, a, b, k, h, key, t] = args;
  if (
    desc?.kind !== 'string' ||
    a?.kind !== 'point' ||
    b?.kind !== 'point' ||
    t?.kind !== 'point' ||
    k?.kind !== 'number' ||
    key?.kind !== 'number'
  )
    return unresolved();
  const [kind = '', mode, filter, , role] = desc.s.split('/');
  if (F.kind === 'interval' && mode === 'near' && filter === 'all') {
    const anchor = args[9];
    if ((h?.kind !== 'line' && h?.kind !== 'circle') || anchor?.kind !== 'point')
      return unresolved();
    const base =
      kind === 'angle' || kind === 'vertex' ? undefined : piece(F, kind, a, b, k.v, t, 0);
    return nearestPoint(F, kind, a, b, k.v, h, anchor, base, ctx) ?? unresolved();
  }
  if (F.kind === 'modp' || filter !== 'all' || (mode !== 'all' && mode !== 'locus'))
    return unresolved();
  const slot = F.toNumber(key.v),
    part = mode === 'locus' ? slot : Math.max(0, Math.floor(slot / 2));
  if (!Number.isInteger(slot) || part < 0 || part > (kind === 'angle' ? 1 : 0)) return unresolved();
  const s = piece(F, kind, a, b, k.v, t, part);
  if (!s) return unresolved();
  if (mode === 'locus') return s;
  if (h?.kind === 'string')
    return h.s === 'plane' && !['angle', 'perpendicular', 'parallel'].includes(kind)
      ? s
      : unresolved();
  if (!h || (h.kind !== 'line' && h.kind !== 'circle') || s.kind === 'point') return unresolved();
  const pair = pairFor(F, h, s, ctx);
  if ('kind' in pair) return unresolved();
  const count = pair.count();
  if (typeof count !== 'number') return unresolved();
  const list = pair.list(count);
  if ('kind' in list) return unresolved();
  const index = ratioSlot(F, slot, kind, role, h, s.kind === 'line', a, b);
  if (index === undefined || (s.kind === 'line' && h.kind === 'line' && index > 0))
    return unresolved();
  const found = list.find(
    (c) => index < 0 || c.side === 0 || c.side === (index % 2 === 0 ? -1 : 1),
  );
  if (!found) return unresolved();
  if (
    (kind === 'angle' || kind === 'perpendicular' || kind === 'parallel') &&
    [a, ...(kind === 'angle' ? [b] : [])].some(
      (p) => F.eq(p.x, found.at.x) && F.eq(p.y, found.at.y),
    )
  )
    return unresolved();
  return pointOf(found.at.x, found.at.y);
}
export function exactMember<T>(F: Field<T>, args: readonly Value<T>[]): Value<T> {
  const [s, t] = args;
  if (s?.kind === 'point') return s;
  const component = args[2];
  if (F.kind === 'interval' && t?.kind === 'number') {
    if (component && !(component.kind === 'string' && component.s === '0')) return unresolved();
    if (s?.kind === 'line') return lineMember(F, s, t.v);
    if (s?.kind === 'circle' && !s.arc) return circleMember(F, s, t.v);
    return unresolved();
  }
  if (
    component &&
    !(component.kind === 'string' && (component.s === '0' || component.s === 'ratio'))
  )
    return unresolved();
  if (t?.kind !== 'number' || s?.kind !== 'line' || F.kind === 'modp') return unresolved();
  if (s.lo !== null || s.hi !== null) return unresolved();
  const q = vAdd(F, s.p, vScale(F, s.d, t.v));
  return pointOf(q.x, q.y);
}

/** ADR-0130. Relative position in member.ts. Reject gaps, unsupported components
 * and uncertain endpoint comparisons instead of extending a segment. */
function lineMember<T>(F: Field<T>, s: Line<T>, t: T): Value<T> {
  if (s.outside) return unresolved();
  const { lo, hi } = s;
  const bounded = lo !== null || hi !== null;
  const unit = { scale: 1 };
  const nonnegative = (a: T) => {
    const sign = F.sign(a, 'dimensionless', unit);
    return sign === 1 || sign === 0;
  };
  if (bounded && !nonnegative(t)) return unresolved();
  if (lo !== null && hi !== null && !nonnegative(F.sub(F.one, t))) return unresolved();
  const span = lo !== null && hi !== null ? F.sub(hi, lo) : hi !== null ? F.neg(F.one) : F.one;
  const parameter = F.add(lo ?? hi ?? F.zero, F.mul(span, t));
  const x = vAdd(F, s.p, vScale(F, s.d, parameter));
  return pointOf(x.x, x.y);
}

/** Full turn based at the positive x-axis. A nonpositive radius or unsupported
 * trigonometric operation cannot supply a comparison. */
function circleMember<T>(F: Field<T>, s: Circle<T>, t: T): Value<T> {
  const turn = F.fromRational(fromNumber(360));
  if (isInexact(turn) || F.sign(s.r2, 'area', { scale: 1 }) !== 1) return unresolved();
  const degrees = F.mul(turn, t),
    r = F.sqrt(s.r2);
  const x = F.cos(degrees),
    y = F.sin(degrees);
  if (isInexact(x) || isInexact(y) || isInexact(r)) return unresolved();
  return pointOf(F.add(s.c.x, F.mul(r, x)), F.add(s.c.y, F.mul(r, y)));
}
