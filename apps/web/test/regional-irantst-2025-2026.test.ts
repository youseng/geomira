import { expect } from 'vitest';
import { check } from './regional-geometry';

check('irantst-2025-p5', (d) => {
  expect(d.length('A', 'B')).not.toBeCloseTo(d.length('A', 'C'), 7);
  expect(d.length('A', 'B')).not.toBeCloseTo(d.length('B', 'C'), 7);
  expect(d.length('A', 'C')).not.toBeCloseTo(d.length('B', 'C'), 7);
  d.tangentSides(d.circle('i'), ['A', 'B', 'C']);
  d.ordered('B', 'D', 'C');
  d.onCircle('i', 'D');
  d.onCircle('w', 'A', 'B', 'C', 'T_B', 'T_C');
  d.equalAngles('A', 'B', 'T_B', 'T_B', 'B', 'C');
  d.equalAngles('A', 'C', 'T_C', 'T_C', 'C', 'B');
  expect(d.sameSide('A', 'C', 'B', 'T_B')).toBe(false);
  expect(d.sameSide('A', 'B', 'C', 'T_C')).toBe(false);
  d.onCircle('u', 'A', 'C', 'D', 'X_B');
  d.onCircle('v', 'A', 'B', 'D', 'X_C');
  expect(d.length('A', 'X_B')).toBeCloseTo(2 * d.circle('u').radius, 8);
  expect(d.length('A', 'X_C')).toBeCloseTo(2 * d.circle('v').radius, 8);
  d.equalAngles('B', 'T_C', 'X_C', 'C', 'T_B', 'X_B');
  d.equalAngles('T_C', 'B', 'X_C', 'T_B', 'X_B', 'C');
});

check('irantst-2025-p7', (d) => {
  d.degrees('B', 'A', 'C', 90);
  d.midpoint('M', 'B', 'C');
  d.ordered('A', 'P', 'M');
  d.reflection('R', 'P', 'A', 'B');
  d.collinear('B', 'R', 'T');
  d.collinear('B', 'R', 'Q');
  d.collinear('A', 'C', 'T');
  d.collinear('A', 'M', 'Q');
  d.onCircle('w', 'A', 'B', 'C', 'F');
  d.onCircle('u', 'B', 'P', 'Q', 'F');
  d.onCircle('v', 'C', 'F', 'T');
  d.equidistant('O', 'C', 'F', 'T');
  d.collinear('B', 'Q', 'O');
});

check('irantst-2025-p12', (d) => {
  expect(d.length('A', 'B')).not.toBeCloseTo(d.length('A', 'C'), 7);
  expect(d.length('A', 'B')).not.toBeCloseTo(d.length('B', 'C'), 7);
  expect(d.length('A', 'C')).not.toBeCloseTo(d.length('B', 'C'), 7);
  d.ordered('B', 'X', 'C');
  d.ordered('A', 'Y', 'C');
  d.perpendicular('B', 'C', 'X', 'Y');
  d.midpoint('M', 'A', 'C');
  d.midpoint('N', 'B', 'C');
  d.midpoint('M', 'Y', 'T');
  d.midpoint('N', 'X', 'Z');
  d.ordered('Z', 'P', 'T');
  d.equidistant('O', 'X', 'Z', 'P');
  d.equidistant('O', 'A', 'B', 'C');
  d.onCircle('w', 'A', 'B', 'C');
  d.onCircle('u', 'X', 'Z', 'P');
  d.midpoint('L', 'A', 'B');
  d.midpoint('H', 'X', 'P');
  d.onCircle('v', 'L', 'M', 'N', 'H');
});

check('irantst-2026-p3', (d) => {
  d.ordered('B', 'D', 'C');
  d.ordered('A', 'E', 'C');
  d.ordered('A', 'F', 'B');
  d.equal('B', 'D', 'D', 'E');
  d.equal('D', 'E', 'E', 'A');
  d.equal('C', 'D', 'D', 'F');
  d.equal('D', 'F', 'F', 'A');
  d.ordered('B', 'P', 'E');
  d.ordered('C', 'P', 'F');
  d.orthocenter('H', 'P', 'E', 'F');
  d.collinear('B', 'H', 'C');
});

check('irantst-2026-p5', (d) => {
  d.onCircle('w_1', 'A', 'B', 'C', 'Q');
  d.onCircle('w_2', 'A', 'B', 'R', 'S');
  d.equidistant('O', 'A', 'B', 'R', 'S');
  d.ordered('A', 'B', 'P');
  d.collinear('C', 'P', 'Q');
  d.tangent('w_2', 'P', 'R');
  d.tangent('w_2', 'P', 'S');
  d.onCircle('u', 'Q', 'R', 'S');
  d.onLine('oc', 'O');
  d.onLine('oc', 'C');
});

check('irantst-2026-p10', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.cyclicOrder('w', 'A', 'B', 'C', 'D');
  d.equidistant('O', 'A', 'B', 'C', 'D');
  d.ordered('A', 'P', 'C');
  d.ordered('B', 'P', 'D');
  d.parallel('P', 'X', 'A', 'B');
  d.parallel('P', 'Y', 'C', 'D');
  d.equalAngles('X', 'C', 'A', 'A', 'C', 'D');
  d.equalAngles('A', 'B', 'D', 'D', 'B', 'Y');
  d.degrees('X', 'C', 'D', 2 * d.angle('X', 'C', 'A'));
  d.degrees('A', 'B', 'Y', 2 * d.angle('A', 'B', 'D'));
  d.perpendicular('X', 'Y', 'O', 'P');
});
