import { expect } from 'vitest';
import { check } from './regional-geometry';

check('bmo-2015-p2', (d) => {
  d.smaller('A', 'B', 'A', 'C');
  d.smaller('A', 'C', 'B', 'C');
  d.incenter('I', 'A', 'B', 'C');
  d.onCircle('ω', 'A', 'B', 'C', 'D', 'E', 'F');
  d.ordered('A', 'I', 'D');
  d.ordered('B', 'I', 'E');
  d.ordered('C', 'I', 'F');
  d.parallel('I', 'K', 'B', 'C');
  d.parallel('I', 'L', 'A', 'C');
  d.parallel('I', 'M', 'A', 'B');
  d.collinear('E', 'F', 'K');
  d.collinear('D', 'F', 'L');
  d.collinear('D', 'E', 'M');
  d.collinear('K', 'L', 'M');
});

check('bmo-2016-p2', (d) => {
  d.cyclicOrder('ω', 'A', 'B', 'C', 'D');
  d.smaller('A', 'B', 'C', 'D');
  d.ordered('A', 'F', 'C');
  d.ordered('B', 'F', 'D');
  d.collinear('A', 'D', 'E');
  d.collinear('B', 'C', 'E');
  d.collinear('A', 'D', 'K');
  d.collinear('B', 'C', 'L');
  d.perpendicular('F', 'K', 'A', 'D');
  d.perpendicular('F', 'L', 'B', 'C');
  d.midpoint('M', 'E', 'F');
  d.midpoint('S', 'C', 'F');
  d.midpoint('T', 'D', 'F');
  d.onCircle('u', 'M', 'K', 'T', 'P');
  d.onCircle('v', 'M', 'L', 'S', 'P');
  d.ordered('C', 'P', 'D');
});

check('bmo-2017-p2', (d) => {
  d.acute('A', 'B', 'C');
  d.smaller('A', 'B', 'A', 'C');
  d.onCircle('Γ', 'A', 'B', 'C');
  d.tangent('Γ', 'B', 'L');
  d.tangent('Γ', 'C', 'L');
  d.collinear('C', 'D', 'L');
  d.collinear('B', 'E', 'L');
  d.parallel('B', 'D', 'A', 'C');
  d.parallel('C', 'E', 'A', 'B');
  d.onCircle('u', 'B', 'D', 'C', 'T');
  d.onCircle('v', 'B', 'E', 'C', 'S');
  d.ordered('A', 'T', 'C');
  d.ordered('A', 'B', 'S');
  d.collinear('S', 'T', 'P');
  d.collinear('B', 'C', 'P');
  d.collinear('A', 'L', 'P');
});

check('bmo-2018-p1', (d) => {
  d.convex(['A', 'B', 'C', 'D'], 'M');
  d.cyclicOrder('k', 'A', 'B', 'C', 'D');
  d.smaller('C', 'D', 'A', 'B');
  expect(Math.abs(d.side('A', 'B', 'C') - d.side('A', 'B', 'D'))).toBeGreaterThan(1);
  d.ordered('A', 'M', 'C');
  d.ordered('B', 'M', 'D');
  d.ordered('A', 'E', 'B');
  d.perpendicular('M', 'E', 'A', 'B');
  d.equalAngles('C', 'E', 'M', 'M', 'E', 'D');
  d.midpoint('O', 'A', 'B');
  d.equidistant('O', 'A', 'B', 'C', 'D');
});

check('bmo-2019-p3', (d) => {
  d.acute('A', 'B', 'C');
  d.smaller('A', 'B', 'A', 'C');
  d.smaller('A', 'C', 'B', 'C');
  d.ordered('B', 'Y', 'X', 'C');
  d.equalAngles('C', 'A', 'X', 'Y', 'A', 'B');
  d.collinear('A', 'X', 'K');
  d.collinear('A', 'Y', 'S');
  d.collinear('A', 'X', 'T');
  d.collinear('A', 'Y', 'L');
  d.perpendicular('B', 'K', 'A', 'X');
  d.perpendicular('B', 'S', 'A', 'Y');
  d.perpendicular('C', 'T', 'A', 'X');
  d.perpendicular('C', 'L', 'A', 'Y');
  d.collinear('K', 'L', 'P');
  d.collinear('S', 'T', 'P');
  d.collinear('B', 'C', 'P');
});

check('bmo-2020-p1', (d) => {
  d.acute('A', 'B', 'C');
  d.equal('A', 'B', 'A', 'C');
  d.midpoint('D', 'A', 'C');
  d.onCircle('γ', 'A', 'B', 'D');
  d.tangent('γ', 'A', 'E');
  d.collinear('B', 'C', 'E');
  d.equidistant('O', 'A', 'B', 'E');
  d.midpoint('M', 'A', 'O');
  d.onCircle('γ', 'M');
});

check('bmo-2021-p1', (d) => {
  d.smaller('A', 'B', 'A', 'C');
  d.onCircle('ω', 'B', 'C', 'X', 'Y');
  expect(d.length('A', 'O')).toBeLessThan(d.circle('ω').radius);
  d.equalAngles('B', 'X', 'A', 'A', 'Y', 'C');
  expect(d.sameSide('A', 'B', 'X', 'C')).toBe(false);
  expect(d.sameSide('A', 'C', 'Y', 'B')).toBe(false);
});

check('bmo-2022-p1', (d) => {
  d.acute('A', 'B', 'C');
  d.smaller('C', 'A', 'C', 'B');
  d.onCircle('ω', 'A', 'B', 'C');
  d.equidistant('O', 'A', 'B', 'C');
  d.tangent('ω', 'A', 'X');
  d.tangent('ω', 'B', 'X');
  d.ordered('C', 'Y', 'X');
  d.perpendicular('O', 'Y', 'C', 'X');
  d.parallel('C', 'Z', 'A', 'B');
  d.collinear('A', 'Z', 'X');
  d.midpoint('M', 'A', 'C');
  d.collinear('Y', 'Z', 'M');
});

check('bmo-2023-p2', (d) => {
  d.incenter('I', 'A', 'B', 'C');
  d.tangentSides(d.circle('ω'), ['A', 'B', 'C']);
  d.onCircle('ω', 'D', 'E', 'F');
  d.ordered('B', 'D', 'C');
  d.ordered('C', 'E', 'A');
  d.ordered('A', 'F', 'B');
  d.collinear('X', 'E', 'F');
  d.degrees('X', 'B', 'C', 45);
  d.degrees('X', 'C', 'B', 45);
  d.onCircle('Γ', 'A', 'B', 'C', 'M');
  d.equal('M', 'B', 'M', 'C');
  expect(d.sameSide('B', 'C', 'M', 'A')).toBe(false);
  d.collinear('M', 'D', 'F');
});

check('bmo-2024-p1', (d) => {
  d.acute('A', 'B', 'C');
  d.smaller('A', 'B', 'A', 'C');
  d.ordered('B', 'D', 'C');
  d.equalAngles('B', 'A', 'D', 'D', 'A', 'C');
  d.collinear('A', 'C', 'E');
  d.collinear('A', 'B', 'F');
  d.reflection('P', 'A', 'B', 'C');
  d.collinear('B', 'P', 'E');
  d.collinear('C', 'P', 'F');
  d.ordered('A', 'G', 'C');
  d.ordered('B', 'H', 'F');
  d.collinear('D', 'G', 'H');
  d.onCircle('u', 'E', 'D', 'G');
  d.onCircle('v', 'F', 'D', 'H');
  d.contacts('u', 'v');
});

check('bmo-2025-p2', (d) => {
  d.acute('A', 'B', 'C');
  d.orthocenter('H', 'A', 'B', 'C');
  d.ordered('B', 'D', 'C');
  d.ordered('A', 'E', 'B');
  d.ordered('A', 'F', 'C');
  d.onCircle('u', 'A', 'B', 'D', 'F');
  d.onCircle('v', 'A', 'C', 'D', 'E');
  d.collinear('B', 'F', 'P');
  d.collinear('C', 'E', 'P');
  d.collinear('H', 'A', 'L');
  d.onCircle('ω', 'P', 'B', 'C');
  d.tangent('ω', 'L', 'C');
  d.collinear('B', 'H', 'X');
  d.collinear('C', 'P', 'X');
  d.collinear('D', 'L', 'X');
});

check('bmo-2026-p3', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.parallel('A', 'B', 'C', 'D');
  d.parallel('A', 'D', 'B', 'C');
  expect(d.angle('D', 'A', 'B')).toBeLessThan(90);
  d.smaller('A', 'B', 'A', 'D');
  d.orthocenter('H', 'B', 'C', 'D');
  d.reflection("H'", 'H', 'B', 'D');
  d.collinear('A', 'H', 'E');
  d.collinear('A', 'H', 'F');
  d.collinear('A', 'H', 'G');
  d.collinear('B', 'D', 'E');
  d.collinear('C', 'D', 'F');
  d.collinear('B', 'C', 'G');
  d.onCircle('u', 'H', 'E', "H'");
  d.onCircle('v', 'C', 'F', 'G');
  d.contacts('u', 'v');
});
