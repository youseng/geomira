import { expect } from 'vitest';
import { check } from './regional-geometry';

check('mytst-2023-p3', (d) => {
  d.acute('A', 'B', 'C');
  expect(Math.abs(d.length('A', 'B') - d.length('A', 'C'))).toBeGreaterThan(0.1);
  d.midpoint('D', 'B', 'C');
  d.midpoint('E', 'A', 'C');
  d.midpoint('F', 'A', 'B');
  d.onCircle('ω', 'A', 'B', 'C', 'M', 'N');
  d.equal('B', 'M', 'C', 'M');
  d.equal('B', 'N', 'C', 'N');
  expect(d.sameSide('B', 'C', 'A', 'M')).toBe(false);
  expect(d.sameSide('B', 'C', 'A', 'N')).toBe(true);
  d.incenter('W', 'D', 'E', 'F');
  for (const [i, a, b, c] of [
    ['X', 'D', 'E', 'F'],
    ['Y', 'E', 'F', 'D'],
    ['Z', 'F', 'D', 'E'],
  ] as const) {
    expect(d.sameSide(b, c, a, i)).toBe(false);
    expect(d.sameSide(a, b, c, i)).toBe(true);
    expect(d.sameSide(a, c, b, i)).toBe(true);
    const r = d.segmentDistance(i, b, c);
    expect(d.segmentDistance(i, a, b)).toBeCloseTo(r, 7);
    expect(d.segmentDistance(i, a, c)).toBeCloseTo(r, 7);
  }
  d.onCircle('μ', 'W', 'N', 'X');
  d.onCircle('ν', 'Y', 'M', 'Z');
  d.onCircle('ω', 'T');
  d.onCircle('μ', 'T');
  d.onCircle('ν', 'T');
});

check('mytst-2023-p5', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.cyclicOrder('ω', 'A', 'B', 'C', 'D');
  d.equidistant('O', 'A', 'B', 'C', 'D');
  d.collinear('A', 'B', 'E');
  d.collinear('C', 'D', 'E');
  d.collinear('A', 'D', 'F');
  d.collinear('B', 'C', 'F');
  d.ordered('A', 'G', 'C');
  d.ordered('B', 'G', 'D');
  d.convex(['A_1', 'B_1', 'C_1', 'D_1']);
  d.onCircle('υ', 'A_1', 'B_1', 'C_1', 'D_1', 'O');
  const k = d.length('G', 'A_1') / d.length('G', 'A');
  for (const x of ['A', 'B', 'C', 'D']) {
    const p = x + '_1';
    d.ordered('G', p, x);
    expect(d.length('G', p) / d.length('G', x)).toBeCloseTo(k, 8);
  }
  d.collinear('A_1', 'B_1', 'K');
  d.collinear('C_1', 'D_1', 'K');
  d.collinear('A_1', 'D_1', 'L');
  d.collinear('B_1', 'C_1', 'L');
  d.midpoint('M', 'K', 'E');
  d.midpoint('N', 'L', 'F');
  const g = d.line('g'),
    o = d.point('O');
  for (const x of ['A_1', 'B_1', 'C_1', 'D_1']) {
    const v = d.vector('O', x),
      s = (d.length('O', 'A') / d.length('O', x)) ** 2;
    expect((o.x + v.x * s - g.p.x) * g.d.y - (o.y + v.y * s - g.p.y) * g.d.x).toBeCloseTo(0, 7);
  }
  d.onLine('g', 'M');
  d.onLine('g', 'N');
});
