import { expect } from 'vitest';
import { check } from './shortlist-geometry';

check('ISL 2012 G1', (d) => {
  d.ordered('B', 'M', 'C');
  d.ordered('A', 'B', 'K');
  d.ordered('A', 'C', 'L');
  d.tangent('w', 'M', 'B');
  d.onCircle('w', 'M');
  d.tangent('w', 'K', 'B');
  d.onCircle('w', 'K');
  d.tangent('w', 'L', 'C');
  d.onCircle('w', 'L');
  d.collinear('L', 'M', 'F');
  d.collinear('B', 'J', 'F');
  d.collinear('K', 'M', 'G');
  d.collinear('C', 'J', 'G');
  d.collinear('A', 'F', 'S');
  d.collinear('B', 'C', 'S');
  d.collinear('A', 'G', 'T');
  d.collinear('B', 'C', 'T');
});

check('ISL 2012 G2', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.onCircle('w', 'A', 'B', 'C', 'D');
  d.ordered('A', 'E', 'C');
  d.ordered('B', 'E', 'D');
  d.ordered('D', 'A', 'F');
  d.ordered('C', 'B', 'F');
  d.parallel('E', 'C', 'D', 'G');
  d.parallel('E', 'D', 'C', 'G');
  expect(d.length('A', 'E')).toBeCloseTo(d.length('A', 'H'), 7);
  expect(d.length('D', 'E')).toBeCloseTo(d.length('D', 'H'), 7);
});

check('ISL 2012 G3', (d) => {
  d.acute('A', 'B', 'C');
  d.perpendicular('A', 'D', 'B', 'C');
  d.perpendicular('B', 'E', 'A', 'C');
  d.perpendicular('C', 'F', 'A', 'B');
  d.convex(['A', 'E', 'F'], 'I_1');
  d.convex(['B', 'D', 'F'], 'I_2');
  d.equidistant('O_1', 'A', 'C', 'I_1');
  d.equidistant('O_2', 'B', 'C', 'I_2');
});

check('ISL 2012 G4', (d) => {
  expect(d.length('A', 'B')).toBeLessThan(d.length('A', 'C'));
  expect(d.angle('B', 'A', 'D')).toBeCloseTo(d.angle('D', 'A', 'C'), 7);
  expect(d.length('B', 'D')).toBeCloseTo(d.length('C', 'E'), 7);
  d.ordered('B', 'D', 'C');
  d.ordered('B', 'E', 'C');
  d.collinear('A', 'O', 'X');
  d.collinear('A', 'D', 'Y');
  d.perpendicular('D', 'X', 'B', 'C');
  d.perpendicular('E', 'Y', 'B', 'C');
});

check('ISL 2012 G5', (d) => {
  d.perpendicular('A', 'C', 'B', 'C');
  d.perpendicular('C', 'C_0', 'A', 'B');
  d.ordered('A', 'C_0', 'B');
  d.ordered('C', 'X', 'C_0');
  d.ordered('A', 'K', 'X');
  d.ordered('B', 'L', 'X');
  expect(d.length('B', 'K')).toBeCloseTo(d.length('B', 'C'), 7);
  expect(d.length('A', 'L')).toBeCloseTo(d.length('A', 'C'), 7);
  d.collinear('A', 'L', 'M');
  d.collinear('B', 'K', 'M');
});

check('ISL 2012 G6', (d) => {
  d.ordered('B', 'D', 'C');
  d.ordered('C', 'E', 'A');
  d.ordered('A', 'F', 'B');
  expect(d.length('B', 'D') + d.length('B', 'F')).toBeCloseTo(d.length('C', 'A'), 7);
  expect(d.length('C', 'D') + d.length('C', 'E')).toBeCloseTo(d.length('A', 'B'), 7);
  d.onCircle('u', 'P');
  d.onCircle('v', 'P');
});

check('ISL 2012 G7', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.convex(['A', 'B', 'E', 'D']);
  d.convex(['A', 'E', 'C', 'D']);
  d.ordered('B', 'E', 'C');
  d.tangent('u', 'A', 'B');
  d.tangent('u', 'B', 'E');
  d.tangent('u', 'E', 'D');
  d.tangent('u', 'D', 'A');
  d.tangent('v', 'A', 'E');
  d.tangent('v', 'E', 'C');
  d.tangent('v', 'C', 'D');
  d.tangent('v', 'D', 'A');
  d.tangentSides(d.circle('u'), ['A', 'B', 'E', 'D']);
  d.tangentSides(d.circle('v'), ['A', 'E', 'C', 'D']);
});

check('ISL 2012 G8', (d) => {
  d.perpendicular('O', 'P', 'X', 'Y');
  d.collinear('P', 'X', 'Y');
  d.collinear('P', 'X', 'Z');
  d.collinear('B', 'C', 'X');
  d.collinear('C', 'A', 'Y');
  d.collinear('A', 'B', 'Z');
  expect(d.length('O', 'P')).toBeGreaterThan(d.length('O', 'A'));
  d.onCircle('u', 'A', 'X', 'P');
  d.onCircle('v', 'B', 'Y', 'P');
  d.onCircle('z', 'C', 'Z', 'P');
});
