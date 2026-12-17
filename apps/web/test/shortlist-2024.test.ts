import { expect } from 'vitest';
import { check } from './shortlist-geometry';

check('ISL 2024 G1', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.onCircle('w', 'A', 'B', 'C', 'D');
  expect(d.length('A', 'C')).toBeLessThan(d.length('B', 'D'));
  expect(d.length('B', 'D')).toBeLessThan(d.length('A', 'D'));
  expect(d.angle('D', 'B', 'A')).toBeLessThan(90);
  d.parallel('D', 'E', 'A', 'B');
  d.parallel('A', 'F', 'C', 'D');
  expect(d.sameSide('A', 'D', 'C', 'E')).toBe(false);
  expect(d.sameSide('A', 'D', 'C', 'F')).toBe(false);
  expect(d.length('D', 'E')).toBeCloseTo(d.length('A', 'C'), 7);
  expect(d.length('A', 'F')).toBeCloseTo(d.length('B', 'D'), 7);
});

check('ISL 2024 G2', (d) => {
  expect(d.length('A', 'B')).toBeLessThan(d.length('A', 'C'));
  expect(d.length('A', 'C')).toBeLessThan(d.length('B', 'C'));
  d.ordered('B', 'X', 'C');
  d.ordered('B', 'Y', 'C');
  d.midpoint('K', 'A', 'B');
  d.midpoint('L', 'A', 'C');
  d.collinear('A', 'I', 'P');
  d.onCircle('w', 'P');
  d.onLine('x', 'X');
  d.onLine('y', 'Y');
  d.touches('ω', 'x');
  d.touches('ω', 'y');
  d.parallelTo('x', 'A', 'C');
  d.parallelTo('y', 'A', 'B');
});

check('ISL 2024 G3', (d) => {
  d.convex(['A', 'B', 'C', 'D', 'E']);
  d.midpoint('M', 'A', 'B');
  d.tangent('w', 'M', 'A');
  d.onCircle('w', 'M');
  d.onCircle('w', 'C', 'M', 'E');
  d.onCircle('u', 'A', 'D', 'M', 'E');
  d.onCircle('v', 'B', 'D', 'M', 'C');
  d.collinear('A', 'D', 'K');
  d.collinear('M', 'E', 'K');
  d.collinear('B', 'D', 'L');
  d.collinear('M', 'C', 'L');
  d.collinear('E', 'C', 'P');
  d.collinear('E', 'C', 'Q');
  expect(d.angle('P', 'D', 'C')).toBeCloseTo(d.angle('A', 'D', 'B'), 7);
  expect(d.angle('E', 'D', 'Q')).toBeCloseTo(d.angle('A', 'D', 'B'), 7);
});

check('ISL 2024 G4', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.parallel('A', 'B', 'C', 'D');
  expect(d.length('A', 'B')).toBeLessThan(d.length('C', 'D'));
  d.collinear('A', 'D', 'P');
  d.collinear('B', 'C', 'P');
  d.collinear('A', 'X', 'Q');
  d.collinear('B', 'Y', 'Q');
  d.onCircle('u', 'X');
  d.onCircle('v', 'Y');
  expect(d.length('P', 'X')).toBeCloseTo(d.length('P', 'C'), 7);
  expect(d.length('P', 'Y')).toBeCloseTo(d.length('P', 'D'), 7);
});

check('ISL 2024 G5', (d) => {
  d.ordered('B', 'K', 'C');
  expect(d.angle('B', 'A', 'K')).toBeLessThan(d.angle('K', 'A', 'C'));
  d.onCircle('Ω', 'W', 'X', 'Y', 'Z');
  d.collinear('W', 'K', 'X');
  d.collinear('Y', 'K', 'Z');
  expect(d.sameSide('B', 'C', 'A', 'W')).toBe(true);
  expect(d.sameSide('B', 'C', 'A', 'Y')).toBe(true);
  expect(d.angle('B', 'K', 'W')).toBeCloseTo(d.angle('W', 'K', 'A'), 7);
  expect(d.angle('C', 'K', 'Y')).toBeCloseTo(d.angle('Y', 'K', 'A'), 7);
});

check('ISL 2024 G6', (d) => {
  d.acute('A', 'B', 'C');
  expect(d.length('A', 'B')).toBeLessThan(d.length('A', 'C'));
  d.onCircle('Γ', 'X', 'Y');
  d.collinear('X', 'Y', 'L');
  d.collinear('B', 'C', 'L');
  d.collinear('T', 'X', 'U');
  d.collinear('T', 'Y', 'V');
  d.collinear('B', 'C', 'U');
  d.collinear('B', 'C', 'V');
  expect(d.sameSide('B', 'C', 'A', 'T')).toBe(true);
  d.tangent('Γ', 'X', 'T');
  d.onCircle('Γ', 'X');
  d.tangent('Γ', 'Y', 'T');
  d.onCircle('Γ', 'Y');
});

check('ISL 2024 G7', (d) => {
  expect(d.length('A', 'B')).toBeLessThan(d.length('A', 'C'));
  expect(d.length('A', 'C')).toBeLessThan(d.length('B', 'C'));
  d.onCircle('w', 'M_A', 'M_B', 'M_C');
  d.collinear('A', 'I', 'M_A');
  d.collinear('B', 'I', 'M_B');
  d.collinear('C', 'I', 'M_C');
  d.collinear('A', 'I', 'D');
  d.collinear('B', 'C', 'D');
  d.collinear('B', 'M_C', 'X');
  d.collinear('C', 'M_B', 'X');
  d.onCircle('u', 'S');
  d.onCircle('v', 'S');
  d.onCircle('z', 'P', 'Q');
  d.collinear('B', 'X', 'P');
  d.collinear('C', 'X', 'Q');
  expect(d.length('O', 'S')).toBeCloseTo(d.length('O', 'I'), 7);
  expect(d.length('O', 'S')).toBeCloseTo(d.length('O', 'D'), 7);
});

check('ISL 2024 G8', (d) => {
  expect(d.length('A', 'B')).toBeLessThan(d.length('A', 'C'));
  expect(d.length('A', 'C')).toBeLessThan(d.length('B', 'C'));
  d.ordered('B', 'D', 'C');
  d.onCircle('w', 'E');
  expect(d.sameSide('B', 'C', 'A', 'E')).toBe(false);
  expect(d.angle('B', 'A', 'D')).toBeCloseTo(d.angle('E', 'A', 'C'), 7);
  d.convex(['A', 'B', 'C'], 'I');
  d.convex(['A', 'B', 'D'], 'I_B');
  d.convex(['A', 'D', 'C'], 'I_C');
  d.convex(['A', 'B', 'E'], 'J_B');
  d.convex(['A', 'E', 'C'], 'J_C');
});
