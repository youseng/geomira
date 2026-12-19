/** ADR-0124. Closed dyadic enclosures for a rejection test. No acceptance tolerance.
 * Endpoints are integer multiples of one unit in the last place. Integer operations
 * round outwards. Abort a calculation rather than trim an oversized component. */
import { absBig, isqrt } from './bigint';
import { inexact, type Inexact } from './field';
import { type Rational } from './rational';

// ADR-0180. Keep a second half of the mantissa beyond the estimated
// nonlinear calculation budget. Convert through fractions because the
// scale itself now exceeds a finite double (ADR-0217).
export const INTERVAL_BITS = 1536n;
const BITS = INTERVAL_BITS;
export const UNIT = 1n << BITS;
const LIMIT = 1n << (4096n + BITS);
export interface Interval {
  readonly lo: bigint;
  readonly hi: bigint;
}
function bounds(lo: bigint, hi: bigint): Interval {
  if (lo < -LIMIT || hi > LIMIT) throw new RangeError('Interval size limit');
  return { lo, hi };
}
export function integer(x: bigint): Interval {
  return bounds(x * UNIT, x * UNIT);
}

/** Floor division by a positive integer, including a negative dividend. */
export function down(n: bigint, d: bigint): bigint {
  return n < 0n ? (n + 1n) / d - 1n : n / d;
}

export function fraction(n: bigint, d: bigint): Interval {
  const top = n * UNIT;
  return bounds(down(top, d), -down(-top, d));
}

export function fromRational(r: Rational): Interval | Inexact {
  return absBig(r.num) * UNIT > LIMIT * r.den
    ? inexact('Interval size limit')
    : fraction(r.num, r.den);
}
export function add(a: Interval, b: Interval) {
  return bounds(a.lo + b.lo, a.hi + b.hi);
}
export function neg(a: Interval) {
  return bounds(-a.hi, -a.lo);
}
export function sub(a: Interval, b: Interval) {
  return bounds(a.lo - b.hi, a.hi - b.lo);
}
export function mul(a: Interval, b: Interval) {
  const products = [a.lo * b.lo, a.lo * b.hi, a.hi * b.lo, a.hi * b.hi];
  const lo = products.reduce((x, y) => (x < y ? x : y));
  const hi = products.reduce((x, y) => (x > y ? x : y));
  return bounds(lo >> BITS, -(-hi >> BITS));
}

/** Division requires a denominator interval separated from zero. */
export function div(a: Interval, b: Interval): Interval {
  if (b.hi < 0n) return div(neg(a), neg(b));
  if (b.lo <= 0n) throw new RangeError('Divisor not separated from zero');
  const lo = down(a.lo * UNIT, a.lo < 0n ? b.lo : b.hi);
  const hi = -down(-a.hi * UNIT, a.hi > 0n ? b.lo : b.hi);
  return bounds(lo, hi);
}

export function sqrt(x: Interval): Interval | Inexact {
  if (x.hi < 0n) throw new RangeError('Square root of a negative interval');
  if (x.lo < 0n) return inexact('Uncertain square root sign');
  const lo = isqrt(x.lo * UNIT);
  const hi = x.lo === x.hi ? lo : isqrt(x.hi * UNIT);
  return bounds(lo, hi * hi === x.hi * UNIT ? hi : hi + 1n);
}

export function magnitude(x: Interval): bigint {
  return -x.lo > x.hi ? -x.lo : x.hi;
}
