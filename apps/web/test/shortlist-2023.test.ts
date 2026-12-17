import { expect } from 'vitest';
import { check } from './shortlist-geometry';

check('ISL 2023 G1', (d) => {
  d.convex(['A', 'B', 'C', 'D', 'E']);
  d.perpendicular('A', 'B', 'B', 'C');
  d.perpendicular('A', 'E', 'E', 'D');
  d.midpoint('M', 'C', 'D');
  d.midpoint('N', 'B', 'E');
  expect(d.length('M', 'A')).toBeCloseTo(d.length('M', 'B'), 7);
  expect(d.length('M', 'A')).toBeCloseTo(d.length('M', 'E'), 7);
  expect(d.length('O', 'A')).toBeCloseTo(d.length('O', 'C'), 7);
  expect(d.length('O', 'A')).toBeCloseTo(d.length('O', 'D'), 7);
});

check('ISL 2023 G2', (d) => {
  expect(d.length('A', 'C')).toBeGreaterThan(d.length('B', 'C'));
  d.ordered('A', 'P', 'C');
  d.ordered('S', 'P', 'Q');
  d.ordered('B', 'P', 'D');
  expect(d.length('C', 'P')).toBeCloseTo(d.length('C', 'B'), 7);
  expect(d.length('P', 'Q')).toBeCloseTo(d.circle('ω').radius, 7);
  d.collinear('A', 'B', 'S');
  d.perpendicular('S', 'P', 'A', 'B');
  d.perpendicular('A', 'E', 'C', 'Q');
  d.perpendicular('B', 'E', 'D', 'Q');
  d.onCircle('ω', 'D');
});

check('ISL 2023 G3', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.onCircle('w', 'A', 'B', 'C', 'D', 'M');
  expect(d.angle('B', 'A', 'D')).toBeLessThan(d.angle('A', 'D', 'C'));
  expect(d.sameSide('C', 'D', 'A', 'M')).toBe(false);
  expect(d.length('M', 'C')).toBeCloseTo(d.length('M', 'D'), 7);
  expect(d.angle('A', 'D', 'B')).toBeCloseTo(d.angle('C', 'P', 'D'), 7);
  expect(d.angle('A', 'D', 'P')).toBeCloseTo(d.angle('P', 'C', 'B'), 7);
  d.convex(['A', 'B', 'C', 'D'], 'P');
});

check('ISL 2023 G5', (d) => {
  d.acute('A', 'B', 'C');
  d.onCircle('ω', 'D', 'E');
  d.perpendicular('B', 'D', 'A', 'C');
  d.perpendicular('C', 'E', 'A', 'B');
  d.collinear('C', 'O', 'X');
  d.collinear('A', 'B', 'X');
  d.collinear('B', 'O', 'Y');
  d.collinear('A', 'C', 'Y');
});

check('ISL 2023 G6', (d) => {
  d.acute('A', 'B', 'C');
  d.collinear('A', 'L', 'O');
  d.collinear('B', 'C', 'D');
  d.onCircle('Γ', 'A', 'P', 'Q', 'D', 'I', 'J');
  d.perpendicular('L', 'D', 'B', 'C');
  d.midpoint('B', 'D', 'M');
  d.midpoint('C', 'D', 'N');
  d.collinear('A', 'B', 'P');
  d.collinear('A', 'C', 'Q');
  d.collinear('M', 'P', 'K');
  d.collinear('N', 'Q', 'K');
  d.collinear('M', 'P', 'I');
  d.collinear('N', 'Q', 'J');
  d.collinear('K', 'A', 'X');
  d.onCircle('v', 'X');
});

check('ISL 2023 G7', (d) => {
  d.acute('A', 'B', 'C');
  d.orthocenter('H', 'A', 'B', 'C');
  d.orthocenter('K', 'X', 'Y', 'Z');
  expect(d.length('O', 'X')).toBeCloseTo(d.length('O', 'Y'), 7);
  expect(d.length('O', 'X')).toBeCloseTo(d.length('O', 'Z'), 7);
  expect(d.length('H', 'B')).toBeCloseTo(d.length('H', 'B_1'), 7);
  expect(d.length('H', 'C')).toBeCloseTo(d.length('H', 'C_1'), 7);
  expect(d.length('H', 'C')).toBeCloseTo(d.length('H', 'C_2'), 7);
  expect(d.length('H', 'A')).toBeCloseTo(d.length('H', 'A_2'), 7);
  expect(d.length('H', 'A')).toBeCloseTo(d.length('H', 'A_3'), 7);
  expect(d.length('H', 'B')).toBeCloseTo(d.length('H', 'B_3'), 7);
  d.collinear('B_1', 'C_1', 'Y');
  d.collinear('C_2', 'A_2', 'Z');
  d.collinear('A_3', 'B_3', 'X');
  d.onLine('l_a', 'Y');
  d.onLine('l_a', 'Z');
  d.onLine('l_b', 'Z');
  d.onLine('l_b', 'X');
  d.onLine('l_c', 'X');
  d.onLine('l_c', 'Y');
});
