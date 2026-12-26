import { expect } from 'vitest';
import { check } from './regional-geometry';

check('rmm-2015-p4', (d) => {
  d.ordered('B', 'D', 'C');
  d.tangentSides(d.circle('ω'), ['A', 'B', 'C']);
  d.onCircle('ω', 'D');
  d.incenter('J_b', 'A', 'B', 'D');
  d.incenter('J_c', 'A', 'C', 'D');
  d.equidistant('K', 'A', 'J_b', 'J_c');
  d.collinear('A', 'I', 'K');
});

check('rmm-2016-p1', (d) => {
  d.ordered('B', 'D', 'C');
  d.ordered('A', 'E', 'C');
  d.ordered('A', 'F', 'B');
  d.onCircle('u', 'A', 'B', 'D', 'E');
  d.onCircle('v', 'A', 'C', 'D', 'F');
  d.reflection("A'", 'A', 'B', 'C');
  d.collinear("A'", 'C', 'P');
  d.collinear('D', 'E', 'P');
  d.collinear("A'", 'B', 'Q');
  d.collinear('D', 'F', 'Q');
  d.collinear('A', 'D', 'T');
  d.collinear('B', 'P', 'T');
  d.collinear('C', 'Q', 'T');
});

check('rmm-2016-p5', (d) => {
  d.cyclicOrder('Ω', 'A_1', 'B_1', 'A_2', 'B_2', 'A_3', 'B_3');
  d.convex(['A_1', 'B_1', 'A_2', 'B_2', 'A_3', 'B_3'], 'X');
  d.ordered('A_1', 'X', 'B_2');
  d.ordered('A_2', 'X', 'B_3');
  d.ordered('A_3', 'X', 'B_1');
  d.contacts('ω_1', 'Ω', true);
  d.tangent('ω_1', 'X', 'A_1');
  d.tangent('ω_1', 'X', 'B_1');
  d.ordered('X', 'P_1', 'A_1');
  d.ordered('X', 'Q_1', 'B_1');
  d.onCircle('ω_1', 'P_1', 'Q_1', 'T_1');
  d.onCircle('Ω', 'T_1');
  expect(d.sameSide('A_1', 'B_1', 'X', 'T_1')).toBe(false);
  d.contacts('ω_2', 'Ω', true);
  d.tangent('ω_2', 'X', 'A_2');
  d.tangent('ω_2', 'X', 'B_2');
  d.ordered('X', 'P_2', 'A_2');
  d.ordered('X', 'Q_2', 'B_2');
  d.onCircle('ω_2', 'P_2', 'Q_2', 'T_2');
  d.onCircle('Ω', 'T_2');
  expect(d.sameSide('A_2', 'B_2', 'X', 'T_2')).toBe(false);
  d.contacts('ω_3', 'Ω', true);
  d.tangent('ω_3', 'X', 'A_3');
  d.tangent('ω_3', 'X', 'B_3');
  d.ordered('X', 'P_3', 'A_3');
  d.ordered('X', 'Q_3', 'B_3');
  d.onCircle('ω_3', 'P_3', 'Q_3', 'T_3');
  d.onCircle('Ω', 'T_3');
  expect(d.sameSide('A_3', 'B_3', 'X', 'T_3')).toBe(false);
  // The starting figure also illustrates the extra hypothesis in (b).
  const radii = ['ω_1', 'ω_2', 'ω_3'].map((name) => d.circle(name).radius);
  expect(radii.reduce((a, b) => a + b, 0)).toBeCloseTo(d.circle('Ω').radius, 8);
  d.equidistant('X', 'P_1', 'Q_1', 'P_2', 'Q_2', 'P_3', 'Q_3');
});

check('rmm-2017-p6', (d) => {
  d.convex(['A', 'B', 'C', 'D'], 'X');
  d.ordered('A', 'P', 'B');
  d.ordered('B', 'Q', 'C');
  d.ordered('C', 'R', 'D');
  d.ordered('D', 'S', 'A');
  d.ordered('P', 'X', 'R');
  d.ordered('Q', 'X', 'S');
  d.perpendicular('A', 'X', 'S', 'P');
  d.perpendicular('B', 'X', 'P', 'Q');
  d.perpendicular('C', 'X', 'Q', 'R');
  d.perpendicular('D', 'X', 'R', 'S');
  d.cyclic('P', 'Q', 'R', 'S');
});

check('rmm-2018-p1', (d) => {
  d.cyclicOrder('ω', 'A', 'B', 'C', 'D');
  d.convex(['A', 'B', 'C', 'D'], 'Q');
  d.ordered('A', 'P', 'B');
  d.ordered('A', 'Q', 'C');
  d.ordered('D', 'Q', 'P');
  d.ordered('K', 'B', 'C');
  d.ordered('L', 'B', 'C');
  d.parallel('P', 'K', 'C', 'D');
  d.parallel('Q', 'L', 'B', 'D');
  d.onCircle('u', 'B', 'K', 'P');
  d.onCircle('v', 'C', 'L', 'Q');
  d.contacts('u', 'v', true);
});

check('rmm-2018-p6', (d) => {
  d.touches('Γ', 'ell');
  d.onCircle('Ω', 'X');
  d.onLine('ell', 'Y');
  d.onLine('ell', 'Z');
  d.tangent('Γ', 'X', 'Y');
  d.tangent('Γ', 'X', 'Z');
  d.onCircle('u', 'X', 'Y', 'Z');
  expect(d.lineDistance('ell', 'K')).toBeGreaterThan(d.circle('Ω').radius);
  expect(d.sameSide('Y', 'Z', 'O', 'K')).toBe(false);
});

check('rmm-2019-p2', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.parallel('A', 'B', 'C', 'D');
  d.equal('A', 'D', 'B', 'C');
  d.midpoint('E', 'A', 'C');
  d.equalAngles('B', 'C', 'D', 'C', 'D', 'A');
  d.onCircle('Γ', 'A', 'B', 'E');
  d.onCircle('Ω', 'C', 'D', 'E');
  d.tangent('Γ', 'A', 'P');
  d.tangent('Ω', 'D', 'P');
  d.tangent('Ω', 'P', 'E');
});

check('rmm-2020-p1', (d) => {
  d.degrees('A', 'C', 'B', 90);
  d.incenter('I', 'A', 'B', 'C');
  d.ordered('A', 'D', 'B');
  d.perpendicular('C', 'D', 'A', 'B');
  d.onCircle('ω', 'A_1', 'B_1', 'C_1');
  d.ordered('B', 'A_1', 'C');
  d.ordered('A', 'B_1', 'C');
  d.ordered('A', 'C_1', 'B');
  d.tangentSides(d.circle('ω'), ['A', 'B', 'C']);
  d.reflection('E', 'C', 'C_1', 'A_1');
  d.reflection('F', 'C', 'C_1', 'B_1');
  d.reflection('K', 'D', 'C_1', 'A_1');
  d.reflection('L', 'D', 'C_1', 'B_1');
  d.onCircle('u', 'A_1', 'E', 'I');
  d.onCircle('v', 'B_1', 'F', 'I');
  d.onCircle('w', 'C_1', 'K', 'L');
});

check('rmm-2021-p1', (d) => {
  d.ordered('T_1', 'T_2', 'T_3', 'T_4');
  d.ordered('P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W');
  d.onCircle('ω_1', 'T_1', 'T_4', 'P', 'W');
  d.onCircle('ω_2', 'T_1', 'T_2', 'Q', 'R');
  d.onCircle('ω_3', 'T_2', 'T_3', 'S', 'T');
  d.onCircle('ω_4', 'T_3', 'T_4', 'U', 'V');
  d.contacts('ω_1', 'ω_2', true);
  d.contacts('ω_2', 'ω_3');
  d.contacts('ω_3', 'ω_4');
  expect(d.length('P', 'Q') + d.length('T', 'U')).toBeCloseTo(
    d.length('R', 'S') + d.length('V', 'W'),
    8,
  );
});

check('rmm-2023-p4', (d) => {
  d.acute('A', 'B', 'C');
  d.orthocenter('H', 'A', 'B', 'C');
  d.equidistant('O', 'A', 'B', 'C');
  d.midpoint('K', 'A', 'H');
  d.onLine('ell', 'O');
  d.onLine('ell', 'P');
  d.onLine('ell', 'Q');
  d.perpendicular('B', 'P', 'P', 'Q');
  d.perpendicular('C', 'Q', 'P', 'Q');
  expect(d.length('K', 'P') + d.length('K', 'Q')).toBeGreaterThanOrEqual(d.length('B', 'C') - 1e-9);
});

check('rmm-2024-p5', (d) => {
  d.ordered('C', 'X', 'A');
  d.ordered('B', 'Y', 'A');
  d.equalAngles('C', 'B', 'X', 'B', 'A', 'C');
  d.equalAngles('Y', 'C', 'B', 'B', 'A', 'C');
  d.onCircle('ω', 'A', 'B', 'C');
  d.tangent('ω', 'B', 'P');
  d.tangent('ω', 'C', 'Q');
  d.collinear('X', 'Y', 'P');
  d.collinear('X', 'Y', 'Q');
  expect(d.sameSide('B', 'C', 'X', 'Y')).toBe(true);
  expect(d.sameSide('B', 'C', 'X', 'P')).toBe(true);
  expect(d.sameSide('B', 'C', 'X', 'Q')).toBe(true);
  d.collinear('B', 'U', 'C');
  d.collinear('B', 'V', 'C');
  d.equidistant('U', 'X', 'P');
  d.equidistant('V', 'Y', 'Q');
  d.onCircle('Ω_1', 'X', 'P', 'J', 'K');
  d.onCircle('Ω_2', 'Y', 'Q', 'J', 'K');
});

check('rmm-2025-p5', (d) => {
  d.acute('A', 'B', 'C');
  d.smaller('A', 'B', 'A', 'C');
  d.orthocenter('H', 'A', 'B', 'C');
  d.equidistant('O', 'A', 'B', 'C');
  d.onCircle('Γ', 'B', 'C', 'O', "A'", 'F');
  d.collinear('A', 'O', "A'");
  d.equal('A', 'O', 'A', 'F');
  d.onCircle('u', 'O', 'F');
  d.onCircle('v', 'A', "A'");
  d.midpoint('M', 'A', "A'");
  d.onCircle('w', 'A', 'F', 'H');
});

check('rmm-2026-p5', (d) => {
  d.smaller('A', 'B', 'A', 'C');
  d.equidistant('O', 'A', 'B', 'C');
  d.convex(['A', 'B', 'C'], 'X');
  d.convex(['A', 'B', 'C'], 'Y');
  d.convex(['A', 'B', 'C'], 'Z');
  d.convex(['A', 'B', 'C'], 'T');
  d.convex(['X', 'Y', 'Z', 'T'], 'M');
  d.midpoint('M', 'X', 'Z');
  d.midpoint('M', 'Y', 'T');
  d.parallel('X', 'Y', 'Z', 'T');
  d.parallel('Y', 'Z', 'T', 'X');
  d.equalAngles('A', 'X', 'B', 'A', 'Z', 'C');
  d.equalAngles('A', 'Z', 'B', 'A', 'X', 'C');
  d.equalAngles('A', 'Y', 'B', 'A', 'T', 'C');
  d.equalAngles('A', 'T', 'B', 'A', 'Y', 'C');
  d.onCircle('ω', 'B', 'O', 'C', 'M');
});
