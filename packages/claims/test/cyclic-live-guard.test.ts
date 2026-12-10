import { expect, it } from 'vitest';
import { FloatField } from '@geomira/num/float-field';
import { EPS, BAND } from '@geomira/num/tolerance';
import { ndgStatus, type Ndg } from '../src/ndg';
import type { Vec } from '@geomira/kernel/value';

it('matches the exhaustive banded non-collinearity guard, including late witnesses and near-threshold triples', () => {
  for (const h of [0, EPS / 2, EPS, 2 * EPS, BAND / 2, BAND, 2 * BAND, 1]) {
    const points = [
      { x: 0, y: 0 },
      { x: 1, y: 0 },
      { x: 2, y: 0 },
      { x: 3, y: h },
      { x: -2, y: -h },
    ];
    const items: Ndg<number>[] = [];
    for (const [i, a] of points.entries())
      for (const [j, b] of points.entries())
        if (j > i)
          for (const c of points.slice(j + 1))
            items.push({ kind: 'noncollinear', a, b, c, what: '' });
    expect(
      ndgStatus(FloatField, { kind: 'some_noncollinear', points, what: '' }, { scale: 1 }),
    ).toBe(ndgStatus(FloatField, { kind: 'any', items, what: '' }, { scale: 1 }));
  }
});
it('handles 50, 150 and 300 collinear points and a final off-line point', () => {
  for (const n of [50, 150, 300]) {
    const points: Vec<number>[] = Array.from({ length: n }, (_, i) => ({ x: i, y: 2 * i + 1 }));
    const guard: Ndg<number> = { kind: 'some_noncollinear', points, what: '' };
    expect(ndgStatus(FloatField, guard, { scale: n })).toBe('degenerate');
    points[n - 1] = { x: n - 1, y: 2 * n + 2 };
    expect(ndgStatus(FloatField, guard, { scale: n })).toBe('ok');
  }
});
