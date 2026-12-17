import { expect } from 'vitest';
import { check } from './shortlist-geometry';

check('ISL 2013 G1', (d) => {
  d.acute('A', 'B', 'C');
  d.orthocenter('H', 'A', 'B', 'C');
  d.ordered('B', 'W', 'C');
  d.ordered('C', 'M', 'A');
  d.ordered('A', 'N', 'B');
  d.perpendicular('B', 'M', 'A', 'C');
  d.perpendicular('C', 'N', 'A', 'B');
  d.onCircle('ω_1', 'X');
  d.onCircle('ω_2', 'Y');
  expect(d.length('W', 'X')).toBeCloseTo(2 * d.circle('ω_1').radius, 7);
  expect(d.length('W', 'Y')).toBeCloseTo(2 * d.circle('ω_2').radius, 7);
});

check('ISL 2013 G2', (d) => {
  d.midpoint('M', 'A', 'B');
  d.midpoint('N', 'A', 'C');
  expect(d.sameSide('B', 'C', 'A', 'T')).toBe(false);
  d.onCircle('ω', 'T');
  expect(d.length('T', 'B')).toBeCloseTo(d.length('T', 'C'), 7);
  expect(d.length('X', 'A')).toBeCloseTo(d.length('X', 'C'), 7);
  expect(d.length('Y', 'A')).toBeCloseTo(d.length('Y', 'B'), 7);
  d.convex(['A', 'B', 'C'], 'X');
  d.convex(['A', 'B', 'C'], 'Y');
  d.onCircle('u', 'X');
  d.onCircle('v', 'Y');
  d.collinear('M', 'N', 'K');
  d.collinear('X', 'Y', 'K');
});

check('ISL 2013 G3', (d) => {
  d.ordered('B', 'D', 'C');
  d.ordered('A', 'E', 'C');
  d.ordered('A', 'P', 'E');
  d.ordered('E', 'Q', 'D');
  d.ordered('D', 'R', 'B');
  d.ordered('B', 'S', 'A');
  expect(d.angle('B', 'A', 'D')).toBeCloseTo(d.angle('D', 'A', 'C'), 7);
  expect(d.angle('A', 'B', 'E')).toBeCloseTo(d.angle('E', 'B', 'C'), 7);
  expect(d.length('P', 'Q')).toBeCloseTo(d.length('Q', 'R'), 7);
  expect(d.length('Q', 'R')).toBeCloseTo(d.length('R', 'S'), 7);
  expect(d.length('R', 'S')).toBeCloseTo(d.length('S', 'P'), 7);
  d.convex(['P', 'Q', 'R', 'S']);
});

check('ISL 2013 G4', (d) => {
  expect(d.angle('A', 'B', 'C')).toBeGreaterThan(d.angle('A', 'C', 'B'));
  d.ordered('P', 'A', 'C');
  d.ordered('B', 'D', 'Q');
  d.collinear('A', 'C', 'Q');
  d.collinear('A', 'D', 'R');
  expect(d.angle('P', 'B', 'A')).toBeCloseTo(d.angle('A', 'C', 'B'), 7);
  expect(d.angle('Q', 'B', 'A')).toBeCloseTo(d.angle('A', 'C', 'B'), 7);
  expect(d.length('P', 'D')).toBeCloseTo(d.length('P', 'B'), 7);
  d.onCircle('w', 'R');
});

check('ISL 2013 G5', (d) => {
  d.convex(['A', 'B', 'C', 'D', 'E', 'F']);
  expect(d.length('A', 'B')).toBeCloseTo(d.length('D', 'E'), 7);
  expect(d.length('B', 'C')).toBeCloseTo(d.length('E', 'F'), 7);
  expect(d.length('C', 'D')).toBeCloseTo(d.length('F', 'A'), 7);
  expect(d.angle('F', 'A', 'B') - d.angle('C', 'D', 'E')).toBeCloseTo(
    d.angle('B', 'C', 'D') - d.angle('E', 'F', 'A'),
    7,
  );
  expect(d.angle('F', 'A', 'B') - d.angle('C', 'D', 'E')).toBeCloseTo(
    d.angle('D', 'E', 'F') - d.angle('A', 'B', 'C'),
    7,
  );
});

check('ISL 2013 G6', (d) => {
  d.ordered('B', 'A_1', 'C');
  d.ordered('C', 'B_1', 'A');
  d.ordered('A', 'C_1', 'B');
  d.equidistant('K', 'A_1', 'B_1', 'C_1');
  d.onCircle('w', 'K');
});
