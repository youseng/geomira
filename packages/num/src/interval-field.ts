/** ADR-0124. An optional veto on numeric coincidences. Containing zero is
 * inconclusive. This is neither an exact field nor a new success rung. */
import { absBig } from './bigint';
import { inexact, type Field, type Inexact } from './field';
import {
  add,
  div,
  down,
  fraction,
  fromRational,
  integer,
  magnitude,
  mul,
  neg,
  sqrt,
  sub,
  UNIT,
  type Interval,
} from './interval';
import { toNumber } from './rational';
import { specialAtan2, twiceSinOfInteger } from './trig';

export { INTERVAL_BITS, UNIT, type Interval } from './interval';

const zero = Object.freeze(integer(0n));
const one = Object.freeze(integer(1n));
const isZero = (a: Interval) => a.lo === 0n && a.hi === 0n;
const full = Object.freeze({ lo: -UNIT, hi: UNIT });

/** When the remaining terms alternate with decreasing magnitude, the
 * first omitted term bounds the error for every argument in the interval. */
function tail(sum: Interval, next: Interval) {
  const radius = magnitude(next);
  return { lo: sum.lo - radius, hi: sum.hi + radius };
}

/** atan(x) in radians for |x| ≤ 1/2. */
function atanSmall(x: Interval) {
  const m = neg(mul(x, x));
  let power = x,
    sum = x;
  for (let i = 3n; ; i += 2n) {
    power = mul(power, m);
    const term = div(power, integer(i));
    if (magnitude(term) <= 2n) return tail(sum, term);
    sum = add(sum, term);
  }
}

// Machin's identity. All operations, including reduction to radians, use bounds.
const PI = Object.freeze(
  sub(
    mul(integer(16n), atanSmall(fraction(1n, 5n))),
    mul(integer(4n), atanSmall(fraction(1n, 239n))),
  ),
);
const RIGHT = 90n * UNIT;

/** Sine or cosine within a quarter turn of zero. The terms decrease
 * from the first nonconstant term even at the endpoints. */
function series(x: Interval, cosine: boolean) {
  const r = div(mul(x, PI), integer(180n));
  const m = neg(mul(r, r));
  let term = cosine ? one : r,
    sum = term;
  for (let i = cosine ? 2n : 3n; ; i += 2n) {
    term = div(mul(term, m), integer(i * (i - 1n)));
    if (magnitude(term) <= 2n) return tail(sum, term);
    sum = add(sum, term);
  }
}

function sin(degrees: Interval): Interval {
  if (degrees.lo === degrees.hi && degrees.lo % UNIT === 0n) {
    const twice = twiceSinOfInteger(degrees.lo / UNIT);
    if (twice !== undefined) return fraction(BigInt(twice), 2n);
  }
  const q = down(degrees.lo + degrees.hi + RIGHT, 2n * RIGHT);
  const x = { lo: degrees.lo - q * RIGHT, hi: degrees.hi - q * RIGHT };
  if (magnitude(x) > RIGHT) return full;
  const value = series(x, (q & 1n) !== 0n);
  return (q & 2n) === 0n ? value : neg(value);
}

const sign = (x: bigint) => (x < 0n ? -1 : x > 0n ? 1 : 0);

/** An individual corner. For the reduced slope t in [1/2,1], use
 * atan(t) = π/4 − atan((1−t)/(1+t)). */
function corner(y: bigint, x: bigint): Interval {
  const a = absBig(x),
    b = absBig(y);
  const exact = specialAtan2(sign(y), sign(x), a === b);
  if (exact !== undefined) return integer(BigInt(exact));
  const [p, q] = a > b ? [b, a] : [a, b];
  const rad =
    2n * p <= q
      ? atanSmall(fraction(p, q))
      : sub(div(PI, integer(4n)), atanSmall(fraction(q - p, q + p)));
  const deg = div(mul(integer(180n), rad), PI);
  const acute = a > b ? deg : sub(integer(90n), deg);
  const result = x > 0n ? acute : sub(integer(180n), acute);
  return y > 0n ? result : neg(result);
}

/** On a rectangle avoiding the origin and branch cut, extrema occur at corners. */
function atan2(y: Interval, x: Interval): Interval | Inexact {
  if (isZero(x) && isZero(y)) throw new RangeError('Undefined direction');
  if (y.lo <= 0n && y.hi >= 0n && x.lo <= 0n && (x.hi >= 0n || y.lo < 0n))
    return inexact('Direction crosses the origin or the angular cut');
  const points = [corner(y.lo, x.lo), corner(y.hi, x.lo), corner(y.lo, x.hi), corner(y.hi, x.hi)];
  return {
    lo: points.reduce((a, b) => (a.lo < b.lo ? a : b)).lo,
    hi: points.reduce((a, b) => (a.hi > b.hi ? a : b)).hi,
  };
}

// The denominator is a power of two. Its common factor with a nonzero
// numerator is the lowest set bit of that numerator, capped at the denominator.
function midpoint(x: Interval) {
  const n = x.lo + x.hi;
  if (n === 0n) return 0;
  const d = 2n * UNIT;
  const bit = n & -n;
  const factor = bit > d ? d : bit;
  return toNumber({ num: n / factor, den: d / factor });
}

export const IntervalField: Field<Interval> = Object.freeze({
  kind: 'interval',
  name: 'IntervalField',
  zero,
  one,
  add,
  sub,
  mul,
  div,
  neg,
  eq: (a, b) => a.lo === a.hi && a.lo === b.lo && a.lo === b.hi,
  isZero,
  abs: (x) => (x.lo >= 0n ? x : x.hi <= 0n ? neg(x) : { lo: 0n, hi: magnitude(x) }),
  sign: (a) => (a.lo > 0n ? 1 : a.hi < 0n ? -1 : isZero(a) ? 0 : 'ambiguous'),
  sqrt,
  sin,
  cos: (x) => sin(add(x, integer(90n))),
  atan2,
  fromRational,
  toNumber: midpoint,
} satisfies Field<Interval>);
