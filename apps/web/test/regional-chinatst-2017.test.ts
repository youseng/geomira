import { expect } from 'vitest';
import { check } from './regional-geometry';

check('chinatst-2017-p5', (d) => {
  d.convex(['A', 'B', 'C']);
  d.midpoint('D', 'B', 'C');
  d.midpoint('E', 'C', 'A');
  d.midpoint('F', 'A', 'B');
  d.tangentSides(d.circle('u'), ['A', 'B', 'C']);
  for (const [a, b, c] of [
    ['A', 'B', 'C'],
    ['B', 'C', 'A'],
    ['C', 'A', 'B'],
  ] as const) {
    expect(d.length(a, b)).not.toBeCloseTo(d.length(a, c), 6);
  }
  d.tangent('u', 'D', 'X');
  d.tangent('u', 'E', 'Y');
  d.tangent('u', 'F', 'Z');
  d.collinear('E', 'F', 'X');
  d.collinear('F', 'D', 'Y');
  d.collinear('D', 'E', 'Z');
  expect(d.segmentDistance('X', 'B', 'C')).toBeGreaterThan(0.01);
  expect(d.segmentDistance('Y', 'C', 'A')).toBeGreaterThan(0.01);
  expect(d.segmentDistance('Z', 'A', 'B')).toBeGreaterThan(0.01);
  d.collinear('X', 'Y', 'Z');
});

check('chinatst-2017-p9', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.collinear('A', 'B', 'X');
  d.collinear('C', 'D', "X'");
  d.collinear('B', 'C', 'Y');
  d.collinear('D', 'A', "Y'");
  d.collinear('A', 'C', 'Z');
  d.collinear('B', 'D', "Z'");
  d.onLine('l', 'X');
  d.onLine('l', "Z'");
  d.ordered('X', 'Y', 'Z', "X'", "Y'", "Z'");
  d.onCircle('u', 'X', "X'", 'U', 'V');
  d.onCircle('v', 'Y', "Y'", 'U', 'V');
  d.onCircle('w', 'Z', "Z'", 'U', 'V');
  d.perpendicular('X', 'U', "X'", 'U');
  d.perpendicular('Y', 'U', "Y'", 'U');
  d.perpendicular('Z', 'U', "Z'", 'U');
  expect(d.length('U', 'V')).toBeGreaterThan(0.01);
});

check('chinatst-2017-p14', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  expect(d.angle('A', 'B', 'C') + d.angle('C', 'D', 'A')).not.toBeCloseTo(180, 6);
  d.ordered('B', 'P', 'C');
  d.ordered('B', 'Q', 'D');
  d.ordered('C', 'D', 'R');
  d.perpendicular('A', 'P', 'B', 'C');
  d.perpendicular('A', 'Q', 'B', 'D');
  d.perpendicular('A', 'R', 'C', 'D');
  d.ordered('A', 'X', 'C');
  d.ordered('B', 'Y', 'C');
  d.ordered('B', 'A', 'Z');
  d.perpendicular('D', 'X', 'A', 'C');
  d.perpendicular('D', 'Y', 'B', 'C');
  d.perpendicular('D', 'Z', 'A', 'B');
  d.orthocenter('H', 'A', 'B', 'D');
  d.onCircle('u', 'P', 'Q', 'R', 'U', 'V');
  d.onCircle('v', 'X', 'Y', 'Z', 'U', 'V');
  d.ordered('U', 'M', 'V');
  d.midpoint('M', 'B', 'H');
});

check('chinatst-2017-p20', (d) => {
  d.convex(['A', 'B', 'C']);
  expect(d.sameSide('B', 'C', 'A', 'J')).toBe(false);
  d.ordered('B', 'E', 'C');
  d.ordered('A', 'B', 'D');
  d.ordered('A', 'C', 'F');
  d.onCircle('ω', 'E', 'D', 'F', 'Z');
  d.midpoint('J', 'E', 'Z');
  d.perpendicular('J', 'E', 'B', 'C');
  d.perpendicular('J', 'D', 'A', 'B');
  d.perpendicular('J', 'F', 'A', 'C');
  d.ordered('D', 'B_1', 'F');
  d.ordered('D', 'C_1', 'F');
  d.perpendicular('B', 'B_1', 'B', 'C');
  d.perpendicular('C', 'C_1', 'B', 'C');
  d.collinear('Z', 'B_1', 'X');
  d.collinear('Z', 'C_1', 'Y');
  d.collinear('B', 'C', 'X');
  d.collinear('B', 'C', 'Y');
  d.collinear('E', 'Z', 'H');
  d.collinear('D', 'F', 'H');
  d.collinear('D', 'F', 'K');
  d.perpendicular('Z', 'K', 'F', 'D');
  d.orthocenter('H', 'X', 'Y', 'Z');
  d.cyclic('H', 'K', 'X', 'Y');
});

check('chinatst-2017-p28', (d) => {
  d.cyclicOrder('ω', 'A', 'B', 'C', 'D');
  d.convex(['A', 'B', 'C', 'D']);
  d.lengthIs('O', 'A', 1);
  d.equidistant('O', 'A', 'B', 'C', 'D');
  d.lengthIs('A', 'B', 1.35);
  d.ordered('A', 'P', 'C');
  d.ordered('B', 'P', 'D');
  d.equidistant('U', 'A', 'B', 'P');
  d.equidistant('V', 'B', 'C', 'P');
});
