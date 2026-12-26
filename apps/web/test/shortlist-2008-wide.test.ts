import { expect, it } from 'vitest';
import { moved } from './contest-branches';

it('ISL 2008 G3 follows the two moving arcs even when both signs across PQ reverse', () => {
  // A fixed orient sign picks the opposite root after reflection.
  for (const sign of [1, -1]) {
    for (const x of [-1.3, 0, 0.24, 1.35]) {
      const { d, goals } = moved(
        'isl-2008-g3',
        ['A', -3, 4 * sign],
        ['B', -3.5, -3 * sign],
        ['E', x, 0],
      );
      expect(d.sameSide('P', 'Q', 'A', 'D')).toBe(true);
      expect(d.sameSide('P', 'Q', 'B', 'C')).toBe(true);
      d.onCircle('u', 'P', 'Q', 'D', 'A');
      d.onCircle('v', 'Q', 'P', 'B', 'C');
      expect(d.angle('P', 'A', 'E')).toBeCloseTo(d.angle('Q', 'D', 'E'), 7);
      expect(d.angle('P', 'B', 'E')).toBeCloseTo(d.angle('Q', 'C', 'E'), 7);
      expect(goals).toEqual(['true']);
    }
  }
});

it('ISL 2008 G3 never mistakes the excluded vertex Q for a solution on a shallow arc', () => {
  for (const height of [0.0004, 0.00001]) {
    const { d, goals } = moved('isl-2008-g3', ['A', -3, height]);
    expect(d.length('D', 'Q')).toBeGreaterThan(0.5);
    expect(d.angle('P', 'A', 'E')).toBeCloseTo(d.angle('Q', 'D', 'E'), 7);
    expect(goals).toEqual(['true']);
  }
});

it('ISL 2008 G3 does not award a result for a collapsed circle or a missing angle', () => {
  for (const [name, x] of [
    ['A', -3],
    ['B', 1],
    ['E', -2],
    ['E', 2],
    ['Q', -2],
  ] as const)
    expect(moved('isl-2008-g3', [name, x, 0]).goals).toEqual(['undefined']);
});
