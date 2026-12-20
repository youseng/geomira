import { expect, it } from 'vitest';
import { isInexact } from '@geomira/num/field';
import { FloatField } from '@geomira/num/float-field';
import { IntervalField as F, UNIT, type Interval } from '@geomira/num/interval-field';
import { fromInteger } from '@geomira/num/rational';
import { createRng } from '@geomira/num/rng';
import { numOf, pointOf, type Value } from '../src/value';
import { REGISTRY, must } from './helpers/doc';

const spec = must(REGISTRY.get('kimberling'));
const ctx = { scale: 40 };

function box(n: number) {
  const t = F.fromRational(fromInteger(n));
  if (isInexact(t)) throw new Error(t.reason);
  return t;
}
function at(coords: readonly (readonly [number, number])[], i: number): Value<Interval> {
  return spec.compute(
    F,
    [...coords.map(([x, y]) => pointOf(box(x), box(y))), numOf(box(i), fromInteger(i))],
    ctx,
  );
}

it('encloses every finite numbered center on a scalene triangle and its mirror', () => {
  for (const sign of [-1, 1]) {
    const t = [
      [1, sign * 3],
      [-4, 0],
      [9, sign],
    ] as const;
    for (let i = 1; i <= 200; i++) {
      const x = at(t, i);
      const y = spec.compute(FloatField, [...t.map(([a, b]) => pointOf(a, b)), numOf(i)], ctx);
      if (y.kind === 'ideal_point') {
        expect(i).toBe(30);
        continue;
      }
      expect(x.kind, 'X(' + String(i) + ')').toBe('point');
      if (x.kind !== 'point' || y.kind !== 'point') throw new Error('finite center expected');
      expect(F.toNumber(x.x)).toBeCloseTo(y.x, 7);
      expect(F.toNumber(x.y)).toBeCloseTo(y.y, 7);
      expect(x.x.hi - x.x.lo < 1n << 128n).toBe(true);
      expect(x.y.hi - x.y.lo < 1n << 128n).toBe(true);
    }
  }
});

it('keeps cyclic and mirror images together across random triangles', () => {
  const rng = createRng(4417);
  let checked = 0;
  for (let i = 0; i < 300; i++) {
    const a = [rng.nextInt(12), rng.nextInt(12) + 3] as const;
    const b = [-rng.nextInt(9) - 1, 0] as const;
    const c = [1 + rng.nextInt(12), 0] as const;
    const j = rng.nextInt(194) + 7;
    const u = at([a, b, c], j),
      v = at([c, a, b], j),
      w = at([[a[0], -a[1]], b, c], j);
    if (u.kind !== 'point' || v.kind !== 'point' || w.kind !== 'point') continue;
    const overlap = (x: Interval, y: Interval) => x.lo <= y.hi && y.lo <= x.hi;
    expect(overlap(u.x, v.x) && overlap(u.y, v.y)).toBe(true);
    expect(overlap(u.x, w.x) && overlap(u.y, F.neg(w.y))).toBe(true);
    checked++;
  }
  expect(checked).toBeGreaterThan(260);
});

it('separates single poles, singular centers, ideal points and collinear inputs', () => {
  const right = [
    [0, 0],
    [4, 0],
    [0, 3],
  ] as const;
  expect(at(right, 92).kind).toBe('point');
  expect(at(right, 30).kind).toBe('inexact');
  expect(at(right, 19).kind).toBe('point');
  expect(
    at(
      [
        [0, 0],
        [1, 0],
        [2, 0],
      ],
      110,
    ).kind,
  ).toBe('undefined');
  const isosceles = [
    [0, 0],
    [1, 0],
    [0, 1],
  ] as const;
  expect(at(isosceles, 134).kind).toBe('inexact');
  expect(at(isosceles, 110).kind).toBe('point');
});

it('encloses the rational Gergonne point on every scaled 3-4-5 triangle', () => {
  // The three reciprocal tangent lengths have ratio 6:2:3.
  for (let k = 1; k <= 100; k++) {
    const g = at(
      [
        [0, 0],
        [4 * k, 0],
        [0, 3 * k],
      ],
      7,
    );
    if (g.kind !== 'point') throw new Error('X(7)');
    const inside = (x: Interval, n: number) =>
      x.lo * 11n <= BigInt(n * k) * UNIT && x.hi * 11n >= BigInt(n * k) * UNIT;
    expect(inside(g.x, 8) && inside(g.y, 9)).toBe(true);
  }
});
