import { expect } from 'vitest';
import { check } from './regional-geometry';

check('igo-2026-e2', (d) => {
  d.cyclicOrder('k', 'A', 'B', 'C', 'D');
  d.equidistant('O', 'A', 'B', 'C', 'D');
  const arc = (a: string, b: string, c: string) =>
    d.sameSide(a, b, c, 'O') ? d.angle(a, 'O', b) : 360 - d.angle(a, 'O', b);
  expect(arc('B', 'C', 'A')).toBeCloseTo(2 * arc('A', 'D', 'B'), 7);
  expect(d.length('A', 'D')).toBeGreaterThan(d.length('B', 'D') - d.length('A', 'C'));
});

check('igo-2026-e3', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.parallel('A', 'B', 'C', 'D');
  d.parallel('A', 'D', 'B', 'C');
  d.degrees('D', 'A', 'C', 90);
  expect(d.length('B', 'D')).toBeCloseTo(Math.sqrt(3) * d.length('A', 'C'), 7);
  d.perpendicular('A', 'K', 'C', 'D');
  d.collinear('B', 'D', 'K');
  expect(d.length('B', 'D')).toBeCloseTo(4 * d.length('A', 'K'), 7);
});

check('igo-2026-e5', (d) => {
  d.convex(['A', 'B', 'C', 'D'], 'O');
  d.equal('A', 'B', 'B', 'C');
  d.equal('B', 'C', 'C', 'D');
  d.equal('C', 'D', 'D', 'A');
  d.degrees('D', 'A', 'B', 90);
  d.midpoint('O', 'A', 'C');
  d.midpoint('O', 'B', 'D');
  d.ordered('O', 'E', 'A');
  d.ordered('O', 'F', 'B');
  d.orthocenter('K', 'E', 'B', 'D');
  d.orthocenter('L', 'F', 'A', 'C');
  d.collinear('C', 'F', 'P');
  d.collinear('D', 'E', 'P');
  d.collinear('P', 'D', 'M');
  d.collinear('P', 'C', 'N');
  d.ordered('A', 'M', 'B');
  d.ordered('A', 'N', 'B');
  expect(d.length('M', 'N')).toBeGreaterThan(1);
  d.collinear('K', 'M', 'Q');
  d.collinear('L', 'N', 'Q');
  d.collinear('P', 'Q', 'X');
  d.midpoint('X', 'M', 'N');
});

check('igo-2026-i1', (d) => {
  d.onCircle('ω', 'A', 'B', 'C');
  d.equidistant('O', 'A', 'B', 'C');
  d.onCircle('u', 'O', 'A', 'B', 'E');
  d.collinear('B', 'C', 'E');
  d.collinear('A', 'B', 'P');
  d.collinear('O', 'E', 'P');
  d.onCircle('v', 'E', 'P', 'C');
  d.tangent('v', 'C', 'O');
});

check('igo-2026-i2', (d) => {
  d.onCircle('ω', 'A', 'B', 'C', 'R', 'X');
  d.ordered('B', 'P', 'C');
  d.equal('P', 'A', 'P', 'B');
  d.tangent('ω', 'A', 'Q');
  d.tangent('ω', 'C', 'Q');
  d.collinear('A', 'P', 'R');
  d.collinear('P', 'Q', 'S');
  d.collinear('A', 'C', 'S');
  d.collinear('R', 'S', 'X');
  d.collinear('B', 'Q', 'X');
});

check('igo-2026-i3', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.parallel('A', 'B', 'C', 'D');
  d.parallel('A', 'D', 'B', 'C');
  d.collinear('A', 'B', "A'");
  d.collinear('C', 'B', "C'");
  d.equal('D', 'A', 'D', "A'");
  d.equal('D', 'C', 'D', "C'");
  d.collinear("A'", 'C', 'E');
  d.collinear('A', "C'", 'F');
  d.collinear('B', 'D', 'E');
  d.collinear('B', 'D', 'F');
  d.onCircle('u', "A'", 'E', 'F');
  d.onCircle('v', "C'", 'E', 'F');
  expect(d.circle('u').radius).toBeCloseTo(d.circle('v').radius, 7);
});

check('igo-2026-i5', (d) => {
  d.equal('A', 'B', 'A', 'C');
  function centroid(p: string, a: string, b: string, c: string) {
    for (const k of ['x', 'y'] as const)
      expect(3 * d.point(p)[k]).toBeCloseTo(d.point(a)[k] + d.point(b)[k] + d.point(c)[k], 7);
  }
  centroid('G', 'A', 'B', 'C');
  d.collinear('C', 'G', 'D');
  d.collinear('A', 'B', 'E');
  d.equidistant('G', 'D', 'E', 'B', 'C');
  d.orthocenter('H', 'A', 'D', 'E');
  d.collinear('A', 'H', 'X');
  d.degrees('B', 'C', 'X', 90);
  centroid('U', 'A', 'C', 'H');
  centroid('V', 'B', 'G', 'X');
  d.onCircle('ω', 'B', 'D', 'G');
  d.touches('ω', 'l');
  d.onLine('l', 'U');
  d.onLine('l', 'V');
});

check('igo-2026-a1', (d) => {
  d.ordered('A', 'K', 'C');
  d.equal('B', 'K', 'B', 'C');
  d.midpoint('B', 'A', "A'");
  d.perpendicular('J', 'C', 'A', 'C');
  d.perpendicular("A'", 'J', 'J', 'C');
  d.equal("A'", 'J', 'A', 'K');
});

check('igo-2026-a2', (d) => {
  d.onCircle('ω', 'A', 'B', 'C', 'X', 'Y');
  d.equidistant('O', 'A', 'B', 'C');
  d.orthocenter('H', 'A', 'B', 'C');
  d.collinear('X', 'Y', 'H');
  d.parallel('X', 'Y', 'A', 'O');
  d.collinear('A', 'X', 'P');
  d.collinear('A', 'Y', 'Q');
  d.collinear('B', 'C', 'P');
  d.collinear('B', 'C', 'Q');
  d.cyclic('A', 'O', 'P', 'Q');
});

check('igo-2026-a3', (d) => {
  d.onCircle('ω', 'A', 'B', 'C');
  d.equidistant('O', 'A', 'B', 'C');
  d.tangent('ω', 'B', 'T');
  d.tangent('ω', 'C', 'T');
  d.perpendicular('T', 'K', 'A', 'O');
  d.collinear('B', 'C', 'K');
  d.collinear('A', 'O', 'D');
  d.collinear('B', 'C', 'D');
  d.onCircle('u', 'O', 'T', 'K', 'L');
  d.degrees('O', 'L', 'D', 90);
  d.ordered('B', 'E', 'C');
  d.perpendicular('A', 'E', 'B', 'C');
  d.onCircle('v', 'L', 'E', 'D');
  d.contacts('ω', 'v', true);
});

check('igo-2026-a4', (d) => {
  d.convex(['A', 'B', 'C', 'D'], 'I');
  d.tangentSides(d.circle('k'), ['A', 'B', 'C', 'D']);
  d.onCircle('Γ', 'A', 'B', 'D', 'M');
  d.tangent('ω_1', 'A', 'B');
  d.tangent('ω_1', 'C', 'D');
  d.tangent('ω_2', 'A', 'D');
  d.tangent('ω_2', 'B', 'C');
  d.contacts('Γ', 'ω_1', true);
  d.contacts('Γ', 'ω_2', true);
  expect(d.segmentDistance('P', 'A', 'D')).toBeGreaterThan(d.circle('ω_1').radius);
  expect(d.segmentDistance('Q', 'A', 'B')).toBeGreaterThan(d.circle('ω_2').radius);
  expect(d.sameSide('B', 'D', 'A', 'M')).toBe(true);
  d.equal('M', 'B', 'M', 'D');
  d.onLine('l', 'M');
  expect(d.length('M', 'P') ** 2 - d.circle('ω_1').radius ** 2).toBeCloseTo(
    d.length('M', 'Q') ** 2 - d.circle('ω_2').radius ** 2,
    7,
  );
});

check('igo-2026-a5', (d) => {
  d.smaller('A', 'B', 'A', 'C');
  d.onCircle('Γ', 'A', 'B', 'C', 'X', 'Y');
  d.ordered('B', 'D', 'C');
  d.equalAngles('B', 'A', 'D', 'D', 'A', 'C');
  d.ordered('A', 'B', 'E');
  d.degrees('A', 'D', 'E', 90);
  d.ordered('A', 'F', 'B');
  expect(2 * d.length('A', 'F')).toBeCloseTo(d.length('A', 'C'), 7);
  d.onCircle('Ω', 'D', 'E', 'F', 'X', 'Y');
  d.tangent('Ω', 'X', 'Z');
  d.tangent('Ω', 'Y', 'Z');
  d.parallel('C', 'Z', 'D', 'E');
});
