import { expect, it } from 'vitest';
import { moved } from './contest-branches';

it('ISL 2013 G2 keeps the two secants on the T branch when A passes both old switching heights', () => {
  // Y used to switch first. A second switch by X did not repair the transversal.
  for (const y of [6.5, 5.4, 5, 4, 2, 1, -3, -6.5, 9]) {
    const { d, goals } = moved('isl-2013-g2', ['A', -1.15, y]);
    d.onCircle('u', 'A', 'M', 'T', 'X');
    d.onCircle('v', 'A', 'N', 'T', 'Y');
    expect(d.length('X', 'A')).toBeCloseTo(d.length('X', 'C'), 8);
    expect(d.length('Y', 'A')).toBeCloseTo(d.length('Y', 'B'), 8);
    expect(d.sameSide('A', 'C', 'B', 'X')).toBe(true);
    expect(d.sameSide('A', 'B', 'C', 'Y')).toBe(true);
    d.collinear('M', 'N', 'K');
    d.collinear('X', 'Y', 'K');
    expect(d.length('K', 'A')).toBeCloseTo(d.length('K', 'T'), 8);
    expect(goals).toEqual(['true']);
  }
});

it('ISL 2013 G2 leaves an undefined circumcircle undefined, then recovers on the opposite side', () => {
  expect(moved('isl-2013-g2', ['A', -1.15, 0]).goals).toEqual(['undefined']);
  expect(moved('isl-2013-g2', ['A', -1.15, 0], ['A', -1.15, -5]).goals).toEqual(['true']);
});
