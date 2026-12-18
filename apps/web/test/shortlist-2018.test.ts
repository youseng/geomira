import { expect } from 'vitest';
import { check } from './shortlist-geometry';

check('ISL 2018 G1', (d) => {
  d.acute('A', 'B', 'C');
  d.ordered('A', 'D', 'B');
  d.ordered('A', 'E', 'C');
  expect(d.length('A', 'D')).toBeCloseTo(d.length('A', 'E'), 7);
  expect(d.length('F', 'B')).toBeCloseTo(d.length('F', 'D'), 7);
  expect(d.length('G', 'C')).toBeCloseTo(d.length('G', 'E'), 7);
  d.onCircle('Γ', 'F', 'G');
  expect(d.sameSide('A', 'B', 'F', 'C')).toBe(false);
  expect(d.sameSide('A', 'C', 'G', 'B')).toBe(false);
});

check('ISL 2018 G2', (d) => {
  expect(d.length('A', 'B')).toBeCloseTo(d.length('A', 'C'), 7);
  expect(d.angle('P', 'X', 'M')).toBeCloseTo(d.angle('P', 'Y', 'M'), 7);
  d.midpoint('M', 'B', 'C');
  expect(d.length('P', 'B')).toBeLessThan(d.length('P', 'C'));
  d.parallel('P', 'A', 'B', 'C');
  d.ordered('P', 'B', 'X');
  d.ordered('P', 'C', 'Y');
});

check('ISL 2018 G3', (d) => {
  expect(d.circle('ω').radius).toBeCloseTo(1, 7);
  d.convex(['A', 'B', 'C', 'D', 'E', 'F']);
  d.onCircle('ω', 'A', 'B', 'C', 'D', 'E', 'F');
});

check('ISL 2018 G4', (d) => {
  d.convex(['A', 'B', 'C'], 'T');
  d.onCircle('Ω', 'A_1', 'A_2', 'B_1', 'B_2', 'C_1', 'C_2');
  d.collinear('A_1', 'T', 'A_2');
  d.collinear('B_1', 'T', 'B_2');
  d.collinear('C_1', 'T', 'C_2');
  expect(d.length('B', 'T')).toBeCloseTo(d.length('B', 'A_1'), 7);
  expect(d.length('C', 'T')).toBeCloseTo(d.length('C', 'A_1'), 7);
  expect(d.length('C', 'T')).toBeCloseTo(d.length('C', 'B_1'), 7);
  expect(d.length('A', 'T')).toBeCloseTo(d.length('A', 'B_1'), 7);
  expect(d.length('A', 'T')).toBeCloseTo(d.length('A', 'C_1'), 7);
  expect(d.length('B', 'T')).toBeCloseTo(d.length('B', 'C_1'), 7);
});

check('ISL 2018 G5', (d) => {
  d.collinear('A', 'I', 'D');
  d.collinear('B', 'I', 'E');
  d.collinear('C', 'I', 'F');
  d.collinear('D', 'E', 'F');
  expect(d.length('X', 'B')).toBeCloseTo(d.length('X', 'E'), 7);
  expect(d.length('X', 'C')).toBeCloseTo(d.length('X', 'F'), 7);
  expect(d.length('Y', 'C')).toBeCloseTo(d.length('Y', 'F'), 7);
  expect(d.length('Y', 'A')).toBeCloseTo(d.length('Y', 'D'), 7);
  expect(d.length('Z', 'A')).toBeCloseTo(d.length('Z', 'D'), 7);
  expect(d.length('Z', 'B')).toBeCloseTo(d.length('Z', 'E'), 7);
  d.onCircle('u', 'X', 'Y', 'Z');
});

check('ISL 2018 G7', (d) => {
  d.acute('A', 'B', 'C');
  d.onCircle('Ω', 'P');
  expect(d.length('O_A', 'A')).toBeCloseTo(d.length('O_A', 'O'), 7);
  expect(d.length('O_A', 'A')).toBeCloseTo(d.length('O_A', 'P'), 7);
  expect(d.length('O_B', 'B')).toBeCloseTo(d.length('O_B', 'O'), 7);
  expect(d.length('O_B', 'B')).toBeCloseTo(d.length('O_B', 'P'), 7);
  expect(d.length('O_C', 'C')).toBeCloseTo(d.length('O_C', 'O'), 7);
  expect(d.length('O_C', 'C')).toBeCloseTo(d.length('O_C', 'P'), 7);
  d.perpendicular('Y', 'Z', 'B', 'C');
  d.perpendicular('Z', 'X', 'C', 'A');
  d.perpendicular('X', 'Y', 'A', 'B');
  d.onCircle('u', 'X', 'Y', 'Z');
});
