import { expect } from 'vitest';
import { check } from './regional-geometry';

check('usamo-2021-p1', (d) => {
  d.acute('A', 'B', 'C');
  for (const [a, b, c, x, y, l] of [
    ['A', 'B', 'C', 'C_1', 'B_2', 'l'],
    ['B', 'C', 'A', 'A_1', 'C_2', 'm'],
    ['C', 'A', 'B', 'B_1', 'A_2', 'n'],
  ] as const) {
    d.convex([b, c, x, y]);
    expect(d.sameSide(b, c, a, x)).toBe(false);
    d.perpendicular(b, c, c, x);
    d.parallel(b, c, x, y);
    d.parallel(c, x, y, b);
    d.onLine(l, 'T');
  }
  expect(
    d.angle('B', 'C_1', 'C') + d.angle('C', 'A_1', 'A') + d.angle('A', 'B_1', 'B'),
  ).toBeCloseTo(180, 7);
  d.collinear('B_1', 'C_2', 'T');
  d.collinear('C_1', 'A_2', 'T');
  d.collinear('A_1', 'B_2', 'T');
});

check('usamo-2021-p6', (d) => {
  d.convex(['A', 'B', 'C', 'D', 'E', 'F']);
  d.parallel('A', 'B', 'D', 'E');
  d.parallel('B', 'C', 'E', 'F');
  d.parallel('C', 'D', 'F', 'A');
  const q = d.length('A', 'B') * d.length('D', 'E');
  expect(d.length('B', 'C') * d.length('E', 'F')).toBeCloseTo(q, 7);
  expect(d.length('C', 'D') * d.length('F', 'A')).toBeCloseTo(q, 7);
  d.midpoint('X', 'A', 'D');
  d.midpoint('Y', 'B', 'E');
  d.midpoint('Z', 'C', 'F');
  d.equidistant('P', 'A', 'C', 'E');
  d.equidistant('Q', 'B', 'D', 'F');
  d.orthocenter('H', 'X', 'Y', 'Z');
  d.collinear('P', 'Q', 'H');
});

check('usamo-2023-p1', (d) => {
  d.acute('A', 'B', 'C');
  d.midpoint('M', 'B', 'C');
  d.collinear('A', 'M', 'P');
  d.perpendicular('C', 'P', 'A', 'M');
  d.onCircle('w', 'A', 'B', 'P', 'Q');
  d.collinear('B', 'C', 'Q');
  d.midpoint('N', 'A', 'Q');
  d.equal('N', 'B', 'N', 'C');
});

check('usamo-2023-p6', (d) => {
  d.incenter('I', 'A', 'B', 'C');
  for (const [i, a, b, c] of [
    ['I_a', 'A', 'B', 'C'],
    ['I_b', 'B', 'C', 'A'],
    ['I_c', 'C', 'A', 'B'],
  ] as const) {
    expect(d.sameSide(b, c, a, i)).toBe(false);
    expect(d.sameSide(a, b, c, i)).toBe(true);
    expect(d.sameSide(a, c, b, i)).toBe(true);
    const r = d.segmentDistance(i, b, c);
    expect(d.segmentDistance(i, a, b)).toBeCloseTo(r, 8);
    expect(d.segmentDistance(i, a, c)).toBeCloseTo(r, 8);
  }
  d.onCircle('w', 'A', 'B', 'C', 'D');
  d.onCircle('u', 'D', 'I', 'I_a', 'F');
  d.onCircle('v', 'D', 'I_b', 'I_c', 'F');
  for (const [x, y] of [
    ['I', 'I_a'],
    ['I_b', 'I_c'],
    ['B', 'C'],
  ] as const) {
    expect(d.segmentDistance('D', x, y)).toBeGreaterThan(1e-7);
  }
  d.collinear('D', 'F', 'E');
  d.collinear('E', 'B', 'C');
  d.equalAngles('B', 'A', 'D', 'E', 'A', 'C');
});

check('usamo-2024-p5', (d) => {
  d.acute('A', 'B', 'C');
  d.convex(['A', 'B', 'C'], 'D');
  d.equalAngles('D', 'A', 'C', 'A', 'C', 'B');
  expect(d.angle('B', 'D', 'C')).toBeCloseTo(90 + d.angle('B', 'A', 'C'), 7);
  d.ordered('B', 'D', 'E');
  d.equal('A', 'E', 'E', 'C');
  d.midpoint('M', 'B', 'C');
  d.onCircle('u', 'B', 'E', 'M');
  d.tangent('u', 'A', 'B');
});

check('usamo-2025-p4', (d) => {
  d.acute('A', 'B', 'C');
  d.orthocenter('H', 'A', 'B', 'C');
  d.ordered('A', 'F', 'B');
  d.perpendicular('C', 'F', 'A', 'B');
  d.reflection('P', 'H', 'B', 'C');
  d.onCircle('w', 'A', 'F', 'P', 'X', 'Y');
  d.collinear('X', 'B', 'C');
  d.collinear('Y', 'B', 'C');
  d.midpoint('C', 'X', 'Y');
});

check('usamo-2026-p3', (d) => {
  for (const [x, y, z] of [
    ['A', 'B', 'C'],
    ['B', 'C', 'A'],
    ['C', 'A', 'B'],
  ] as const) {
    expect(Math.abs(d.length(x, y) - d.length(y, z))).toBeGreaterThan(1e-7);
  }
  d.acute('A', 'B', 'C');
  for (const [a, b, c] of [
    ['A', 'B', 'C'],
    ['B', 'C', 'A'],
    ['C', 'A', 'B'],
  ] as const) {
    expect(Math.abs(d.angle(a, b, c) - 60)).toBeGreaterThan(1e-7);
  }
  d.onCircle('ω', 'A', 'B', 'C', 'L', 'M', 'U', 'V', 'N');
  d.equal('B', 'L', 'L', 'M');
  d.equal('L', 'M', 'M', 'B');
  d.equal('C', 'U', 'U', 'V');
  d.equal('U', 'V', 'V', 'C');
  d.collinear('A', 'C', 'Y');
  d.collinear('L', 'M', 'Y');
  d.collinear('A', 'B', 'Z');
  d.collinear('U', 'V', 'Z');
  d.equal('N', 'B', 'N', 'C');
  expect(d.sameSide('B', 'C', 'A', 'N')).toBe(false);
  d.collinear('L', 'M', 'J');
  d.collinear('L', 'M', 'K');
  d.collinear('U', 'V', 'J');
  d.collinear('U', 'V', 'T');
  d.collinear('K', 'T', 'N');
  d.tangent('ω', 'K', 'T');
  d.tangentSides(d.circle('w'), ['J', 'K', 'T']);
  d.convex(['J', 'K', 'T'], 'I');
  d.incenter('I', 'J', 'K', 'T');
  d.onCircle('u', 'A', 'Y', 'Z');
  d.contacts('u', 'w', true);
});

check('usamo-2026-p5', (d) => {
  d.ordered('B', 'D', 'C');
  d.ordered('C', 'E', 'A');
  d.ordered('A', 'F', 'B');
  d.equalAngles('A', 'F', 'E', 'B', 'D', 'F');
  d.equalAngles('B', 'D', 'F', 'C', 'E', 'D');
  d.equidistant('O_A', 'A', 'F', 'E');
  d.equidistant('O_B', 'B', 'D', 'F');
  d.equidistant('O_C', 'C', 'E', 'D');
  d.equidistant('M', 'A', 'B', 'C');
  d.equidistant('N', 'D', 'E', 'F');
  d.equidistant('O', 'O_A', 'O_B', 'O_C');
  d.equal('O', 'M', 'O', 'N');
});
