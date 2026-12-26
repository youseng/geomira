import { expect } from 'vitest';
import { check } from './regional-geometry';

check('igo-2024-e2', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.lengthIs('A', 'B', 20);
  d.lengthIs('B', 'C', 20);
  d.lengthIs('C', 'D', 20);
  d.lengthIs('D', 'A', 20);
  d.perpendicular('A', 'B', 'B', 'C');
  d.midpoint('M', 'A', 'B');
  d.ordered('B', 'X', 'C');
  d.ordered('C', 'Y', 'D');
  d.ordered('D', 'Z', 'A');
  d.equalAngles('A', 'X', 'B', 'C', 'X', 'Y');
  d.equalAngles('X', 'Y', 'C', 'D', 'Y', 'Z');
  d.equalAngles('Y', 'Z', 'D', 'A', 'Z', 'M');
});

check('igo-2024-e3', (d) => {
  d.convex(['A', 'B', 'C', 'D'], 'T');
  d.smaller('A', 'D', 'B', 'C');
  d.ordered('A', 'S', 'T');
  d.equal('D', 'T', 'B', 'C');
  d.perpendicular('T', 'S', 'S', 'D');
  expect(d.angle('D', 'T', 'A') + d.angle('T', 'A', 'B') + d.angle('A', 'B', 'C')).toBeCloseTo(
    180,
    8,
  );
  expect(d.length('A', 'B') + d.length('S', 'T')).toBeGreaterThanOrEqual(
    d.length('C', 'D') + d.length('A', 'S'),
  );
});

check('igo-2024-e5', (d) => {
  d.acute('A', 'B', 'C');
  d.cyclicOrder('ω', 'A', 'B', 'Y', 'Z', 'C');
  expect(d.sameSide('B', 'C', 'A', 'Y')).toBe(false);
  expect(d.sameSide('B', 'C', 'A', 'Z')).toBe(false);
  expect(d.sameSide('Y', 'Z', 'A', 'X')).toBe(true);
  d.equalAngles('A', 'B', 'C', 'X', 'Y', 'Z');
  d.equalAngles('A', 'C', 'B', 'X', 'Z', 'Y');
  d.collinear('X', 'Y', 'E');
  d.collinear('X', 'Z', 'F');
  d.collinear('A', 'B', 'E');
  d.collinear('A', 'C', 'F');
  d.collinear('B', 'Y', 'K');
  d.collinear('C', 'Z', 'K');
  d.onCircle('u', 'A', 'E', 'F');
  d.onCircle('v', 'K', 'B', 'C');
});

check('igo-2024-i1', (d) => {
  d.onCircle('ω_1', 'B', 'D', 'C', 'F', 'H');
  d.onCircle('ω_2', 'A', 'D', 'C', 'E', 'G', 'I');
  d.equidistant('A', 'B', 'D', 'C', 'F', 'H');
  d.equidistant('B', 'A', 'D', 'C', 'E', 'G', 'I');
  d.ordered('C', 'B', 'E');
  d.ordered('F', 'A', 'E');
  d.ordered('F', 'C', 'G');
  d.ordered('H', 'A', 'G');
  d.ordered('H', 'D', 'I');
  d.degrees('I', 'B', 'E', 15);
});

check('igo-2024-i2', (d) => {
  d.convex(['A', 'B', 'C', 'D', 'E']);
  d.ordered('C', 'X', 'Y', 'D');
  for (const [p, q, r] of [
    ['A', 'B', 'X'],
    ['A', 'X', 'Y'],
    ['A', 'Y', 'E'],
    ['Y', 'E', 'D'],
  ] as const) {
    d.equalAngles(p, q, r, 'X', 'C', 'B');
    d.equalAngles(q, r, p, 'C', 'B', 'X');
  }
  d.onCircle('u', 'A', 'C', 'D');
  d.onCircle('v', 'A', 'X', 'Y');
  d.contacts('u', 'v', true);
});

check('igo-2024-i3', (d) => {
  d.acute('A', 'B', 'C');
  d.ordered('B', 'D', 'C');
  d.ordered('A', 'J', 'C');
  expect(d.angle('B', 'A', 'D')).toBeCloseTo(2 * d.angle('A', 'D', 'J'), 8);
  d.onCircle('ω', 'C', 'D', 'J', 'P');
  d.collinear('A', 'D', 'P');
  d.ordered('A', 'Q', 'B');
  d.perpendicular('J', 'Q', 'A', 'B');
  d.equal('J', 'P', 'J', 'Q');
  d.onLine('h', 'A');
  d.touches('ω', 'h');
  const v = d.line('h').d;
  const u = d.vector('D', 'J');
  expect(v.x * u.x + v.y * u.y).toBeCloseTo(0, 8);
});

check('igo-2024-i5', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.parallel('A', 'B', 'C', 'D');
  d.ordered('A', 'P', 'C');
  d.ordered('B', 'P', 'D');
  d.incenter('I', 'P', 'D', 'C');
  d.reflection('U', 'A', 'I', 'D');
  d.reflection('V', 'B', 'I', 'C');
  d.collinear('U', 'D', "D'");
  d.collinear('V', 'C', "C'");
  d.onCircle('u', 'A', 'P', 'D', "D'", 'X');
  d.onCircle('v', 'B', 'P', 'C', "C'", 'Y');
  d.collinear("C'", 'A', 'Y');
  d.collinear("D'", 'C', 'X');
  d.collinear('P', 'X', 'Y');
});

check('igo-2024-a1', (d) => {
  d.equal('A', 'B', 'B', 'C');
  d.equal('B', 'C', 'C', 'A');
  d.equal('X', 'Y', 'Y', 'Z');
  d.equal('Y', 'Z', 'Z', 'X');
  d.ordered('A', 'X', 'Z');
  d.ordered('B', 'Y', 'X');
  d.ordered('C', 'Z', 'Y');
  d.equal('A', 'X', 'B', 'Y');
  d.equal('B', 'Y', 'C', 'Z');
  d.equal('B', 'X', 'C', 'Y');
  d.equal('C', 'Y', 'A', 'Z');
  for (const [a, b, c] of [
    ['A', 'B', 'X'],
    ['B', 'C', 'Y'],
    ['C', 'A', 'Z'],
    ['X', 'Y', 'Z'],
  ] as const) {
    expect(d.side(a, b, c)).toBeCloseTo(d.side('A', 'B', 'C') / 4, 8);
  }
  d.onCircle('u', 'X', 'Y', 'Z');
  d.tangentSides(d.circle('u'), ['A', 'B', 'C']);
});

check('igo-2024-a2', (d) => {
  d.cyclicOrder('ω', 'A', 'B', 'C', 'D');
  d.ordered('C', 'P', 'D');
  d.perpendicular('C', 'B', 'B', 'P');
  d.ordered('A', 'K', 'C');
  d.ordered('B', 'K', 'P');
  d.equidistant('A', 'K', 'P', 'D');
  d.collinear('A', 'H', 'C');
  d.perpendicular('B', 'H', 'A', 'C');
  d.perpendicular('A', 'P', 'P', 'H');
});

check('igo-2024-a3', (d) => {
  d.ordered('B', 'D', 'C');
  d.perpendicular('A', 'D', 'B', 'C');
  d.incenter('I', 'A', 'B', 'C');
  for (const [p, a, b, c] of [
    ['I_A', 'A', 'B', 'C'],
    ['I_C', 'C', 'A', 'B'],
  ] as const) {
    expect(d.sameSide(b, c, p, a)).toBe(false);
    expect(d.sameSide(a, b, p, c)).toBe(true);
    expect(d.sameSide(a, c, p, b)).toBe(true);
    expect(d.segmentDistance(p, a, b)).toBeCloseTo(d.segmentDistance(p, a, c), 8);
    expect(d.segmentDistance(p, a, b)).toBeCloseTo(d.segmentDistance(p, b, c), 8);
  }
  d.onCircle('u', 'B', 'D', 'I_C', 'P', 'Q');
  d.collinear('B', 'I', 'P');
  d.collinear('D', 'I_A', 'Q');
  d.equal('A', 'P', 'A', 'Q');
});

check('igo-2024-a4', (d) => {
  d.acute('A', 'B', 'C');
  d.convex(['A', 'B', 'C'], 'P');
  d.perpendicular('B', 'P', 'P', 'C');
  d.equalAngles('B', 'A', 'P', 'P', 'A', 'C');
  d.ordered('B', 'D', 'C');
  d.perpendicular('P', 'D', 'B', 'C');
  d.incenter('M', 'A', 'B', 'D');
  d.incenter('N', 'A', 'D', 'C');
  d.cyclic('B', 'M', 'N', 'C');
});

check('igo-2024-a5', (d) => {
  d.cyclicOrder('ω', 'A', 'B', 'C', 'D');
  d.onCircle('ω', 'M');
  d.ordered('A', 'E', 'C');
  d.collinear('A', 'M', 'P');
  d.collinear('B', 'D', 'P');
  d.collinear('E', 'P', 'R');
  d.collinear('E', 'P', 'Q');
  d.collinear('A', 'B', 'R');
  d.collinear('A', 'D', 'Q');
  d.collinear('B', 'Q', 'S');
  d.collinear('D', 'R', 'S');
  d.collinear('M', 'S', 'T');
  d.collinear('A', 'C', 'T');
  d.onCircle('v', 'C', 'M', 'T');
});
