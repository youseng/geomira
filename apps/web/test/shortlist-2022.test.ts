import { expect } from 'vitest';
import { check } from './shortlist-geometry';

check('ISL 2022 G2', (d) => {
  d.acute('A', 'B', 'C');
  d.ordered('B', 'F', 'C');
  d.ordered('A', 'P', 'F');
  d.perpendicular('A', 'F', 'B', 'C');
  d.parallel('P', 'D', 'A', 'C');
  d.parallel('P', 'E', 'A', 'B');
  d.onCircle('u', 'X');
  d.onCircle('v', 'Y');
  expect(d.length('D', 'X')).toBeCloseTo(d.length('D', 'A'), 7);
  expect(d.length('E', 'Y')).toBeCloseTo(d.length('E', 'A'), 7);
});

check('ISL 2022 G3', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.onCircle('w', 'A', 'B', 'C', 'D');
  d.ordered('Q', 'A', 'B', 'P');
  d.tangent('u', 'A', 'C');
  d.onCircle('u', 'A');
  d.tangent('v', 'B', 'D');
  d.onCircle('v', 'B');
  d.onCircle('u', 'D', 'Q');
  d.onCircle('v', 'C', 'P');
  d.midpoint('M', 'B', 'C');
  d.midpoint('N', 'A', 'D');
});

check('ISL 2022 G4', (d) => {
  d.acute('A', 'B', 'C');
  expect(d.length('A', 'C')).toBeGreaterThan(d.length('A', 'B'));
  d.ordered('B', 'D', 'C');
  d.collinear('A', 'O', 'W');
  d.collinear('A', 'C', 'X');
  d.collinear('A', 'B', 'Y');
  d.collinear('D', 'W', 'X');
  d.collinear('D', 'W', 'Y');
  d.perpendicular('W', 'D', 'B', 'C');
  expect(d.length('O', 'W')).toBeCloseTo(d.length('O', 'D'), 7);
  d.onCircle('u', 'Z');
  d.onCircle('w', 'Z');
});

check('ISL 2022 G5', (d) => {
  d.parallel('X_1', 'Y_1', 'X_2', 'Y_2');
  d.collinear('B', 'C', 'X_1');
  d.collinear('C', 'A', 'Y_1');
  d.collinear('A', 'B', 'Z_1');
  d.collinear('B', 'C', 'X_2');
  d.collinear('C', 'A', 'Y_2');
  d.collinear('A', 'B', 'Z_2');
  d.collinear('X_1', 'Y_1', 'Z_1');
  d.collinear('X_2', 'Y_2', 'Z_2');
  d.perpendicular('X_1', 'Q_1', 'B', 'C');
  d.perpendicular('Y_1', 'R_1', 'A', 'C');
  d.perpendicular('Z_1', 'P_1', 'A', 'B');
  d.perpendicular('X_2', 'Q_2', 'B', 'C');
  d.perpendicular('Y_2', 'R_2', 'A', 'C');
  d.perpendicular('Z_2', 'P_2', 'A', 'B');
});

check('ISL 2022 G6', (d) => {
  d.acute('A', 'B', 'C');
  d.ordered('B', 'H', 'C');
  d.ordered('A', 'M', 'H');
  d.perpendicular('A', 'H', 'B', 'C');
  expect(d.angle('P', 'B', 'M')).toBeCloseTo(d.angle('M', 'B', 'C'), 7);
  expect(d.angle('P', 'C', 'M')).toBeCloseTo(d.angle('M', 'C', 'B'), 7);
  d.collinear('B', 'M', 'E');
  d.collinear('A', 'C', 'E');
  d.collinear('F', 'C', 'M');
  d.collinear('A', 'B', 'F');
  d.collinear('E', 'F', 'Q');
  d.collinear('A', 'H', 'Q');
});

check('ISL 2022 G7', (d) => {
  d.orthocenter('H', 'A', 'B', 'C');
  d.orthocenter('H', 'A_1', 'B_1', 'C_1');
  d.onCircle('ω', 'A_1', 'B_1', 'C_1');
  d.onCircle('Ω', 'X', 'Y', 'Z');
  d.collinear('A', 'A_1', 'Y');
  d.collinear('B', 'B_1', 'Z');
  d.collinear('C', 'C_1', 'X');
});

check('ISL 2022 G8', (d) => {
  d.convex(['A', 'A_1', 'B', 'C', 'C_1', 'B_1']);
  d.convex(['X', 'B', 'Y', 'B_1']);
  d.onCircle('w', 'A', 'B', 'C', 'A_1', 'B_1', 'C_1');
  d.tangent('u', 'A_1', 'C_1');
  d.tangent('v', 'A', 'C');
  d.collinear('A', 'B', 'X');
  d.collinear('A_1', 'B_1', 'X');
  d.collinear('B', 'C', 'Y');
  d.collinear('B_1', 'C_1', 'Y');
});
