import { expect } from 'vitest';
import { check } from './shortlist-geometry';

check('ISL 2014 G1', (d) => {
  d.acute('A', 'B', 'C');
  d.ordered('B', 'P', 'C');
  d.ordered('B', 'Q', 'C');
  expect(d.angle('P', 'A', 'B')).toBeCloseTo(d.angle('A', 'C', 'B'), 7);
  expect(d.angle('Q', 'A', 'C')).toBeCloseTo(d.angle('C', 'B', 'A'), 7);
  d.midpoint('P', 'A', 'M');
  d.midpoint('Q', 'A', 'N');
});

check('ISL 2014 G2', (d) => {
  d.ordered('B', 'K', 'C');
  d.ordered('C', 'L', 'A');
  d.ordered('A', 'M', 'B');
  d.ordered('A', 'X', 'K');
  d.ordered('B', 'X', 'L');
  d.ordered('C', 'X', 'M');
  d.tangent('u', 'A', 'L');
  d.tangent('u', 'L', 'M');
  d.tangent('u', 'M', 'A');
  d.tangent('v', 'B', 'M');
  d.tangent('v', 'M', 'K');
  d.tangent('v', 'K', 'B');
  d.tangent('z', 'C', 'K');
  d.tangent('z', 'K', 'L');
  d.tangent('z', 'L', 'C');
});

check('ISL 2014 G3', (d) => {
  d.acute('A', 'B', 'C');
  expect(d.length('A', 'B')).toBeGreaterThan(d.length('B', 'C'));
  d.onCircle('Ω', 'M');
  expect(d.angle('A', 'B', 'M')).toBeCloseTo(d.angle('M', 'B', 'C'), 7);
  expect(d.angle('A', 'O', 'P')).toBeCloseTo(d.angle('P', 'O', 'B'), 7);
  expect(d.angle('B', 'O', 'Q')).toBeCloseTo(d.angle('Q', 'O', 'C'), 7);
  expect(d.length('B', 'R')).toBeCloseTo(d.length('M', 'R'), 7);
  d.onCircle('Γ', 'P', 'Q');
  d.collinear('P', 'Q', 'R');
});

check('ISL 2014 G4', (d) => {
  d.onCircle('Γ', 'A', 'B', 'C', 'P');
  d.ordered('C', 'M', 'P');
  expect(d.length('C', 'M') / d.length('C', 'P')).toBeCloseTo(2 / 5, 7);
  d.onCircle('u', 'Q');
  d.onCircle('v', 'Q');
});

check('ISL 2014 G5', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.perpendicular('A', 'B', 'B', 'C');
  d.perpendicular('A', 'D', 'C', 'D');
  d.perpendicular('A', 'H', 'B', 'D');
  d.collinear('B', 'H', 'D');
  d.ordered('A', 'S', 'B');
  d.ordered('A', 'T', 'D');
  d.convex(['S', 'C', 'T'], 'H');
  expect(d.angle('S', 'H', 'C') - d.angle('B', 'S', 'C')).toBeCloseTo(90, 7);
  expect(d.angle('T', 'H', 'C') - d.angle('D', 'T', 'C')).toBeCloseTo(90, 7);
});

check('ISL 2014 G6', (d) => {
  d.acute('A', 'B', 'C');
  d.ordered('A', 'E_1', 'C');
  d.ordered('A', 'F_1', 'B');
  d.ordered('A', 'E_2', 'C');
  d.ordered('A', 'F_2', 'B');
  d.midpoint('M_1', 'E_1', 'F_1');
  d.midpoint('M_2', 'E_2', 'F_2');
  expect(d.length('K_1', 'E_1')).toBeCloseTo(d.length('K_1', 'F_1'), 7);
  expect(d.length('K_2', 'E_2')).toBeCloseTo(d.length('K_2', 'F_2'), 7);
  expect(d.length('S_1', 'M_1')).toBeCloseTo(d.length('S_1', 'K_1'), 7);
  expect(d.length('T_1', 'M_1')).toBeCloseTo(d.length('T_1', 'K_1'), 7);
  expect(d.length('S_2', 'M_2')).toBeCloseTo(d.length('S_2', 'K_2'), 7);
  expect(d.length('T_2', 'M_2')).toBeCloseTo(d.length('T_2', 'K_2'), 7);
  d.onCircle('w_1', 'K_1');
  d.onCircle('w_2', 'K_2');
});

check('ISL 2014 G7', (d) => {
  d.ordered('B', 'U', 'C');
  d.onCircle('Ω', 'V');
  expect(d.sameSide('B', 'C', 'A', 'V')).toBe(false);
  d.perpendicular('U', 'V', 'C', 'I');
  d.collinear('U', 'I', 'V');
  d.collinear('A', 'V', 'X');
  d.collinear('A', 'B', 'Y');
  d.collinear('I', 'X', 'Y');
  d.parallel('U', 'X', 'A', 'I');
  d.parallel('V', 'Y', 'A', 'I');
  d.midpoint('W', 'A', 'X');
  d.midpoint('Z', 'B', 'C');
});
