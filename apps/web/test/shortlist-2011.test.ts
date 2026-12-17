import { expect } from 'vitest';
import { check } from './shortlist-geometry';

check('ISL 2011 G1', (d) => {
  d.acute('A', 'B', 'C');
  d.ordered('B', 'L', 'C');
  d.onCircle('ω', 'O', "B'", "C'");
  expect(d.sameSide("B'", "C'", 'L', 'O')).toBe(false);
  d.tangent('ω', "B'", 'A');
  d.onCircle('ω', "B'");
  d.tangent('ω', "C'", 'A');
  d.onCircle('ω', "C'");
});

check('ISL 2011 G2', (d) => {
  d.convex(['A_1', 'A_2', 'A_3', 'A_4']);
  d.equidistant('O_1', 'A_2', 'A_3', 'A_4');
  d.equidistant('O_2', 'A_3', 'A_4', 'A_1');
  d.equidistant('O_3', 'A_4', 'A_1', 'A_2');
  d.equidistant('O_4', 'A_1', 'A_2', 'A_3');
});

check('ISL 2011 G3', (d) => {
  d.convex(['A', 'B', 'C', 'D'], 'E');
  d.convex(['A', 'B', 'C', 'D'], 'F');
  d.onCircle('u', 'E', 'F');
  d.onCircle('v', 'E', 'F');
  d.perpendicular('E', 'X_1', 'A', 'B');
  d.perpendicular('E', 'X_2', 'B', 'C');
  d.perpendicular('E', 'X_3', 'C', 'D');
  d.perpendicular('F', 'Y_1', 'C', 'D');
  d.perpendicular('F', 'Y_2', 'D', 'A');
  d.perpendicular('F', 'Y_3', 'A', 'B');
  d.onCircle('ω_E', 'P', 'Q');
  d.onCircle('ω_F', 'P', 'Q');
  d.midpoint('M', 'E', 'F');
});

check('ISL 2011 G4', (d) => {
  d.acute('A', 'B', 'C');
  d.midpoint('B_0', 'A', 'C');
  d.midpoint('C_0', 'A', 'B');
  d.ordered('B', 'D', 'C');
  d.perpendicular('A', 'D', 'B', 'C');
  d.onCircle('Ω', 'X');
  d.onCircle('ω', 'B_0', 'C_0', 'X');
});

check('ISL 2011 G5', (d) => {
  d.onCircle('ω', 'D', 'E');
  d.ordered('A', 'I', 'D');
  d.ordered('B', 'I', 'E');
  d.ordered('D', 'F', 'E');
  d.ordered('D', 'G', 'E');
  d.collinear('A', 'C', 'F');
  d.collinear('B', 'C', 'G');
  d.parallel('F', 'P', 'A', 'D');
  d.parallel('G', 'P', 'B', 'E');
  d.tangent('ω', 'A', 'K');
  d.onCircle('ω', 'A');
  d.tangent('ω', 'B', 'K');
  d.onCircle('ω', 'B');
});

check('ISL 2011 G6', (d) => {
  expect(d.length('A', 'B')).toBeCloseTo(d.length('A', 'C'), 7);
  expect(d.angle('B', 'A', 'E')).toBeCloseTo(d.angle('E', 'A', 'C'), 7);
  d.midpoint('D', 'A', 'C');
  d.convex(['A', 'B', 'C'], 'E');
  d.onCircle('u', 'E');
  d.onCircle('w', 'F');
  d.collinear('B', 'D', 'F');
  d.collinear('A', 'F', 'I');
  d.collinear('B', 'E', 'I');
  d.collinear('C', 'I', 'K');
  d.collinear('B', 'D', 'K');
});

check('ISL 2011 G7', (d) => {
  d.convex(['A', 'B', 'C', 'D', 'E', 'F']);
  d.tangent('ω', 'A', 'B');
  d.tangent('ω', 'B', 'C');
  d.tangent('ω', 'C', 'D');
  d.tangent('ω', 'D', 'E');
  d.tangent('ω', 'E', 'F');
  d.tangent('ω', 'F', 'A');
  d.equidistant('O', 'A', 'C', 'E');
  d.perpendicular('B', 'J', 'C', 'D');
  d.perpendicular('B', 'K', 'D', 'F');
  d.perpendicular('K', 'L', 'D', 'E');
  d.collinear('C', 'D', 'J');
  d.collinear('E', 'O', 'K');
  d.collinear('D', 'E', 'L');
});

check('ISL 2011 G8', (d) => {
  d.acute('A', 'B', 'C');
  d.onCircle('ω', 'T');
  d.touches('ω', 't');
  d.onLine('t_a', 'Y');
  d.onLine('t_b', 'Z');
  d.onLine('t_c', 'X');
  d.onCircle('w', 'X', 'Y', 'Z');
});
