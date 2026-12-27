import { expect, it } from 'vitest';
import { crossings } from '../src/condition/domains';
import { circle, line } from '../src/condition/geometry';

const unit = circle({ x: 0, y: 0 }, 1);
const horizontal = (y: number) => line({ x: -1, y }, { x: 2, y: 0 });
const ctx = { scale: 3 };

it('distinguishes an unresolved double root from no intersections', () => {
  const ambiguous = 'Ambiguous: the crossing is too close to tangency.';
  expect(crossings(horizontal(0.99999995), unit, ctx)).toBe(ambiguous);
  expect(crossings(unit, horizontal(1.00000005), ctx)).toBe(ambiguous);
  expect(crossings(horizontal(1.000001), unit, ctx)).toEqual([]);
});

it('retains a genuine tangency and two clear intersections', () => {
  expect(crossings(horizontal(1), unit, ctx)).toEqual([{ p: { x: 0, y: 1 }, side: 0 }]);
  const cuts = crossings(horizontal(0.999999), unit, ctx);
  expect(typeof cuts === 'string' ? cuts : cuts.length).toBe(2);
});

it('also reports unresolved contact between two circles', () => {
  const other = (x: number) => circle({ x, y: 0 }, 1);
  for (const x of [1.99999995, 2.00000005]) {
    expect(crossings(other(x), unit, ctx)).toBe(
      'Ambiguous: the crossing is too close to tangency.',
    );
  }
  expect(crossings(other(2), unit, ctx)).toHaveLength(1);
  expect(crossings(other(2.1), unit, ctx)).toEqual([]);
});
