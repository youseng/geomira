import { expect } from 'vitest';
import { check } from './shortlist-geometry';

check('ISL 2009 G1', (d) => {
  expect(d.length('A', 'B')).toBeCloseTo(d.length('A', 'C'), 7);
  expect(d.angle('B', 'A', 'D')).toBeCloseTo(d.angle('D', 'A', 'C'), 7);
  expect(d.angle('A', 'B', 'E')).toBeCloseTo(d.angle('E', 'B', 'C'), 7);
  expect(d.angle('B', 'E', 'K')).toBeCloseTo(45, 7);
  expect(d.angle('K', 'A', 'D')).toBeCloseTo(d.angle('K', 'A', 'C'), 7);
  expect(d.angle('A', 'D', 'K')).toBeCloseTo(d.angle('K', 'D', 'C'), 7);
  d.ordered('B', 'D', 'C');
  d.ordered('A', 'E', 'C');
});

check('ISL 2009 G2', (d) => {
  d.equidistant('O', 'A', 'B', 'C');
  d.ordered('A', 'P', 'C');
  d.ordered('A', 'Q', 'B');
  d.midpoint('X', 'B', 'P');
  d.midpoint('Y', 'C', 'Q');
  d.midpoint('M', 'P', 'Q');
  d.onCircle('k', 'X', 'Y', 'M');
  d.tangent('k', 'M', 'P');
  d.onCircle('k', 'M');
});

check('ISL 2009 G3', (d) => {
  d.tangent('w', 'Z', 'B');
  d.onCircle('w', 'Z');
  d.tangent('w', 'Y', 'C');
  d.onCircle('w', 'Y');
  d.ordered('A', 'Z', 'B');
  d.ordered('A', 'Y', 'C');
  d.ordered('B', 'G', 'Y');
  d.ordered('C', 'G', 'Z');
  d.parallel('B', 'C', 'Y', 'R');
  d.parallel('C', 'Y', 'R', 'B');
  d.parallel('B', 'C', 'S', 'Z');
  d.parallel('C', 'S', 'Z', 'B');
});

check('ISL 2009 G4', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.cyclic('A', 'B', 'C', 'D');
  d.collinear('A', 'C', 'E');
  d.collinear('B', 'D', 'E');
  d.collinear('A', 'D', 'F');
  d.collinear('B', 'C', 'F');
  d.midpoint('G', 'A', 'B');
  d.midpoint('H', 'C', 'D');
  d.onCircle('u', 'E', 'G', 'H');
});

check('ISL 2009 G5', (d) => {
  d.convex(['A', 'B', 'C', 'D', 'E', 'F'], 'O');
  d.midpoint('O', 'A', 'D');
  d.midpoint('O', 'B', 'E');
  d.midpoint('O', 'C', 'F');
  d.parallel('U', 'V', 'W', 'X');
  d.parallel('V', 'W', 'X', 'U');
  d.convex(['U', 'V', 'W', 'X'], 'A');
  d.convex(['U', 'V', 'W', 'X'], 'B');
  d.convex(['U', 'V', 'W', 'X'], 'C');
  d.convex(['U', 'V', 'W', 'X'], 'D');
  d.convex(['U', 'V', 'W', 'X'], 'E');
  d.convex(['U', 'V', 'W', 'X'], 'F');
});

check('ISL 2009 G6', (d) => {
  d.collinear('A', 'D', 'P');
  d.collinear('B', 'C', 'P');
  d.equidistant('O_1', 'A', 'B', 'P');
  d.equidistant('O_2', 'D', 'C', 'P');
  d.orthocenter('H_1', 'A', 'B', 'P');
  d.orthocenter('H_2', 'D', 'C', 'P');
  d.midpoint('E_1', 'O_1', 'H_1');
  d.midpoint('E_2', 'O_2', 'H_2');
  d.onLine('u', 'E_1');
  d.onLine('v', 'E_2');
});

check('ISL 2009 G7', (d) => {
  expect(d.angle('X', 'B', 'I')).toBeCloseTo(d.angle('X', 'B', 'C'), 7);
  expect(d.angle('X', 'C', 'I')).toBeCloseTo(d.angle('X', 'C', 'B'), 7);
  expect(d.angle('Y', 'C', 'I')).toBeCloseTo(d.angle('Y', 'C', 'A'), 7);
  expect(d.angle('Y', 'A', 'I')).toBeCloseTo(d.angle('Y', 'A', 'C'), 7);
  expect(d.angle('Z', 'A', 'I')).toBeCloseTo(d.angle('Z', 'A', 'B'), 7);
  expect(d.angle('Z', 'B', 'I')).toBeCloseTo(d.angle('Z', 'B', 'A'), 7);
  expect(d.length('X', 'Y')).toBeCloseTo(d.length('Y', 'Z'), 7);
  expect(d.length('Y', 'Z')).toBeCloseTo(d.length('Z', 'X'), 7);
});

check('ISL 2009 G8', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.tangent('w', 'A', 'B');
  d.tangent('w', 'B', 'C');
  d.tangent('w', 'C', 'D');
  d.tangent('w', 'D', 'A');
  d.ordered('B', 'M', 'C');
  d.collinear('A', 'M', 'N');
  d.collinear('C', 'D', 'N');
  expect(d.angle('B', 'A', 'I_1')).toBeCloseTo(d.angle('M', 'A', 'I_1'), 7);
  expect(d.angle('N', 'M', 'I_2')).toBeCloseTo(d.angle('C', 'M', 'I_2'), 7);
  expect(d.angle('D', 'N', 'I_3')).toBeCloseTo(d.angle('A', 'N', 'I_3'), 7);
  d.orthocenter('H', 'I_1', 'I_2', 'I_3');
});
