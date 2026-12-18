import { expect } from 'vitest';
import { check } from './shortlist-geometry';

check('ISL 2008 G1', (d) => {
  d.acute('A', 'B', 'C');
  d.orthocenter('H', 'A', 'B', 'C');
  d.midpoint('A_0', 'B', 'C');
  d.midpoint('B_0', 'C', 'A');
  d.midpoint('C_0', 'A', 'B');
  d.onCircle('ω_a', 'H', 'A_1', 'A_2');
  d.onCircle('ω_b', 'H', 'B_1', 'B_2');
  d.onCircle('ω_c', 'H', 'C_1', 'C_2');
  d.collinear('B', 'C', 'A_1');
  d.collinear('B', 'C', 'A_2');
  d.collinear('C', 'A', 'B_1');
  d.collinear('C', 'A', 'B_2');
  d.collinear('A', 'B', 'C_1');
  d.collinear('A', 'B', 'C_2');
});

check('ISL 2008 G2', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.parallel('A', 'B', 'C', 'D');
  d.ordered('E', 'B', 'C');
  d.ordered('A', 'F', 'D');
  expect(d.angle('D', 'A', 'E')).toBeCloseTo(d.angle('C', 'B', 'F'), 7);
  d.collinear('C', 'D', 'I');
  d.collinear('E', 'F', 'I');
  d.collinear('A', 'B', 'J');
  d.collinear('E', 'F', 'J');
  d.midpoint('K', 'E', 'F');
  d.onCircle('u', 'A', 'B', 'K');
  d.onCircle('v', 'C', 'D', 'J');
});

check('ISL 2008 G3', (d) => {
  d.convex(['A', 'B', 'C', 'D'], 'P');
  d.convex(['A', 'B', 'C', 'D'], 'Q');
  d.ordered('P', 'E', 'Q');
  d.convex(['P', 'Q', 'D', 'A']);
  d.convex(['Q', 'P', 'B', 'C']);
  d.cyclic('P', 'Q', 'D', 'A');
  d.cyclic('Q', 'P', 'B', 'C');
  expect(d.angle('P', 'A', 'E')).toBeCloseTo(d.angle('Q', 'D', 'E'), 7);
  expect(d.angle('P', 'B', 'E')).toBeCloseTo(d.angle('Q', 'C', 'E'), 7);
});

check('ISL 2008 G4', (d) => {
  d.acute('A', 'B', 'C');
  d.perpendicular('B', 'E', 'A', 'C');
  d.perpendicular('C', 'F', 'A', 'B');
  d.ordered('C', 'E', 'A');
  d.ordered('A', 'F', 'B');
  d.ordered('C', 'B', 'Q');
  d.collinear('B', 'C', 'P');
  d.onCircle('u', 'A', 'F');
  d.onCircle('v', 'A', 'F');
  d.tangent('u', 'P', 'B');
  d.onCircle('u', 'P');
  d.tangent('v', 'Q', 'B');
  d.onCircle('v', 'Q');
});

check('ISL 2008 G6', (d) => {
  d.convex(['A', 'B', 'C', 'D'], 'P');
  expect(d.angle('P', 'A', 'B') + d.angle('P', 'D', 'C')).toBeCloseTo(90, 7);
  expect(d.angle('P', 'B', 'C') + d.angle('P', 'A', 'D')).toBeCloseTo(90, 7);
  expect(d.angle('P', 'C', 'D') + d.angle('P', 'B', 'A')).toBeCloseTo(90, 7);
  expect(d.angle('P', 'D', 'A') + d.angle('P', 'C', 'B')).toBeCloseTo(90, 7);
  d.perpendicular('A', 'C', 'B', 'D');
});

check('ISL 2008 G7', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  expect(d.length('A', 'B')).toBeGreaterThan(d.length('B', 'C'));
  d.tangent('ω', 'A', 'B');
  d.tangent('ω', 'B', 'C');
  d.tangent('ω', 'C', 'D');
  d.tangent('ω', 'D', 'A');
  d.tangent('ω_1', 'A', 'B');
  d.tangent('ω_1', 'B', 'C');
  d.tangent('ω_1', 'C', 'A');
  d.tangent('ω_2', 'A', 'D');
  d.tangent('ω_2', 'D', 'C');
  d.tangent('ω_2', 'C', 'A');
  d.touches('ω_1', 'l');
  d.touches('ω_1', 'm');
  d.touches('ω_2', 'l');
  d.touches('ω_2', 'm');
  d.onLine('l', 'X');
  d.onLine('m', 'X');
});
