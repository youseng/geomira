import { expect, it } from 'vitest';
import { checkAssumption } from '../src/hypotheses';

function check(points: readonly (readonly [number, number])[], expected: 'holds' | 'fails') {
  const p = points.map(([x, y]) => ({ kind: 'point' as const, x, y }));
  for (const order of [p, [...p].reverse()]) {
    for (let i = 0; i < order.length; i++) {
      const rotated = [...order.slice(i), ...order.slice(0, i)];
      expect(checkAssumption('convex', rotated, 'length', { scale: 5 })).toBe(expected);
    }
  }
}

it('rejects a crossing pentagon even when all turns and all fan signs agree', () => {
  check(
    [
      [0, 0],
      [2, 0],
      [-1, 2],
      [-1, -2],
      [1, 1],
    ],
    'fails',
  );
});

it('keeps a strictly convex pentagon in either order from every vertex', () => {
  check(
    [
      [0, 0],
      [2, 0],
      [3, 1],
      [1, 3],
      [-1, 2],
    ],
    'holds',
  );
});
