import { expect } from 'vitest';
import { check } from './regional-geometry';

check('irantst-2022-p3', (d) => {
  d.incenter('I', 'A', 'B', 'C');
  d.ordered('C', 'D', 'B');
  d.ordered('C', 'E', 'A');
  d.onCircle('w', 'D', 'E', 'K');
  d.tangentSides(d.circle('w'), ['A', 'B', 'C']);
  d.midpoint('B', 'D', 'X');
  expect(d.sameSide('B', 'C', 'A', 'J')).toBe(false);
  expect(d.sameSide('A', 'B', 'C', 'J')).toBe(true);
  expect(d.sameSide('A', 'C', 'B', 'J')).toBe(true);
  d.tangent('v', 'B', 'C');
  d.tangent('v', 'A', 'B');
  d.tangent('v', 'A', 'C');
  d.tangent('v', 'D', 'E');
  d.onCircle('v', 'Z');
  d.collinear('D', 'E', 'Z');
  d.perpendicular('J', 'Z', 'D', 'E');
  d.onCircle('u', 'X', 'Z', 'E', 'K');
  d.collinear('B', 'K', 'T');
  d.collinear('A', 'Z', 'T');
  d.onCircle('w', 'T');
});

check('irantst-2022-p4', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.cyclicOrder('w', 'A', 'B', 'C', 'D');
  d.equidistant('O', 'A', 'B', 'C', 'D');
  d.ordered('A', 'P', 'C');
  d.ordered('B', 'P', 'D');
  d.midpoint('M', 'A', 'D');
  d.midpoint('N', 'B', 'C');
  d.onCircle('w_1', 'A', 'D', 'P', 'E');
  d.onCircle('w_2', 'B', 'C', 'P', 'F');
  d.onCircle('w_3', 'O', 'M', 'N', 'E', 'F');
  expect(d.sameSide('A', 'D', 'P', 'E')).toBe(false);
  expect(d.sameSide('B', 'C', 'P', 'F')).toBe(false);
  d.equal('O', 'E', 'O', 'F');
});

check('irantst-2022-p8', (d) => {
  d.smaller('A', 'B', 'A', 'C');
  d.incenter('I', 'A', 'B', 'C');
  d.ordered('B', 'E', 'C');
  expect(d.sameSide('B', 'C', 'A', 'J')).toBe(false);
  expect(d.sameSide('A', 'B', 'C', 'J')).toBe(true);
  expect(d.sameSide('A', 'C', 'B', 'J')).toBe(true);
  d.perpendicular('J', 'E', 'B', 'C');
  const r = d.segmentDistance('J', 'A', 'B');
  expect(d.length('J', 'E')).toBeCloseTo(r, 8);
  expect(d.segmentDistance('J', 'A', 'C')).toBeCloseTo(r, 8);
  d.perpendicular('A', 'F', 'A', 'I');
  expect(d.sameSide('A', 'I', 'E', 'F')).toBe(true);
  d.equalAngles('A', 'I', 'F', 'A', 'E', 'B');
  d.collinear('B', 'C', 'Q');
  d.perpendicular('A', 'I', 'I', 'Q');
  d.onCircle('w_b', 'B');
  d.tangent('w_b', 'A', 'B');
  d.tangent('w_b', 'F', 'Q');
  d.onCircle('w_c', 'C');
  d.tangent('w_c', 'A', 'C');
  d.tangent('w_c', 'F', 'Q');
  expect(d.sameSide('A', 'B', 'C', 'U')).toBe(true);
  expect(d.sameSide('A', 'C', 'B', 'V')).toBe(true);
  d.onCircle('w', 'A', 'B', 'C', 'M');
  expect(d.sameSide('B', 'C', 'A', 'M')).toBe(false);
  d.equal('M', 'B', 'M', 'C');
  expect(d.length('M', 'U') ** 2 - d.circle('w_b').radius ** 2).toBeCloseTo(
    d.length('M', 'V') ** 2 - d.circle('w_c').radius ** 2,
    7,
  );
});

check('irantst-2023-p2', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.cyclicOrder('w', 'A', 'B', 'C', 'D');
  d.equidistant('O', 'A', 'B', 'C', 'D');
  d.collinear('A', 'D', 'E');
  d.collinear('B', 'C', 'E');
  d.ordered('A', 'F', 'C');
  d.ordered('B', 'F', 'D');
  d.tangent('u', 'A', 'C');
  d.tangent('u', 'B', 'D');
  d.onCircle('u', 'Q', 'P');
  expect(2 * d.circle('u').radius).toBeCloseTo(d.length('Q', 'P'), 8);
  d.midpoint('U', 'P', 'Q');
  d.orthocenter('F', 'Q', 'E', 'P');
  d.collinear('E', 'O', 'U');
});

check('irantst-2023-p6', (d) => {
  d.acute('A', 'B', 'C');
  d.orthocenter('H', 'A', 'B', 'C');
  d.convex(['B', 'H', 'C'], 'P');
  d.degrees('H', 'P', 'C', 3 * d.angle('H', 'B', 'C'));
  d.degrees('H', 'P', 'B', 3 * d.angle('H', 'C', 'B'));
  d.reflection('X', 'P', 'B', 'H');
  d.reflection('Y', 'P', 'C', 'H');
  d.equidistant('S', 'A', 'X', 'Y');
  d.equalAngles('C', 'A', 'P', 'B', 'A', 'S');
});

check('irantst-2023-p10', (d) => {
  d.onLine('l', 'A');
  d.onLine('l', 'X');
  d.onCircle('w_b', 'A', 'X', 'Y');
  d.onCircle('w_c', 'A', 'X', 'Z');
  d.tangent('w_b', 'A', 'B');
  d.tangent('w_c', 'A', 'C');
  d.tangent('w_b', 'B', 'Y');
  d.tangent('w_c', 'C', 'Z');
  d.onCircle('u', 'Z', 'X', 'Y');
});

check('irantst-2024-p2', (d) => {
  d.degrees('B', 'A', 'C', 90);
  expect(d.length('A', 'C')).toBeCloseTo(2 * d.length('A', 'B'), 8);
  d.midpoint('M', 'B', 'C');
  d.incenter('I', 'A', 'B', 'C');
  d.collinear('B', 'I', 'H');
  d.collinear('A', 'C', 'K');
  d.collinear('M', 'H', 'K');
  d.perpendicular('M', 'H', 'B', 'I');
  d.onCircle('w', 'A', 'B', 'C', 'F', 'S');
  d.collinear('I', 'K', 'F');
  expect(d.length('I', 'K') + d.length('I', 'F')).toBeGreaterThan(d.length('K', 'F') + 1e-7);
  d.collinear('F', 'H', 'S');
  d.tangentSides(d.circle('u'), ['A', 'B', 'C']);
  d.tangent('u', 'S', 'M');
});

check('irantst-2024-p7', (d) => {
  d.equal('A', 'B', "C'", "B'");
  d.equal('B', 'C', "B'", 'A');
  d.equal('C', 'A', 'A', "C'");
  expect(d.side('A', 'B', 'C') * d.side("C'", "B'", 'A')).toBeGreaterThan(0);
  d.midpoint('M', 'A', 'B');
  d.ordered('C', "B'", 'M');
  d.onCircle('u', 'B', 'M', 'C', 'F');
  expect(d.sameSide('M', 'C', 'B', 'F')).toBe(false);
  d.degrees('F', "B'", 'A', 90);
  expect(d.angle("C'", 'C', "B'")).not.toBeCloseTo(90, 6);
  d.equalAngles("B'", "C'", 'C', 'C', 'A', 'F');
});

check('irantst-2024-p12', (d) => {
  expect(d.angle('B', 'A', 'C')).toBeGreaterThan(90);
  d.collinear('A', 'E', 'C');
  d.collinear('A', 'F', 'B');
  d.perpendicular('B', 'E', 'A', 'C');
  d.perpendicular('C', 'F', 'A', 'B');
  d.onCircle('w', 'A', 'B', 'C', 'G');
  expect(d.sameSide('B', 'C', 'A', 'G')).toBe(true);
  d.tangent('w', 'B', 'K');
  d.tangent('w', 'C', 'L');
  d.collinear('E', 'F', 'K');
  d.collinear('E', 'F', 'L');
  d.degrees('C', 'L', 'B', 135);
  d.ordered('B', 'R', 'K');
  d.equal('K', 'R', 'K', 'L');
  d.ordered('B', 'K', 'S');
  d.degrees('B', 'L', 'S', 135);
  d.onCircle('u', 'R', 'S');
  expect(2 * d.circle('u').radius).toBeCloseTo(d.length('R', 'S'), 8);
  d.contacts('u', 'w');
});
