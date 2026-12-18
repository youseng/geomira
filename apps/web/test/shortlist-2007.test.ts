import { expect } from 'vitest';
import { check } from './shortlist-geometry';

check('ISL 2007 G1', (d) => {
  d.onCircle('w', 'A', 'B', 'C', 'R');
  expect(d.angle('B', 'C', 'R')).toBeCloseTo(d.angle('R', 'C', 'A'), 7);
  expect(d.length('P', 'B')).toBeCloseTo(d.length('P', 'C'), 7);
  expect(d.length('Q', 'C')).toBeCloseTo(d.length('Q', 'A'), 7);
  d.collinear('C', 'R', 'P');
  d.collinear('C', 'R', 'Q');
  d.midpoint('S', 'B', 'C');
  d.midpoint('T', 'C', 'A');
});

check('ISL 2007 G2', (d) => {
  expect(d.length('A', 'B')).toBeCloseTo(d.length('A', 'C'), 7);
  expect(d.length('T', 'X')).toBeCloseTo(d.length('B', 'X'), 7);
  d.midpoint('M', 'B', 'C');
  d.onCircle('w', 'A', 'B', 'M', 'X');
  d.perpendicular('T', 'M', 'M', 'X');
  expect(d.sameSide('M', 'A', 'X', 'B')).toBe(false);
  expect(d.sameSide('B', 'M', 'T', 'A')).toBe(true);
  expect(d.sameSide('M', 'A', 'T', 'B')).toBe(true);
});

check('ISL 2007 G3', (d) => {
  d.parallel('A', 'D', 'B', 'C');
  d.convex(['A', 'B', 'C', 'D']);
  d.ordered('A', 'P', 'C');
  d.ordered('B', 'P', 'D');
  expect(d.sameSide('C', 'D', 'P', 'Q')).toBe(false);
  expect(d.sameSide('B', 'C', 'Q', 'A')).toBe(true);
  expect(d.sameSide('A', 'D', 'Q', 'B')).toBe(true);
  expect(d.angle('A', 'Q', 'D')).toBeCloseTo(d.angle('C', 'Q', 'B'), 7);
});

check('ISL 2007 G4', (d) => {
  d.parallel('A', 'B', 'C', 'D');
  d.parallel('B', 'C', 'D', 'A');
  d.convex(['B', 'C', 'E', 'D']);
  d.onCircle('w', 'B', 'C', 'E', 'D');
  d.ordered('D', 'F', 'C');
  d.collinear('B', 'C', 'G');
  d.collinear('A', 'F', 'G');
  expect(d.length('E', 'F')).toBeCloseTo(d.length('E', 'G'), 7);
  expect(d.length('E', 'F')).toBeCloseTo(d.length('E', 'C'), 7);
});

check('ISL 2007 G5', (d) => {
  d.midpoint('A_1', 'B', 'C');
  d.midpoint('B_1', 'C', 'A');
  d.midpoint('C_1', 'A', 'B');
  d.onCircle('w', 'A', 'B', 'C', 'P', "A'", "B'", "C'");
  d.ordered('P', 'A_1', "A'");
  d.ordered('P', 'B_1', "B'");
  d.ordered('P', 'C_1', "C'");
  d.collinear('A', "A'", 'Y');
  d.collinear('A', "A'", 'Z');
  d.collinear('B', "B'", 'X');
  d.collinear('B', "B'", 'Z');
  d.collinear('C', "C'", 'X');
  d.collinear('C', "C'", 'Y');
  d.convex(['X', 'Y', 'Z']);
});

check('ISL 2007 G6', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.convex(['A_1', 'B_1', 'C_1', 'D_1']);
  d.ordered('A', 'A_1', 'B');
  d.ordered('B', 'B_1', 'C');
  d.ordered('C', 'C_1', 'D');
  d.ordered('D', 'D_1', 'A');
});

check('ISL 2007 G7', (d) => {
  d.acute('A', 'B', 'C');
  expect(d.angle('A', 'B', 'C')).toBeGreaterThan(d.angle('A', 'C', 'B'));
  expect(d.angle('A', 'B', 'I')).toBeCloseTo(d.angle('I', 'B', 'C'), 7);
  expect(d.angle('A', 'C', 'I')).toBeCloseTo(d.angle('I', 'C', 'B'), 7);
  expect(d.length('I', 'E')).toBeCloseTo(d.length('I', 'F'), 7);
  expect(d.length('A', 'K')).toBeCloseTo(2 * d.circle('w').radius, 7);
  d.perpendicular('A', 'D', 'B', 'C');
  d.ordered('B', 'D', 'C');
  d.ordered('A', 'D', 'K');
  d.ordered('A', 'E', 'C');
  d.ordered('B', 'F', 'C');
  d.collinear('D', 'I', 'E');
  d.collinear('K', 'I', 'F');
});

check('ISL 2007 G8', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.ordered('A', 'P', 'B');
  d.ordered('P', 'K', 'D');
  d.ordered('P', 'L', 'C');
  d.tangent('ω', 'C', 'D');
  d.tangent('ω', 'P', 'C');
  d.tangent('ω', 'P', 'D');
  d.tangent('u', 'A', 'P');
  d.tangent('u', 'P', 'D');
  d.tangent('u', 'A', 'D');
  d.tangent('v', 'B', 'P');
  d.tangent('v', 'P', 'C');
  d.tangent('v', 'B', 'C');
  d.onCircle('ω', 'K', 'L');
  d.onCircle('u', 'K');
  d.onCircle('v', 'L');
  d.collinear('A', 'C', 'E');
  d.collinear('B', 'D', 'E');
  d.collinear('A', 'K', 'F');
  d.collinear('B', 'L', 'F');
});
