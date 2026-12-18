import { expect } from 'vitest';
import { check } from './shortlist-geometry';

check('ISL 2017 G1', (d) => {
  d.convex(['A', 'B', 'C', 'D', 'E']);
  expect(d.length('A', 'B')).toBeCloseTo(d.length('B', 'C'), 7);
  expect(d.length('B', 'C')).toBeCloseTo(d.length('C', 'D'), 7);
  expect(d.angle('E', 'A', 'B')).toBeCloseTo(d.angle('B', 'C', 'D'), 7);
  expect(d.angle('E', 'D', 'C')).toBeCloseTo(d.angle('C', 'B', 'A'), 7);
});

check('ISL 2017 G2', (d) => {
  d.onCircle('Ω', 'R', 'S', 'I', 'J');
  d.midpoint('S', 'R', "R'");
  expect(d.sameSide('R', 'S', 'O', 'I')).toBe(false);
  d.onCircle('Γ', 'I', 'S', "R'", 'A');
  d.tangent('Ω', 'R', 'A');
  d.onCircle('Ω', 'R');
  d.collinear('A', 'I', 'J');
});

check('ISL 2017 G3', (d) => {
  d.acute('A', 'B', 'C');
  d.orthocenter('H', 'A', 'B', 'C');
  d.collinear('O', 'A', 'P');
  d.collinear('O', 'A', 'Q');
  d.collinear('B', 'P', 'H');
  d.collinear('C', 'Q', 'H');
  expect(d.length('O', 'A')).toBeCloseTo(d.length('O', 'B'), 7);
  expect(d.length('O', 'A')).toBeCloseTo(d.length('O', 'C'), 7);
  expect(d.length('K', 'P')).toBeCloseTo(d.length('K', 'Q'), 7);
  expect(d.length('K', 'P')).toBeCloseTo(d.length('K', 'H'), 7);
});

check('ISL 2017 G4', (d) => {
  d.tangent('ω', 'D', 'B');
  d.onCircle('ω', 'D');
  d.tangent('ω', 'E', 'C');
  d.onCircle('ω', 'E');
  d.tangent('ω', 'F', 'A');
  d.onCircle('ω', 'F');
  d.ordered('A', 'C', 'E');
  d.ordered('A', 'B', 'F');
  d.ordered('B', 'D', 'C');
  d.onCircle('u', 'P', 'Q');
  d.collinear('B', 'C', 'P');
  d.collinear('B', 'C', 'Q');
  d.midpoint('M', 'A', 'D');
});

check('ISL 2017 G5', (d) => {
  d.convex(['A', 'B', 'C', 'C_1', 'B_1', 'A_1']);
  expect(d.length('A', 'B')).toBeCloseTo(d.length('B', 'C'), 7);
  d.parallel('A', 'A_1', 'B', 'B_1');
  d.parallel('B', 'B_1', 'C', 'C_1');
  d.collinear('A', 'C_1', 'D');
  d.collinear('A_1', 'C', 'D');
  d.onCircle('ω', 'E');
  d.onCircle('u', 'E');
});

check('ISL 2017 G6', (d) => {
  d.convex(['A_1', 'A_2', 'A_3', 'A_4', 'A_5', 'A_6', 'A_7']);
  d.convex(['B_1', 'B_2', 'B_3', 'B_4', 'B_5', 'B_6', 'B_7']);
  d.equidistant('U', 'A_1', 'A_2', 'A_3', 'A_4', 'A_5', 'A_6', 'A_7');
  d.equidistant('V', 'B_1', 'B_2', 'B_3', 'B_4', 'B_5', 'B_6', 'B_7');
});

check('ISL 2017 G7', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.tangent('w', 'A', 'B');
  d.tangent('w', 'B', 'C');
  d.tangent('w', 'C', 'D');
  d.tangent('w', 'D', 'A');
  d.touches('u', 'x_1');
  d.touches('u', 'x_2');
  d.touches('v', 'x_1');
  d.touches('v', 'x_2');
  d.touches('s', 'y_1');
  d.touches('s', 'y_2');
  d.touches('t', 'y_1');
  d.touches('t', 'y_2');
  d.onLine('x_1', 'X');
  d.onLine('x_2', 'X');
  d.onLine('y_1', 'Y');
  d.onLine('y_2', 'Y');
  d.onCircle('u', 'A', 'I_b', 'I_d');
  d.onCircle('v', 'C', 'I_b', 'I_d');
  d.onCircle('s', 'B', 'I_a', 'I_c');
  d.onCircle('t', 'D', 'I_a', 'I_c');
  d.tangentSides(d.circle('w'), ['A', 'B', 'C', 'D']);
});
