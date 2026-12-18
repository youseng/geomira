import { expect } from 'vitest';
import { check } from './shortlist-geometry';

check('ISL 2019 G1', (d) => {
  d.ordered('A', 'D', 'B');
  d.ordered('A', 'E', 'C');
  d.ordered('B', 'F', 'G', 'C');
  d.onCircle('Γ', 'A', 'D', 'E', 'F', 'G');
  d.tangent('u', 'F', 'T');
  d.onCircle('u', 'F');
  d.tangent('v', 'G', 'T');
  d.onCircle('v', 'G');
});

check('ISL 2019 G2', (d) => {
  d.acute('A', 'B', 'C');
  d.ordered('B', 'D', 'C');
  d.ordered('C', 'E', 'A');
  d.ordered('A', 'F', 'B');
  d.ordered('D', 'M', 'F');
  d.ordered('D', 'N', 'E');
  d.perpendicular('A', 'D', 'B', 'C');
  d.perpendicular('B', 'E', 'C', 'A');
  d.perpendicular('C', 'F', 'A', 'B');
  d.tangent('ω_B', 'M', 'D');
  d.onCircle('ω_B', 'M');
  d.tangent('ω_C', 'N', 'D');
  d.onCircle('ω_C', 'N');
  d.onCircle('ω_B', 'P');
  d.onCircle('ω_C', 'Q');
  d.collinear('M', 'N', 'P');
  d.collinear('M', 'N', 'Q');
});

check('ISL 2019 G4', (d) => {
  d.convex(['A', 'B', 'C'], 'P');
  d.ordered('A', 'P', 'A_1');
  d.ordered('B', 'P', 'B_1');
  d.ordered('C', 'P', 'C_1');
  d.ordered('B', 'A_1', 'C');
  d.ordered('C', 'B_1', 'A');
  d.ordered('A', 'C_1', 'B');
  d.midpoint('A_1', 'P', 'A_2');
  d.midpoint('B_1', 'P', 'B_2');
  d.midpoint('C_1', 'P', 'C_2');
});

check('ISL 2019 G5', (d) => {
  d.convex(['A', 'B', 'C', 'D', 'E'], 'P');
  expect(d.length('C', 'D')).toBeCloseTo(d.length('D', 'E'), 7);
  expect(d.length('A', 'P')).toBeCloseTo(d.length('A', 'E'), 7);
  expect(d.length('B', 'P')).toBeCloseTo(d.length('B', 'C'), 7);
});

check('ISL 2019 G6', (d) => {
  d.acute('A', 'B', 'C');
  d.tangent('w', 'D', 'B');
  d.onCircle('w', 'D');
  d.tangent('w', 'E', 'C');
  d.onCircle('w', 'E');
  d.tangent('w', 'F', 'A');
  d.onCircle('w', 'F');
  d.ordered('E', 'F', 'P');
  d.collinear('E', 'F', 'Q');
  d.onCircle('u', 'P', 'Q');
});

check('ISL 2019 G7', (d) => {
  d.acute('A', 'B', 'C');
  d.tangent('ω', 'D', 'B');
  d.onCircle('ω', 'D');
  d.tangent('ω', 'E', 'C');
  d.onCircle('ω', 'E');
  d.tangent('ω', 'F', 'A');
  d.onCircle('ω', 'F');
  d.onCircle('ω', 'R', 'P');
  d.perpendicular('D', 'R', 'E', 'F');
  d.collinear('A', 'R', 'P');
  d.onCircle('v', 'Q');
  d.onCircle('w', 'Q');
});

check('ISL 2019 G8', (d) => {
  d.onCircle('w', 'X', 'F_1', 'F_2', 'F_3');
  d.onLine('a', 'F_1');
  d.onLine('b', 'F_2');
  d.onLine('c', 'F_3');
});
