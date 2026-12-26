import { expect } from 'vitest';
import { check } from './regional-geometry';

check('igo-2022-e1', (d) => {
  d.convex(['A', 'B', 'C', 'D', 'E'], 'X');
  d.convex(['A', 'B', 'C', 'D', 'E'], 'Y');
  d.convex(['A', 'B', 'C', 'D', 'E'], 'Z');
  // Each tick group in the printed figure has its own common length.
  d.equal('A', 'B', 'B', 'C');
  d.equal('A', 'B', 'C', 'D');
  d.equal('A', 'B', 'D', 'E');
  d.equal('A', 'B', 'A', 'X');
  d.equal('A', 'B', 'A', 'Z');
  d.equal('A', 'B', 'C', 'X');
  d.equal('A', 'B', 'C', 'Y');
  d.equal('A', 'B', 'E', 'Y');
  d.equal('A', 'B', 'E', 'Z');
  d.equal('B', 'X', 'X', 'Y');
  d.equal('B', 'X', 'Y', 'D');
  d.equal('B', 'X', 'X', 'Z');
  d.equal('B', 'X', 'Y', 'Z');
  d.smaller('B', 'X', 'A', 'B');
  d.smaller('A', 'B', 'A', 'E');
  expect(d.sameSide('X', 'Y', 'Z', 'C')).toBe(false);
  expect(d.sameSide('X', 'Z', 'A', 'Y')).toBe(false);
  expect(d.sameSide('Y', 'Z', 'E', 'X')).toBe(false);
});

check('igo-2022-e2', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.parallel('A', 'B', 'C', 'D');
  d.equal('A', 'D', 'B', 'C');
  d.ordered('B', 'E', 'C');
  d.ordered('D', 'F', 'A');
  d.ordered('F', 'M', 'N', 'E');
  d.equal('D', 'F', 'B', 'E');
  d.equal('F', 'M', 'N', 'E');
  d.collinear('A', 'K', 'B');
  d.collinear('C', 'L', 'D');
  d.perpendicular('M', 'K', 'A', 'B');
  d.perpendicular('N', 'L', 'C', 'D');
  d.convex(['E', 'K', 'F', 'L']);
});

check('igo-2022-e3', (d) => {
  d.convex(['A', 'B', 'C', 'D', 'E']);
  d.equal('A', 'B', 'B', 'C');
  d.equal('B', 'C', 'C', 'D');
  d.degrees('B', 'D', 'E', 30);
  d.degrees('E', 'A', 'C', 30);
  d.onLine('be', 'B');
  d.onLine('be', 'E');
  d.onLine('ce', 'C');
  d.onLine('ce', 'E');
});

check('igo-2022-e4', (d) => {
  d.ordered('B', 'D', 'C');
  d.equalAngles('B', 'A', 'D', 'D', 'A', 'C');
  d.tangentSides(d.circle('u'), ['A', 'B', 'C']);
  d.tangentSides(d.circle('v'), ['A', 'C', 'D']);
  d.contacts('u', 'v');
});

check('igo-2022-i1', (d) => {
  d.ordered('A', 'X', 'Y', 'B');
  d.perpendicular('A', 'D', 'A', 'B');
  d.onCircle('ω', 'Y', 'D', 'C');
  d.tangent('ω', 'A', 'D');
  d.tangent('ω', 'A', 'B');
  d.tangent('ω', 'B', 'C');
  expect(d.sameSide('A', 'B', 'D', 'C')).toBe(true);
  d.equal('A', 'X', 'B', 'Y');
  d.onLine('dx', 'D');
  d.onLine('dx', 'X');
  d.onLine('dy', 'D');
  d.onLine('dy', 'Y');
  d.onLine('dc', 'D');
  d.onLine('dc', 'C');
});

check('igo-2022-i2', (d) => {
  expect(d.circle('ω_1').radius).toBeCloseTo(d.circle('ω_2').radius, 8);
  d.onCircle('ω_1', 'E', 'X', 'C', 'B', 'P');
  d.onCircle('ω_2', 'E', 'X', 'D', 'A', 'Q');
  d.parallel('E', 'A', 'X', 'C');
  d.parallel('E', 'B', 'X', 'D');
  d.collinear('C', 'D', 'P');
  d.collinear('C', 'D', 'Q');
});

check('igo-2022-i3', (d) => {
  d.equidistant('O', 'A', 'B', 'C');
  d.ordered('A', 'M', 'C');
  d.ordered('B', 'N', 'C');
  expect(d.sameSide('M', 'N', 'C', 'P')).toBe(true);
  expect(d.sameSide('M', 'N', 'C', 'Q')).toBe(true);
  d.equalAngles('M', 'C', 'N', 'A', 'P', 'N');
  d.equalAngles('C', 'M', 'N', 'P', 'A', 'N');
  d.equalAngles('M', 'C', 'N', 'M', 'Q', 'B');
  d.equalAngles('C', 'M', 'N', 'Q', 'M', 'B');
});

check('igo-2022-i5', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.cyclicOrder('ω', 'A', 'B', 'C', 'D');
  d.equidistant('O', 'A', 'B', 'C', 'D');
  d.ordered('A', 'P', 'C');
  d.ordered('B', 'P', 'D');
  d.ordered('O', 'Q', 'P');
  d.collinear('A', 'E', 'D');
  d.collinear('B', 'F', 'C');
  d.perpendicular('Q', 'E', 'A', 'D');
  d.perpendicular('Q', 'F', 'B', 'C');
  d.onCircle('u', 'Q', 'E', 'F', 'M', 'N');
  d.parallel('Q', 'M', 'A', 'C');
  d.parallel('Q', 'N', 'B', 'D');
  d.onLine('me', 'M');
  d.onLine('me', 'E');
  d.onLine('nf', 'N');
  d.onLine('nf', 'F');
  d.collinear('M', 'E', 'T');
  d.collinear('N', 'F', 'T');
  d.equidistant('T', 'C', 'D');
});

check('igo-2022-a1', (d) => {
  d.cyclicOrder('ω', 'A', 'B', 'C', 'D');
  d.equal('A', 'B', 'B', 'C');
  d.equal('B', 'C', 'C', 'D');
  d.tangent('ω', 'C', 'K');
  d.collinear('C', 'K', 'L');
  d.tangent('ω', 'A', 'K');
  d.collinear('A', 'D', 'L');
  d.onCircle('u', 'K', 'L', 'A', 'M');
  d.onCircle('ω', 'M');
});

check('igo-2022-a2', (d) => {
  d.acute('A', 'B', 'C');
  d.smaller('A', 'B', 'A', 'C');
  d.collinear('B', 'C', 'D');
  d.onCircle('u', 'A', 'B', 'C');
  d.tangent('u', 'D', 'A');
  d.equidistant('E', 'A', 'B', 'D');
  d.equidistant('F', 'A', 'C', 'D');
  d.midpoint('M', 'E', 'F');
  d.onCircle('v', 'A', 'M', 'D');
  d.touches('v', 't');
  d.onLine('t', 'D');
});

check('igo-2022-a3', (d) => {
  expect(Math.abs(d.angle('B', 'A', 'C') - 90)).toBeGreaterThan(1e-5);
  d.equidistant('O', 'A', 'B', 'C');
  d.collinear('B', 'H', 'C');
  d.perpendicular('A', 'H', 'B', 'C');
  d.midpoint('M', 'B', 'C');
  d.midpoint('N', 'A', 'H');
  d.collinear('A', 'O', 'D');
  d.collinear('B', 'C', 'D');
  d.midpoint('M', 'H', "H'");
  d.onCircle('u', 'O', "H'", 'D', 'E');
  d.onCircle('v', 'B', 'O', 'C', 'E');
  d.collinear('N', 'O', 'T');
  d.collinear('A', 'E', 'T');
});

check('igo-2022-a4', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.parallel('A', 'B', 'C', 'D');
  d.ordered('A', 'P', 'C');
  d.ordered('B', 'P', 'D');
  d.ordered('Q', 'P', 'R');
  d.parallel('P', 'Q', 'A', 'B');
  d.ordered('A', 'Q', 'D');
  d.ordered('B', 'R', 'C');
  expect(d.angle('D', 'B', 'X') + d.angle('X', 'B', 'A')).toBeCloseTo(180, 8);
  expect(d.angle('D', 'C', 'X') + d.angle('X', 'C', 'A')).toBeCloseTo(180, 8);
  d.collinear('B', 'S', 'C');
  d.perpendicular('X', 'S', 'B', 'C');
  d.convex(['A', 'B', 'P', 'Q'], 'I');
  d.convex(['C', 'D', 'Q', 'P'], 'J');
  d.tangentSides(d.circle('u'), ['A', 'B', 'P', 'Q']);
  d.tangentSides(d.circle('v'), ['C', 'D', 'Q', 'P']);
});

check('igo-2022-a5', (d) => {
  d.acute('A', 'B', 'C');
  d.cyclicOrder('ω', 'A', 'R', 'B', 'C', 'S');
  d.equidistant('O', 'A', 'B', 'C', 'R', 'S');
  d.ordered('A', 'E', 'C');
  d.ordered('A', 'F', 'B');
  d.ordered('R', 'F', 'O', 'E', 'S');
  d.cyclic('B', 'C', 'E', 'F');
  expect(d.sameSide('A', 'B', 'R', 'C')).toBe(false);
  expect(d.sameSide('A', 'C', 'S', 'B')).toBe(false);
  d.midpoint('C', 'R', 'K');
  d.midpoint('B', 'S', 'L');
  d.collinear('B', 'S', 'P');
  d.collinear('R', 'C', 'Q');
  d.perpendicular('P', 'K', 'B', 'C');
  d.perpendicular('Q', 'L', 'B', 'C');
  d.onCircle('u', 'K');
  d.onCircle('v', 'R', 'C', 'E');
  d.onCircle('w', 'L');
  d.onCircle('z', 'B', 'F', 'S');
  for (const [name, p] of [
    ['u', 'P'],
    ['w', 'Q'],
  ] as const) {
    expect(d.circle(name).center.x).toBeCloseTo(d.point(p).x, 8);
    expect(d.circle(name).center.y).toBeCloseTo(d.point(p).y, 8);
  }
  // The initial position makes both tangencies in the equivalence visible.
  d.contacts('u', 'v');
  d.contacts('w', 'z');
});
