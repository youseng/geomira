import { expect, it } from 'vitest';
import { createRng } from '@geomira/num/rng';
import { Figure } from '../../claims/test/helpers/build';
import { check, recognize } from './recognition-helpers';

function extended(x: number, h: number, polygon = true) {
  const f = new Figure().point('A', -6, 0).point('B', 7, 0).point('C', x, h);
  if (polygon) f.def('abc', 'polygon', 'A', 'B', 'C');
  return f
    .def('l', 'line', 'A', 'B')
    .def('D', 'midpoint', 'B', 'C')
    .def('s', 'parallel', 'C', 'l')
    .def('t', 'perp', 'D', 'l')
    .def('X', 'intersect', 's', 't')
    .def('m', 'perp_bisector', 'A', 'B')
    .def('n', 'perp_bisector', 'X', 'A')
    .def('Q', 'intersect', 'm', 'n');
}

it('recognizes the circumcenter of a triangle completed on a drawn side by a meet', () => {
  const rng = createRng(99331);
  for (let i = 0; i < 24; i++) {
    const f = extended(rng.nextInt(9) - 4, (i % 2 ? 1 : -1) * (4 + rng.nextInt(7)));
    const t = ['A', 'B', 'X'].map((x) => f.id(x));
    const r = recognize(f, { centerLimit: 16 * 21 });
    expect(r.triangles).toContainEqual(t);
    const center = r.matches.find(
      (m) => m.point === f.id('Q') && m.role === 'circumcenter' && m.triangle.join() === t.join(),
    );
    if (!center) throw new Error('missing center');
    expect(center.byDefinition).toBe(false);
    const { current, verdict } = check(f, center);
    expect(current).toEqual({ value: 'true', rung: 'exact over Q' });
    expect(verdict.kind).toBe('holds');
    expect(verdict.tally.true).toBe(12);
  }
});

it('preserves the triangle cap, skips flat completions and requires an explicit side', () => {
  const f = extended(1, 6),
    r = recognize(f, { triangleLimit: 1, centerLimit: 21 });
  expect(r.triangles).toEqual([[f.id('A'), f.id('B'), f.id('C')]]);
  expect(r.caps.some((s) => s.includes('base triangles'))).toBe(true);
  for (const g of [extended(1, 0), extended(1, 6, false)]) {
    const t = ['A', 'B', 'X'].map((x) => g.id(x));
    expect(recognize(g).triangles).not.toContainEqual(t);
  }
});
