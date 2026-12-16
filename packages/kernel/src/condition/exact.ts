import { fromNumber } from '@geomira/num/rational';
import { inexact, isInexact, type Field } from '@geomira/num/field';
import { vAdd, vSub, vDot, vRot90, vScale } from '../geom';
import type { EvalContext } from '../tool';
import { pointOf, type Value, type Line, type Circle, type Point, type Vec } from '../value';
import { lineLinePair, lineCirclePair, circleCirclePair } from '../tools/pairs';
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
  const pair =
    h.kind === 'line'
      ? s.kind === 'line'
        ? lineLinePair(F, h, s, ctx)
        : lineCirclePair(F, h, s, ctx, true)
      : s.kind === 'line'
        ? lineCirclePair(F, s, h, ctx, false)
        : circleCirclePair(F, h, s, ctx);
  if ('kind' in pair) return unresolved();
  const count = pair.count();
  if (typeof count !== 'number') return unresolved();
  const list = pair.list(count);
  if ('kind' in list) return unresolved();
  if (s.kind === 'line' && h.kind === 'line' && ratioSlot(slot, kind, role, h, true) > 0)
    return unresolved();
  const found = list.find((c) => slot < 0 || c.side === 0 || c.side === (slot % 2 === 0 ? -1 : 1));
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
