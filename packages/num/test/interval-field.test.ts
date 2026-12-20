import { expect, it } from 'vitest';
import { isqrt } from '../src/bigint';
import { isInexact } from '../src/field';
import { IntervalField as F, type Interval, UNIT } from '../src/interval-field';
import { add, div, mul, neg, rational as q, sub, toNumber, type Rational } from '../src/rational';
import { createRng } from '../src/rng';
import { toleranceContext } from '../src/tolerance';

const ctx = toleranceContext(1);

function box(r: Rational): Interval {
  const x = F.fromRational(r);
  if (isInexact(x)) throw new Error(x.reason);
  return x;
}

function enclosed(x: Interval, r: Rational) {
  expect(x.lo * r.den <= r.num * UNIT && r.num * UNIT <= x.hi * r.den).toBe(true);
}

it('encloses rational arithmetic, including negative endpoints and inexact divisions', () => {
  const rng = createRng(447);
  const draw = () => q(BigInt(rng.nextInt(3001) - 1500), BigInt(1 + rng.nextInt(70)));
  for (let i = 0; i < 400; i++) {
    const a = draw(),
      b = draw();
    const x = box(a),
      y = box(b);
    enclosed(x, a);
    enclosed(y, b);
    enclosed(F.add(x, y), add(a, b));
    enclosed(F.neg(x), neg(a));
    enclosed(F.sub(y, x), sub(b, a));
    enclosed(F.mul(x, y), mul(a, b));
    if (b.num !== 0n) enclosed(F.div(x, y), div(a, b));
  }
});

it('encloses square roots, exact squares and unresolved signs without calling a crossing zero', () => {
  for (let i = 0n; i <= 200n; i++) {
    const x = box(q(i, 9n));
    const y = F.sqrt(x);
    if (isInexact(y)) throw new Error(y.reason);
    expect(
      y.lo >= 0n && 9n * y.lo * y.lo <= i * UNIT * UNIT && 9n * y.hi * y.hi >= i * UNIT * UNIT,
    ).toBe(true);
    if (isqrt(i) ** 2n === i) enclosed(y, q(isqrt(i), 3n));
  }
  const t = box(q(1n, 3n)),
    r = F.sub(t, t);
  expect(F.sign(r, 'length', ctx)).toBe('ambiguous');
  expect(F.sign(F.one, 'length', ctx)).toBe(1);
  expect(F.sign(F.neg(F.one), 'length', ctx)).toBe(-1);
  expect(F.sign(F.zero, 'area', ctx)).toBe(0);
  expect(F.eq(F.one, box(q(1n)))).toBe(true);
  expect(F.eq(t, t)).toBe(false);
  expect(F.eq(F.zero, F.one)).toBe(false);
  expect(F.isZero(r, 'length', ctx)).toBe(false);
  expect(F.isZero(F.zero, 'length', ctx)).toBe(true);
  expect(() => F.div(F.one, r)).toThrow(RangeError);
  expect(() => F.sqrt(F.neg(F.one))).toThrow(RangeError);
  expect(isInexact(F.sqrt(r))).toBe(true);
  expect(isInexact(F.fromRational(q(1n << 6000n)))).toBe(true);
  expect(() => F.mul(box(q(1n << 2400n)), box(q(1n << 2400n)))).toThrow(RangeError);
});

it('bounds both trigonometric functions across quadrants and separates near special angles', () => {
  for (let i = -719; i <= 720; i += 7) {
    const x = box(q(BigInt(i), 2n));
    const s = F.sin(x),
      c = F.cos(x);
    if (isInexact(s) || isInexact(c)) throw new Error('angle');
    expect(F.toNumber(s)).toBeCloseTo(Math.sin((i * Math.PI) / 360), 13);
    expect(F.toNumber(c)).toBeCloseTo(Math.cos((i * Math.PI) / 360), 13);
    enclosed(F.add(F.mul(s, s), F.mul(c, c)), q(1n));
    expect(s.hi - s.lo < 100000n && c.hi - c.lo < 100000n).toBe(true);
  }
  const half = F.cos(box(q(60n)));
  expect(half).toEqual(box(q(1n, 2n)));
  for (const sign of [-1n, 1n]) {
    const c = F.cos(box(add(q(60n), q(sign, 10n ** 55n))));
    if (isInexact(c)) throw new Error('cosine');
    expect(sign === 1n ? c.hi < UNIT / 2n : c.lo > UNIT / 2n).toBe(true);
  }
  const wide = { lo: -UNIT * 180n, hi: UNIT * 180n };
  expect(F.sin(wide)).toEqual({ lo: -UNIT, hi: UNIT });
});

it('encloses arctangents in every quadrant and declines indeterminate directions', () => {
  for (const dx of [-7n, -2n, -1n, 0n, 1n, 4n, 7n])
    for (const dy of [-8n, -7n, -1n, 0n, 1n, 3n, 7n]) {
      if (!dx && !dy) continue;
      const x = box(q(dx, 3n)),
        y = box(q(dy, 3n));
      const angle = F.atan2(y, x);
      if (isInexact(angle)) throw new Error(angle.reason);
      expect(F.toNumber(angle)).toBeCloseTo(
        (Math.atan2(Number(dy), Number(dx)) * 180) / Math.PI,
        11,
      );
      const s = F.sin(angle),
        c = F.cos(angle);
      if (isInexact(s) || isInexact(c)) throw new Error('angle');
      enclosed(F.sub(F.mul(s, x), F.mul(c, y)), q(0n));
    }
  expect(() => F.atan2(F.zero, F.zero)).toThrow(RangeError);
  const cross = { lo: -1n, hi: 1n };
  expect(isInexact(F.atan2(cross, cross))).toBe(true);
  expect(isInexact(F.atan2(cross, F.neg(F.one)))).toBe(true);
});

it('converts large finite midpoints without overflowing intermediate doubles', () => {
  expect(F.toNumber(box(q(1n << 900n)))).toBe(2 ** 900);
  expect(() => F.toNumber(box(q(1n << 2400n)))).toThrow(RangeError);
});

it('takes the tight absolute hull even across zero (ADR-0130)', () => {
  const rng = createRng(581);
  if (!F.abs) throw new Error('Interval absolute value is missing');
  for (let i = 0; i < 240; i++) {
    const lo = BigInt(rng.nextInt(161) - 80);
    const hi = lo + BigInt(rng.nextInt(101));
    const out = F.abs({ lo, hi });
    expect(out.lo).toBe(lo >= 0n ? lo : hi <= 0n ? -hi : 0n);
    expect(out.hi).toBe(hi >= -lo ? hi : -lo);
  }
});

it('rounds dyadic midpoints across the double range including ties and subnormals', () => {
  const rng = createRng(21703);
  const half = UNIT >> 1075n;
  // Exact ties round to the even representable neighbor.
  expect(F.toNumber({ lo: half, hi: half })).toBe(0);
  expect(F.toNumber({ lo: -half, hi: -half })).toBe(-0);
  expect(F.toNumber({ lo: 3n * half, hi: 3n * half })).toBe(2 * Number.MIN_VALUE);
  for (let i = 0; i < 120; i++) {
    const n = BigInt(rng.nextInt(2001) - 1000) << BigInt(rng.nextInt(2100));
    const hi = n + BigInt(rng.nextInt(9));
    expect(F.toNumber({ lo: n, hi })).toBe(toNumber(q(n + hi, 2n * UNIT)));
  }
});
