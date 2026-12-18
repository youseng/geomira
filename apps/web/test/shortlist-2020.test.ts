import { expect } from 'vitest';
import { check } from './shortlist-geometry';

check('ISL 2020 G1', (d) => {
  expect(d.length('C', 'A')).toBeCloseTo(d.length('C', 'B'), 7);
  expect(d.length('E', 'P')).toBeCloseTo(d.length('E', 'Q'), 7);
  d.ordered('A', 'D', 'B');
  d.ordered('B', 'P', 'C');
  d.ordered('C', 'Q', 'A');
  d.ordered('C', 'E', 'Q');
  expect(d.length('A', 'D')).toBeLessThan(d.length('D', 'B'));
  d.perpendicular('D', 'P', 'B', 'C');
  d.perpendicular('D', 'Q', 'C', 'A');
  d.onCircle('u', 'F');
  d.onCircle('v', 'F');
  d.collinear('P', 'E', 'F');
});

check('ISL 2020 G2', (d) => {
  d.convex(['A', 'B', 'C', 'D'], 'P');
  d.convex(['A', 'B', 'P'], 'Q');
  expect(d.angle('P', 'B', 'A')).toBeCloseTo(2 * d.angle('P', 'A', 'D'), 7);
  expect(d.angle('D', 'P', 'A')).toBeCloseTo(3 * d.angle('P', 'A', 'D'), 7);
  expect(d.angle('B', 'A', 'P')).toBeCloseTo(2 * d.angle('C', 'B', 'P'), 7);
  expect(d.angle('B', 'P', 'C')).toBeCloseTo(3 * d.angle('C', 'B', 'P'), 7);
  expect(d.angle('A', 'D', 'Q')).toBeCloseTo(d.angle('Q', 'D', 'P'), 7);
  expect(d.angle('P', 'C', 'Q')).toBeCloseTo(d.angle('Q', 'C', 'B'), 7);
});

check('ISL 2020 G3', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  expect(d.angle('A', 'B', 'C')).toBeGreaterThan(90);
  expect(d.angle('C', 'D', 'A')).toBeGreaterThan(90);
  expect(d.angle('D', 'A', 'B')).toBeCloseTo(d.angle('B', 'C', 'D'), 7);
  expect(d.length('B', 'A')).toBeCloseTo(d.length('B', 'E'), 7);
  expect(d.length('C', 'A')).toBeCloseTo(d.length('C', 'E'), 7);
  expect(d.length('C', 'A')).toBeCloseTo(d.length('C', 'F'), 7);
  expect(d.length('D', 'A')).toBeCloseTo(d.length('D', 'F'), 7);
  d.ordered('A', 'K', 'E');
  d.ordered('A', 'L', 'F');
  d.collinear('B', 'D', 'K');
  d.collinear('B', 'D', 'L');
});

check('ISL 2020 G4', (d) => {
  expect(d.circle('u_1').radius).toBeCloseTo(2, 7);
  expect(d.circle('u_2').radius).toBeCloseTo(1.8, 7);
  expect(d.circle('u_3').radius).toBeCloseTo(1.5, 7);
  expect(d.circle('u_4').radius).toBeCloseTo(1.4, 7);
  expect(d.circle('u_5').radius).toBeCloseTo(1.2, 7);
  expect(d.circle('u_6').radius).toBeCloseTo(1, 7);
  expect(d.circle('u_7').radius).toBeCloseTo(0.8, 7);
});

check('ISL 2020 G5', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.onCircle('w', 'A', 'B', 'C', 'D');
  d.ordered('A', 'K', 'B');
  d.ordered('B', 'L', 'C');
  d.ordered('C', 'M', 'D');
  d.ordered('D', 'N', 'A');
  d.parallel('K', 'L', 'A', 'C');
  d.parallel('L', 'M', 'B', 'D');
  expect(d.length('K', 'L')).toBeCloseTo(d.length('L', 'M'), 7);
  expect(d.length('L', 'M')).toBeCloseTo(d.length('M', 'N'), 7);
  expect(d.length('M', 'N')).toBeCloseTo(d.length('N', 'K'), 7);
  d.touches('ω_1', 'a');
  d.touches('ω_1', 'b');
  d.touches('ω_2', 'c');
  d.touches('ω_2', 'd');
  d.touches('ω_3', 'a');
  d.touches('ω_3', 'b');
  d.touches('ω_4', 'c');
  d.touches('ω_4', 'd');
});

check('ISL 2020 G6', (d) => {
  d.acute('A', 'B', 'C');
  expect(d.length('A', 'B')).toBeLessThan(d.length('A', 'C'));
  d.tangent('w', 'D', 'B');
  d.onCircle('w', 'D');
  d.collinear('A', 'D', 'E');
  d.collinear('A', 'D', 'F');
  d.collinear('B', 'I_A', 'E');
  d.collinear('C', 'I_A', 'F');
  d.onCircle('u', 'A', 'I', 'D');
  d.onCircle('v', 'I_A', 'E', 'F');
});

check('ISL 2020 G7', (d) => {
  d.acute('A', 'B', 'C');
  d.onCircle('w', 'P');
  d.onCircle('ω_A', 'A', 'D', 'P');
  d.onCircle('ω_B', 'B', 'E', 'P');
  d.onCircle('ω_C', 'C', 'F', 'P');
  expect(d.length('X', 'A')).toBeCloseTo(d.length('X', 'D'), 7);
  expect(d.length('X', 'B')).toBeCloseTo(d.length('X', 'E'), 7);
  expect(d.length('Y', 'B')).toBeCloseTo(d.length('Y', 'E'), 7);
  expect(d.length('Y', 'C')).toBeCloseTo(d.length('Y', 'F'), 7);
  expect(d.length('Z', 'C')).toBeCloseTo(d.length('Z', 'F'), 7);
  expect(d.length('Z', 'A')).toBeCloseTo(d.length('Z', 'D'), 7);
});

check('ISL 2020 G8', (d) => {
  d.acute('A', 'B', 'C');
  d.onCircle('Γ', 'P', 'Q');
  d.onCircle('ω_B', 'B', 'I', 'P', 'M');
  d.onCircle('ω_C', 'C', 'I', 'Q', 'N');
  d.collinear('U', 'I', 'V');
  d.collinear('P', 'M', 'X');
  d.collinear('Q', 'N', 'X');
  d.ordered('A', 'M', 'B');
  d.ordered('A', 'N', 'C');
  expect(d.sameSide('A', 'B', 'P', 'C')).toBe(false);
  expect(d.sameSide('A', 'C', 'Q', 'B')).toBe(false);
  d.tangent('ω_B', 'B', 'Y');
  d.onCircle('ω_B', 'B');
  d.tangent('ω_C', 'C', 'Y');
  d.onCircle('ω_C', 'C');
});
