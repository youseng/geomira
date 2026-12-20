/** ADR-0126. Evaluate the same homogeneous coordinates on intervals. */
import { inexact, isInexact, type Field, type Inexact } from '@geomira/num/field';
import { fromInteger } from '@geomira/num/rational';
import { vAdd, vDot, vScale, vSub } from '../geom';
import type { EvalContext } from '../tool';
import type { Triangle } from '../tools/triangle';
import { pointOf, type Value, type Vec } from '../value';
import { barycentrics } from './catalog';
import { arithmetic, cyclic, type Arithmetic, type Corner, type Triple } from './coordinates';

/** A formula is optional. Abort it at the first unrepresentable subexpression. */
function scalar<T>(x: T | Inexact): T {
  if (isInexact(x)) throw new RangeError(x.reason);
  return x;
}

function operations<T>(F: Field<T>): Arithmetic<T> {
  const mul = (x: T, y: T) => F.mul(x, y);
  const n = (k: number) => scalar(F.fromRational(fromInteger(k)));
  return arithmetic<T>({
    n,
    add: (x, y) => F.add(x, y),
    sub: (x, y) => F.sub(x, y),
    mul,
    div: (x, y) => F.div(x, y),
    pow(x, k) {
      const square = mul(x, x);
      return mul(square, k === 3 ? x : square);
    },
    root3: () => scalar(F.sqrt(n(3))),
  });
}

/** Positive side lengths and a positive area. An uncertain half-angle
 * radicand makes the calculation unavailable. Never snap equal sides. */
function corner<T>(F: Field<T>, ops: Arithmetic<T>, a: T, b: T, c: T, area: T): Corner<T> {
  const { add, sub, mul, div } = ops;
  const bc = mul(b, c),
    twice = add(bc, bc);
  const cos = div(sub(add(mul(b, b), mul(c, c)), mul(a, a)), twice);
  const sin = div(area, bc);
  const half = (x: T, y: T) => scalar(F.sqrt(div(mul(x, y), add(twice, twice))));
  return {
    side: a,
    cos,
    sin,
    cos2: sub(mul(add(cos, cos), cos), F.one),
    sin2: mul(add(sin, sin), cos),
    cosHalf: half(add(add(a, b), c), sub(add(b, c), a)),
    sinHalf: half(sub(add(a, b), c), sub(add(a, c), b)),
  };
}

/** Common scale chosen for conditioning only. Homogeneous ratios are
 * invariant under any positive uniform rescaling of the triangle. */
function corners<T>(
  F: Field<T>,
  ops: Arithmetic<T>,
  t: Triangle<T>,
  ctx: EvalContext,
): Triple<Corner<T>> {
  const length = (v: Vec<T>) => scalar(F.sqrt(vDot(F, v, v)));
  const sides: Triple<T> = [length(vSub(F, t.u, t.v)), length(t.v), length(t.u)];
  const k = sides.reduce((a, b) => (F.toNumber(a) > F.toNumber(b) ? a : b));
  const sign = F.sign(t.cross, 'area', ctx);
  if (sign !== 1 && sign !== -1) throw new RangeError('Uncertain triangle orientation');
  const area = F.div(sign === 1 ? t.cross : F.neg(t.cross), F.mul(k, k));
  return cyclic(
    cyclic(sides, (s) => F.div(s, k)),
    (a, b, c) => corner(F, ops, a, b, c, area),
  );
}

/** An ideal or singular center, a divisor straddling zero, or an
 * oversized coordinate gives Inexact. No ordinary verdict uses this result. */
export function encloseCenter<T>(
  F: Field<T>,
  t: Triangle<T>,
  i: number,
  ctx: EvalContext,
): Value<T> {
  try {
    const ops = operations(F);
    const [a, b, c] = barycentrics(ops, i, corners(F, ops, t, ctx));
    const sum = F.add(F.add(a, b), c);
    const u = vScale(F, t.u, F.div(b, sum)),
      v = vScale(F, t.v, F.div(c, sum));
    const p = vAdd(F, t.a, vAdd(F, u, v));
    return pointOf(p.x, p.y);
  } catch (err) {
    if (!(err instanceof RangeError)) throw err;
    return inexact('No finite interval for this Kimberling center');
  }
}
