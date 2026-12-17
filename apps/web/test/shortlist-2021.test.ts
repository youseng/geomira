import { expect } from 'vitest';
import { check } from './shortlist-geometry';

check('ISL 2021 G1', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.parallel('A', 'B', 'D', 'C');
  d.parallel('A', 'D', 'B', 'C');
  expect(d.length('A', 'C')).toBeCloseTo(d.length('B', 'C'), 7);
  d.ordered('A', 'B', 'P');
  d.ordered('P', 'Q', 'D');
  d.ordered('P', 'R', 'C');
  d.onCircle('u', 'Q');
  d.onCircle('w', 'R');
});

check('ISL 2021 G2', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.tangent('w', 'A', 'B');
  d.tangent('w', 'B', 'C');
  d.tangent('w', 'C', 'D');
  d.tangent('w', 'D', 'A');
  d.ordered('B', 'A', 'X');
  d.ordered('B', 'C', 'Z');
  d.ordered('A', 'D', 'Y');
  d.ordered('C', 'D', 'T');
  d.onCircle('ω', 'X', 'Z', 'Y', 'T');
});

check('ISL 2021 G4', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.onCircle('Ω', 'A', 'B', 'C', 'D');
  d.ordered('B', 'A', 'E');
  d.ordered('B', 'C', 'F');
  d.ordered('D', 'K', 'F');
  d.tangent('Ω', 'D', 'E');
  d.onCircle('Ω', 'D');
  d.tangent('Ω', 'D', 'F');
  d.onCircle('Ω', 'D');
  d.convex(['A', 'B', 'C'], 'T');
  d.parallel('T', 'E', 'C', 'D');
  d.parallel('T', 'F', 'A', 'D');
  expect(d.length('T', 'K')).toBeCloseTo(d.length('T', 'D'), 7);
});

check('ISL 2021 G5', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.onCircle('w', 'A', 'B', 'C', 'D');
  d.ordered('A', 'B_1', 'C');
  d.ordered('A', 'D_1', 'C');
  expect(d.angle('A', 'B', 'B_1')).toBeCloseTo(d.angle('B_1', 'B', 'C'), 7);
  expect(d.angle('A', 'D', 'D_1')).toBeCloseTo(d.angle('D_1', 'D', 'C'), 7);
  d.tangent('u', 'D_1', 'A');
  d.onCircle('u', 'D_1');
  d.tangent('z', 'B_1', 'C');
  d.onCircle('z', 'B_1');
  d.parallel('B', 'D_1', 'D', 'B_1');
});

check('ISL 2021 G6', (d) => {
  d.convex(['A', 'B', 'C', 'D', 'E']);
  expect(d.length('A', 'B')).toBeCloseTo(1, 7);
  expect(d.length('B', 'C')).toBeCloseTo(1, 7);
  expect(d.length('C', 'D')).toBeCloseTo(1, 7);
  expect(d.length('D', 'E')).toBeCloseTo(1, 7);
  expect(d.length('E', 'A')).toBeCloseTo(1, 7);
  expect(d.length('A', 'T')).toBeCloseTo(1, 7);
  expect(d.length('B', 'T')).toBeCloseTo(1, 7);
  d.convex(['A', 'B', 'C', 'D', 'E'], 'T');
});

check('ISL 2021 G8', (d) => {
  d.onCircle('ω', 'X', 'Y');
  d.onCircle('Ω_A', 'X', 'Y');
  d.perpendicular('A', 'P', 'X', 'P');
  d.perpendicular('A', 'Q', 'Y', 'Q');
  d.tangent('u', 'P', 'R');
  d.onCircle('u', 'P');
  d.tangent('v', 'Q', 'R');
  d.onCircle('v', 'Q');
  d.tangent('Ω_A', 'X', 'P');
  d.onCircle('Ω_A', 'X');
  d.tangent('Ω_A', 'Y', 'Q');
  d.onCircle('Ω_A', 'Y');
});
