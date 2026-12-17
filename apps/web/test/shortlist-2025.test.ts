import { expect } from 'vitest';
import { check } from './shortlist-geometry';

check('ISL 2025 G1', (d) => {
  expect(d.angle('B', 'A', 'C')).toBeGreaterThan(90);
  d.ordered('A', 'D', 'B');
  d.ordered('A', 'E', 'C');
  d.ordered('B', 'X', 'Y', 'C');
  d.cyclic('B', 'D', 'E', 'C');
  d.onCircle('Ω', 'B', 'D', 'X');
  d.onCircle('Γ', 'C', 'E', 'Y');
  d.onCircle('w', 'X', 'Y');
  d.tangent('Ω', 'D', 'P');
  d.onCircle('Ω', 'D');
  d.tangent('Ω', 'B', 'Q');
  d.onCircle('Ω', 'B');
  d.tangent('Γ', 'E', 'P');
  d.onCircle('Γ', 'E');
  d.tangent('Γ', 'C', 'Q');
  d.onCircle('Γ', 'C');
});

check('ISL 2025 G2', (d) => {
  d.acute('A', 'B', 'C');
  d.collinear('B', 'A', 'E');
  d.collinear('C', 'A', 'F');
  d.perpendicular('E', 'I_B', 'I_B', 'B');
  d.perpendicular('C', 'I_C', 'I_C', 'F');
  d.ordered('I_B', 'X', 'B');
  d.ordered('I_C', 'Y', 'C');
  expect(d.length('I_B', 'E')).toBeCloseTo(d.length('I_B', 'X'), 7);
  expect(d.length('I_C', 'F')).toBeCloseTo(d.length('I_C', 'Y'), 7);
});

check('ISL 2025 G3', (d) => {
  d.acute('A', 'B', 'C');
  expect(d.length('A', 'B')).toBeLessThan(d.length('A', 'C'));
  d.perpendicular('B', 'D', 'A', 'C');
  d.onCircle('Γ', 'D', 'Q', 'S');
  expect(d.length('A', 'B')).toBeCloseTo(d.length('A', 'Q'), 7);
  d.collinear('B', 'Q', 'R');
  d.collinear('A', 'C', 'R');
  d.collinear('D', 'R', 'S');
  d.collinear('T', 'Q', 'X');
  d.collinear('R', 'S', 'X');
  d.onCircle('w', 'T');
  d.ordered('B', 'T', 'C');
});

check('ISL 2025 G5', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  expect(d.angle('A', 'D', 'C')).toBeGreaterThan(90);
  d.ordered('A', 'X', 'C');
  d.ordered('A', 'Y', 'C');
  d.perpendicular('A', 'D', 'D', 'X');
  d.perpendicular('Y', 'D', 'D', 'C');
  expect(d.angle('C', 'A', 'D')).toBeCloseTo(d.angle('C', 'B', 'X'), 7);
  expect(d.angle('D', 'C', 'A')).toBeCloseTo(d.angle('Y', 'B', 'A'), 7);
  expect(d.length('O', 'B')).toBeCloseTo(d.length('O', 'X'), 7);
  expect(d.length('O', 'B')).toBeCloseTo(d.length('O', 'Y'), 7);
  expect(d.length('R', 'A')).toBeCloseTo(d.length('R', 'C'), 7);
  d.parallel('O', 'R', 'A', 'C');
});

check('ISL 2025 G6', (d) => {
  expect(d.angle('A', 'B', 'C')).toBeGreaterThan(d.angle('B', 'A', 'C'));
  expect(d.angle('B', 'A', 'C')).toBeGreaterThan(d.angle('A', 'C', 'B'));
  d.tangent('Ω', 'B', 'P');
  d.onCircle('Ω', 'B');
  d.tangent('Ω', 'C', 'P');
  d.onCircle('Ω', 'C');
  d.collinear('B', 'P', 'E');
  d.collinear('A', 'C', 'E');
  d.collinear('C', 'P', 'F');
  d.collinear('A', 'B', 'F');
  expect(d.length('E', 'A')).toBeCloseTo(d.length('E', 'D'), 7);
  expect(d.length('F', 'A')).toBeCloseTo(d.length('F', 'D'), 7);
  d.onCircle('u', 'Q');
  d.onCircle('v', 'Q');
  d.collinear('D', 'P', 'Z');
  d.collinear('B', 'C', 'Z');
});

check('ISL 2025 G7', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.onCircle('Ω', 'A', 'B', 'C', 'D');
  expect(d.length('C', 'D')).toBeGreaterThan(d.length('B', 'D'));
  expect(d.length('B', 'D')).toBeGreaterThan(d.length('B', 'C'));
  d.tangent('Ω', 'B', 'S');
  d.onCircle('Ω', 'B');
  d.tangent('Ω', 'C', 'S');
  d.onCircle('Ω', 'C');
  d.ordered('S', 'D', 'X');
  d.tangent('w', 'A', 'X');
  d.touches('w', 'ell');
  d.onLine('ell', 'X');
  expect(d.lineDistance('ell', 'A')).toBeGreaterThan(0.01);
  d.touchSegment('w', 'S', 'B');
  d.touchSegment('w', 'S', 'C');
});
