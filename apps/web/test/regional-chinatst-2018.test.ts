import { expect } from 'vitest';
import { check } from './regional-geometry';

check('chinatst-2018-p3', (d) => {
  d.convex(['A', 'B', 'C']);
  d.ordered('A', 'D', 'B');
  d.ordered('A', 'E', 'C');
  d.onCircle('ω', 'D', 'E', 'L');
  d.equidistant('O', 'D', 'E', 'L');
  d.tangent('ω', 'A', 'B');
  d.tangent('ω', 'A', 'C');
  expect(d.length('B', 'D') + d.length('C', 'E')).toBeLessThan(d.length('B', 'C'));
  d.ordered('B', 'F', 'G', 'C');
  d.equal('B', 'F', 'B', 'D');
  d.equal('C', 'G', 'C', 'E');
  d.collinear('D', 'G', 'K');
  d.collinear('E', 'F', 'K');
  expect(d.sameSide('D', 'E', 'A', 'L')).toBe(true);
  expect(d.sameSide('D', 'E', 'O', 'L')).toBe(false);
  d.perpendicular('O', 'L', 'B', 'C');
  d.incenter('I', 'A', 'B', 'C');
  d.collinear('K', 'I', 'L');
});

check('chinatst-2018-p7', (d) => {
  d.convex(['A', 'B', 'C']);
  d.ordered('B', 'D', 'C');
  d.ordered('C', 'E', 'A');
  d.ordered('A', 'F', 'B');
  d.equal('B', 'D', 'C', 'E');
  d.equal('C', 'D', 'B', 'F');
  d.onCircle('u', 'B', 'D', 'F', 'P');
  d.onCircle('v', 'C', 'D', 'E', 'P');
  expect(d.length('P', 'D')).toBeGreaterThan(0.01);
});

check('chinatst-2018-p13', (d) => {
  d.onCircle('ω_1', 'A', 'X', 'P');
  d.onCircle('ω_2', 'B', 'Y', 'Q');
  d.equidistant('O_1', 'A', 'X', 'P');
  d.equidistant('O_2', 'B', 'Y', 'Q');
  d.smaller('O_1', 'A', 'O_2', 'B');
  expect(d.length('O_1', 'O_2')).toBeGreaterThan(d.length('O_1', 'A') + d.length('O_2', 'B'));
  expect(d.sameSide('A', 'B', 'O_1', 'O_2')).toBe(false);
  expect(d.sameSide('X', 'Y', 'O_1', 'O_2')).toBe(false);
  d.perpendicular('O_1', 'A', 'A', 'B');
  d.perpendicular('O_2', 'B', 'A', 'B');
  d.perpendicular('O_1', 'X', 'X', 'Y');
  d.perpendicular('O_2', 'Y', 'X', 'Y');
  d.onCircle('u', 'A', 'B', 'P', 'Q');
  d.perpendicular('A', 'P', 'B', 'P');
  d.perpendicular('A', 'Q', 'B', 'Q');
  expect(d.angle('A', 'O_1', 'P') + d.angle('B', 'O_2', 'Q')).toBeCloseTo(180, 7);
});

check('chinatst-2018-p17', (d) => {
  expect(d.angle('B', 'A', 'C')).toBeGreaterThan(90);
  d.onCircle('ω', 'A', 'B', 'C');
  d.equidistant('O', 'A', 'B', 'C');
  d.collinear('P', 'A', 'Q');
  d.perpendicular('O', 'A', 'P', 'Q');
  d.perpendicular('O', 'B', 'B', 'P');
  d.perpendicular('O', 'C', 'C', 'Q');
  d.collinear('B', 'C', 'D');
  d.collinear('B', 'C', 'E');
  d.perpendicular('P', 'D', 'B', 'C');
  d.perpendicular('Q', 'E', 'B', 'C');
  d.ordered('P', 'F', 'Q');
  d.ordered('P', 'G', 'Q');
  d.cyclic('A', 'F', 'B', 'E');
  d.cyclic('A', 'G', 'C', 'D');
  d.midpoint('M', 'D', 'E');
  d.collinear('D', 'F', 'X');
  d.collinear('O', 'M', 'X');
  d.collinear('E', 'G', 'X');
});

check('chinatst-2018-p21', (d) => {
  d.convex(['A', 'B', 'C']);
  d.equal('A', 'B', 'A', 'C');
  d.ordered('B', 'D', 'C');
  d.ordered('A', 'E', 'C');
  d.ordered('A', 'F', 'B');
  d.parallel('D', 'E', 'A', 'B');
  d.parallel('D', 'F', 'A', 'C');
  d.onCircle('ω_1', 'A', 'B', 'C', 'G', 'L');
  d.onCircle('ω_2', 'A', 'E', 'F', 'G', 'K', 'M');
  d.collinear('D', 'E', 'K');
  d.perpendicular('L', 'G', 'K', 'G');
  d.perpendicular('M', 'G', 'C', 'G');
  d.equidistant('P', 'D', 'G', 'L');
  d.equidistant('Q', 'D', 'G', 'M');
  d.cyclic('A', 'G', 'P', 'Q');
});
