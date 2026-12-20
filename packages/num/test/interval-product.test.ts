/** ADR-0235. Independent four-corner oracle, including the last fractional bit. */
import { expect, it } from 'vitest';
import { mul, UNIT, type Interval } from '../src/interval';
import { createRng } from '../src/rng';

function floor(n: bigint) {
  const q = n / UNIT;
  return n < 0n && n % UNIT !== 0n ? q - 1n : q;
}

function oracle(a: Interval, b: Interval) {
  const all = [a.lo * b.lo, a.lo * b.hi, a.hi * b.lo, a.hi * b.hi];
  const lo = all.reduce((x, y) => (x < y ? x : y));
  const hi = all.reduce((x, y) => (x > y ? x : y));
  return { lo: floor(lo), hi: -floor(-hi) };
}

it('agrees with all four endpoints for all pairs of signed intervals', () => {
  const ends = [-UNIT - 1n, -UNIT, -UNIT / 2n, -1n, 0n, 1n, UNIT / 3n, UNIT, UNIT + 1n];
  const boxes = ends.flatMap((lo, i) => ends.slice(i).map((hi) => ({ lo, hi })));
  for (const a of boxes) for (const b of boxes) expect(mul(a, b)).toEqual(oracle(a, b));
});

it('keeps both outward bounds for wide products and opposing endpoint magnitudes', () => {
  const rng = createRng(235);
  const draw = () =>
    BigInt(rng.nextInt(4001) - 2000) * (1n << BigInt(rng.nextInt(3000))) +
    BigInt(rng.nextInt(7) - 3);
  const box = () => {
    const x = draw(),
      y = draw();
    return x < y ? { lo: x, hi: y } : { lo: y, hi: x };
  };
  for (let i = 0; i < 512; ++i) {
    const a = box(),
      b = box();
    expect(mul(a, b)).toEqual(oracle(a, b));
  }
});

it('rejects overflow at either endpoint even when the interval includes zero', () => {
  const limit = UNIT << 4096n;
  const x = { lo: 0n, hi: limit };
  const y = { lo: -limit, hi: 0n };
  for (const a of [x, y]) {
    expect(mul(a, { lo: UNIT, hi: UNIT })).toEqual(a);
    expect(() => mul(a, { lo: UNIT, hi: UNIT + 1n })).toThrow(RangeError);
    expect(() => mul({ lo: -UNIT - 1n, hi: 0n }, a)).toThrow(RangeError);
  }
});
