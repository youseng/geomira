import { expect } from 'vitest';
import { check } from './shortlist-geometry';

check('ISL 2010 G1', (d) => {
  d.acute('A', 'B', 'C');
  d.ordered('B', 'D', 'C');
  d.ordered('C', 'E', 'A');
  d.ordered('A', 'F', 'B');
  d.perpendicular('A', 'D', 'B', 'C');
  d.perpendicular('B', 'E', 'C', 'A');
  d.perpendicular('C', 'F', 'A', 'B');
  d.onCircle('w', 'A', 'B', 'C', 'P');
  d.collinear('E', 'F', 'P');
  d.collinear('B', 'P', 'Q');
  d.collinear('D', 'F', 'Q');
});

check('ISL 2010 G2', (d) => {
  d.convex(['A', 'B', 'C'], 'P');
  d.ordered('A', 'P', 'K');
  d.ordered('B', 'P', 'L');
  d.ordered('C', 'P', 'M');
  d.onCircle('w', 'A', 'B', 'C', 'K', 'L', 'M');
  d.tangent('w', 'C', 'S');
  d.onCircle('w', 'C');
  d.collinear('A', 'B', 'S');
});

check('ISL 2010 G3', (d) => {
  d.convex(['A_1', 'A_2', 'A_3', 'A_4', 'A_5'], 'P');
  d.ordered('A_1', 'P_1', 'A_2');
  d.ordered('A_2', 'P_2', 'A_3');
  d.ordered('A_3', 'P_3', 'A_4');
  d.ordered('A_4', 'P_4', 'A_5');
  d.ordered('A_5', 'P_5', 'A_1');
  d.ordered('A_1', 'X_1', 'A_2');
  d.ordered('A_2', 'X_2', 'A_3');
  d.ordered('A_3', 'X_3', 'A_4');
  d.ordered('A_4', 'X_4', 'A_5');
  d.ordered('A_5', 'X_5', 'A_1');
  d.perpendicular('P', 'P_1', 'A_1', 'A_2');
  d.perpendicular('P', 'P_2', 'A_2', 'A_3');
  d.perpendicular('P', 'P_3', 'A_3', 'A_4');
  d.perpendicular('P', 'P_4', 'A_4', 'A_5');
  d.perpendicular('P', 'P_5', 'A_5', 'A_1');
});

check('ISL 2010 G4', (d) => {
  d.ordered('A', 'I', 'D');
  d.ordered('B', 'F', 'C');
  d.onCircle('Γ', 'A', 'B', 'C', 'D', 'E');
  expect(d.angle('B', 'A', 'F')).toBeCloseTo(d.angle('C', 'A', 'E'), 7);
  expect(d.angle('B', 'A', 'F')).toBeLessThan(d.angle('B', 'A', 'C') / 2);
  d.midpoint('G', 'I', 'F');
  expect(d.sameSide('B', 'C', 'E', 'D')).toBe(true);
});

check('ISL 2010 G5', (d) => {
  d.convex(['A', 'B', 'C', 'D', 'E']);
  d.parallel('B', 'C', 'A', 'E');
  expect(d.length('A', 'B')).toBeCloseTo(d.length('B', 'C') + d.length('A', 'E'), 7);
  expect(d.angle('A', 'B', 'C')).toBeCloseTo(d.angle('C', 'D', 'E'), 7);
  d.midpoint('M', 'C', 'E');
  d.equidistant('O', 'B', 'C', 'D');
  d.perpendicular('D', 'M', 'M', 'O');
});

check('ISL 2010 G6', (d) => {
  d.acute('A', 'B', 'C');
  d.ordered('B', 'X', 'C');
  d.ordered('C', 'Y', 'A');
  d.ordered('A', 'Z', 'B');
  expect(d.length('X', 'Y')).toBeCloseTo(d.length('Y', 'Z'), 7);
  expect(d.length('X', 'Y')).toBeCloseTo(d.length('Z', 'X'), 7);
  expect(d.angle('A', 'B', 'I')).toBeCloseTo(d.angle('I', 'B', 'C'), 7);
  expect(d.angle('B', 'C', 'I')).toBeCloseTo(d.angle('I', 'C', 'A'), 7);
});

check('ISL 2010 G7', (d) => {
  d.ordered('A', 'B', 'C');
  d.onCircle('γ_1', 'A', 'C', 'V_11', 'V_21', 'V_31');
  d.onCircle('γ_2', 'A', 'C', 'V_12', 'V_22', 'V_32');
  d.onCircle('γ_3', 'A', 'C', 'V_13', 'V_23', 'V_33');
  d.ordered('B', 'V_11', 'V_12', 'V_13');
  expect(d.sameSide('A', 'C', 'V_11', 'V_13')).toBe(true);
  d.ordered('B', 'V_21', 'V_22', 'V_23');
  expect(d.sameSide('A', 'C', 'V_11', 'V_23')).toBe(true);
  d.ordered('B', 'V_31', 'V_32', 'V_33');
  expect(d.sameSide('A', 'C', 'V_11', 'V_33')).toBe(true);
  d.touches('w_1', 'h_1');
  d.touches('w_1', 'h_2');
  d.contacts('w_1', 'γ_1', false);
  d.contacts('w_1', 'γ_2', true);
  d.touches('w_2', 'h_2');
  d.touches('w_2', 'h_3');
  d.contacts('w_2', 'γ_1', false);
  d.contacts('w_2', 'γ_2', true);
  d.touches('w_3', 'h_1');
  d.touches('w_3', 'h_2');
  d.contacts('w_3', 'γ_2', false);
  d.contacts('w_3', 'γ_3', true);
  d.touchSegment('w_1', 'V_11', 'V_12');
  d.touchSegment('w_1', 'V_21', 'V_22');
  d.touchSegment('w_2', 'V_21', 'V_22');
  d.touchSegment('w_2', 'V_31', 'V_32');
  d.touchSegment('w_3', 'V_12', 'V_13');
  d.touchSegment('w_3', 'V_22', 'V_23');
});
