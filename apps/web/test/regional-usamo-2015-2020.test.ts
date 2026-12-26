import { expect } from 'vitest';
import { check } from './regional-geometry';

check('usamo-2015-p2', (d) => {
  d.cyclicOrder('ω', 'A', 'P', 'B', 'Q');
  d.perpendicular('A', 'P', 'P', 'B');
  d.perpendicular('B', 'Q', 'Q', 'A');
  d.equal('A', 'P', 'A', 'Q');
  d.smaller('A', 'P', 'B', 'P');
  d.ordered('P', 'X', 'Q');
  d.ordered('A', 'X', 'S');
  d.onCircle('ω', 'S', 'T');
  expect(d.sameSide('A', 'B', 'P', 'T')).toBe(false);
  d.perpendicular('X', 'T', 'A', 'X');
  d.midpoint('M', 'S', 'T');
});

check('usamo-2016-p3', (d) => {
  d.acute('A', 'B', 'C');
  d.equidistant('O', 'A', 'B', 'C');
  for (const [i, a, b, c] of [
    ['I_B', 'B', 'C', 'A'],
    ['I_C', 'C', 'A', 'B'],
  ] as const) {
    expect(d.sameSide(b, c, a, i)).toBe(false);
    expect(d.sameSide(a, b, c, i)).toBe(true);
    expect(d.sameSide(a, c, b, i)).toBe(true);
    const r = d.segmentDistance(i, b, c);
    expect(d.segmentDistance(i, a, b)).toBeCloseTo(r, 8);
    expect(d.segmentDistance(i, a, c)).toBeCloseTo(r, 8);
  }
  d.ordered('A', 'E', 'C');
  d.ordered('A', 'Y', 'C');
  d.equalAngles('A', 'B', 'Y', 'C', 'B', 'Y');
  d.perpendicular('B', 'E', 'A', 'C');
  d.ordered('A', 'F', 'B');
  d.ordered('A', 'Z', 'B');
  d.equalAngles('A', 'C', 'Z', 'B', 'C', 'Z');
  d.perpendicular('C', 'F', 'A', 'B');
  d.collinear('I_B', 'F', 'P');
  d.collinear('I_C', 'E', 'P');
  d.perpendicular('P', 'O', 'Y', 'Z');
});

check('usamo-2016-p5', (d) => {
  d.convex(['A', 'M', 'N', 'P', 'Q']);
  d.ordered('A', 'M', 'B');
  d.ordered('A', 'Q', 'C');
  d.ordered('B', 'N', 'P', 'C');
  d.equal('A', 'M', 'M', 'N');
  d.equal('M', 'N', 'N', 'P');
  d.equal('N', 'P', 'P', 'Q');
  d.equal('P', 'Q', 'Q', 'A');
  d.collinear('M', 'N', 'S');
  d.collinear('P', 'Q', 'S');
  d.onLine('l', 'S');
  d.onLine('l', 'R');
  d.ordered('M', 'R', 'Q');
  d.equalAngles('M', 'S', 'R', 'R', 'S', 'Q');
  d.equidistant('O', 'A', 'B', 'C');
  d.incenter('I', 'A', 'B', 'C');
  d.parallel('O', 'I', 'S', 'R');
});

check('usamo-2017-p3', (d) => {
  for (const [x, y, z] of [
    ['A', 'B', 'C'],
    ['B', 'C', 'A'],
    ['C', 'A', 'B'],
  ] as const) {
    expect(Math.abs(d.length(x, y) - d.length(y, z))).toBeGreaterThan(1e-7);
  }
  d.incenter('I', 'A', 'B', 'C');
  d.onCircle('Ω', 'A', 'B', 'C', 'M', 'K');
  d.ordered('A', 'I', 'D', 'M');
  d.ordered('B', 'D', 'C');
  d.onCircle('w', 'D', 'M', 'K');
  d.perpendicular('D', 'K', 'M', 'K');
  d.collinear('M', 'K', 'S');
  d.collinear('B', 'C', 'S');
  d.midpoint('N', 'I', 'S');
  d.onCircle('u', 'K', 'I', 'D', 'L_1', 'L_2');
  d.onCircle('v', 'M', 'A', 'N', 'L_1', 'L_2');
  const { center, radius } = d.circle('Ω');
  const i = d.point('I');
  const errors = ['L_1', 'L_2'].map((name) => {
    const p = d.point(name);
    return Math.abs(Math.hypot((p.x + i.x) / 2 - center.x, (p.y + i.y) / 2 - center.y) - radius);
  });
  expect(Math.min(...errors)).toBeCloseTo(0, 8);
});

check('usamo-2018-p5', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.cyclicOrder('w', 'A', 'B', 'C', 'D');
  d.ordered('A', 'E', 'C');
  d.ordered('B', 'E', 'D');
  d.collinear('A', 'B', 'F');
  d.collinear('D', 'A', 'G');
  d.onCircle('u', 'A', 'B', 'E', 'P');
  d.onCircle('v', 'A', 'D', 'E', 'Q');
  d.ordered('C', 'B', 'P', 'G');
  d.ordered('C', 'Q', 'D', 'F');
  d.collinear('F', 'P', 'M');
  d.collinear('G', 'Q', 'M');
  d.perpendicular('M', 'A', 'A', 'C');
});

check('usamo-2019-p2', (d) => {
  d.cyclicOrder('w', 'A', 'B', 'C', 'D');
  expect(d.length('A', 'D') ** 2 + d.length('B', 'C') ** 2).toBeCloseTo(d.length('A', 'B') ** 2, 8);
  d.ordered('A', 'E', 'C');
  d.ordered('B', 'E', 'D');
  d.ordered('A', 'P', 'B');
  d.equalAngles('A', 'P', 'D', 'B', 'P', 'C');
  d.midpoint('M', 'C', 'D');
  d.collinear('P', 'E', 'M');
});

check('usamo-2020-p1', (d) => {
  d.acute('A', 'B', 'C');
  d.onCircle('ω', 'A', 'B', 'C', 'X');
  d.equidistant('O', 'A', 'B', 'C', 'X');
  expect(d.sameSide('A', 'B', 'C', 'X')).toBe(false);
  d.ordered('C', 'D', 'X');
  d.ordered('A', 'D', 'B');
  d.equidistant('O_1', 'A', 'D', 'X');
  d.equidistant('O_2', 'B', 'D', 'X');
  d.onCircle('u', 'A', 'D', 'X');
  d.onCircle('v', 'B', 'D', 'X');
});
