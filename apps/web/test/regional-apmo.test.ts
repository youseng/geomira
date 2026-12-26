import { expect } from 'vitest';
import { check } from './regional-geometry';

check('apmo-2015-p1', (d) => {
  d.ordered('B', 'D', 'C');
  d.ordered('A', 'X', 'B');
  d.ordered('A', 'C', 'Y');
  d.ordered('X', 'D', 'Y');
  d.onCircle('u', 'B', 'X', 'D', 'Z');
  d.onCircle('ω', 'A', 'B', 'C', 'Z', 'V', 'W');
  d.collinear('Z', 'D', 'V');
  d.collinear('Z', 'Y', 'W');
  d.equal('A', 'B', 'V', 'W');
});

check('apmo-2016-p1', (d) => {
  d.degrees('B', 'A', 'C', 90);
  d.equal('A', 'B', 'A', 'C');
  d.ordered('B', 'D', 'C');
  d.ordered('A', 'P', 'B');
  d.ordered('A', 'Q', 'C');
  d.perpendicular('D', 'P', 'A', 'B');
  d.perpendicular('D', 'Q', 'A', 'C');
  d.reflection('X', 'D', 'P', 'Q');
  d.onCircle('ω', 'A', 'B', 'C', 'X');
});

check('apmo-2016-p3', (d) => {
  d.ordered('A', 'E', 'C');
  d.ordered('A', 'F', 'B');
  d.onCircle('ω', 'E', 'F');
  d.perpendicular('O', 'E', 'A', 'C');
  d.perpendicular('O', 'F', 'A', 'B');
  d.ordered('E', 'R', 'F');
  d.collinear('A', 'B', 'P');
  d.parallel('O', 'P', 'E', 'F');
  d.collinear('P', 'R', 'N');
  d.collinear('A', 'C', 'N');
  d.collinear('A', 'B', 'M');
  d.parallel('M', 'R', 'A', 'C');
  d.tangent('ω', 'M', 'N');
});

check('apmo-2017-p2', (d) => {
  d.smaller('A', 'B', 'A', 'C');
  d.equalAngles('B', 'A', 'D', 'D', 'A', 'C');
  d.onCircle('ω', 'A', 'B', 'C', 'D');
  d.equidistant('Z', 'A', 'C');
  d.perpendicular('A', 'Z', 'A', 'D');
  d.midpoint('M', 'A', 'B');
  d.onCircle('u', 'A', 'D', 'Z', 'M');
});

check('apmo-2018-p1', (d) => {
  d.orthocenter('H', 'A', 'B', 'C');
  d.midpoint('M', 'A', 'B');
  d.midpoint('N', 'A', 'C');
  d.convex(['B', 'M', 'N', 'C'], 'H');
  d.onCircle('u', 'B', 'M', 'H', 'K');
  d.onCircle('v', 'C', 'N', 'H', 'L');
  d.contacts('u', 'v');
  d.parallel('K', 'H', 'B', 'C');
  d.collinear('K', 'H', 'L');
  d.collinear('M', 'K', 'F');
  d.collinear('N', 'L', 'F');
  d.incenter('J', 'M', 'H', 'N');
  d.equal('F', 'J', 'F', 'A');
});

check('apmo-2018-p4', (d) => {
  d.equal('A', 'B', 'A', 'C');
  d.equal('A', 'B', 'B', 'C');
  d.ordered('B', 'P_1', 'P_4', 'P_7', 'C');
  d.ordered('A', 'P_5', 'P_2', 'B');
  d.ordered('A', 'P_3', 'P_6', 'C');
  d.equalAngles('A', 'P_1', 'B', 'P_2', 'P_1', 'C');
  d.equalAngles('P_1', 'P_2', 'B', 'P_3', 'P_2', 'A');
  d.equalAngles('P_2', 'P_3', 'A', 'P_4', 'P_3', 'C');
  d.equalAngles('P_3', 'P_4', 'C', 'P_5', 'P_4', 'B');
  d.equalAngles('P_4', 'P_5', 'B', 'P_6', 'P_5', 'A');
  d.equalAngles('P_5', 'P_6', 'A', 'P_7', 'P_6', 'C');
  d.equalAngles('P_6', 'P_7', 'C', 'A', 'P_7', 'B');
});

check('apmo-2019-p3', (d) => {
  d.smaller('A', 'B', 'A', 'C');
  d.smaller('A', 'C', 'B', 'C');
  d.onCircle('Γ', 'A', 'B', 'C', 'D', 'E');
  d.midpoint('M', 'B', 'C');
  d.ordered('A', 'P', 'M');
  d.onCircle('u', 'B', 'P', 'M', 'D', 'Y');
  d.onCircle('v', 'C', 'P', 'M', 'E', 'X');
  d.collinear('D', 'P', 'X');
  d.collinear('E', 'P', 'Y');
  d.onCircle('w', 'A', 'X', 'Y');
});

check('apmo-2020-p1', (d) => {
  d.onCircle('Γ', 'A', 'B', 'C', 'F');
  d.ordered('B', 'D', 'C');
  d.tangent('Γ', 'A', 'E');
  d.parallel('D', 'E', 'B', 'A');
  d.ordered('C', 'F', 'E');
  d.cyclic('B', 'D', 'F', 'E');
  d.collinear('A', 'C', 'T');
  d.collinear('B', 'F', 'T');
  d.collinear('D', 'E', 'T');
});

check('apmo-2021-p3', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.cyclicOrder('Γ', 'A', 'B', 'C', 'D');
  d.ordered('A', 'E', 'C');
  d.ordered('B', 'E', 'D');
  d.onCircle('Γ', 'M');
  d.equal('M', 'B', 'M', 'C');
  expect(d.sameSide('B', 'C', 'A', 'M')).toBe(false);
  expect(d.sameSide('B', 'C', 'D', 'M')).toBe(false);
  d.equalAngles('A', 'B', 'L', 'L', 'B', 'C');
  d.equalAngles('B', 'C', 'L', 'L', 'C', 'D');
  d.tangent('u', 'A', 'B');
  d.tangent('u', 'B', 'C');
  d.tangent('u', 'C', 'D');
  d.collinear('L', 'M', 'J');
  d.equalAngles('B', 'E', 'J', 'J', 'E', 'C');
  expect(d.sameSide('B', 'C', 'E', 'J')).toBe(false);
});

check('apmo-2022-p2', (d) => {
  d.degrees('A', 'B', 'C', 90);
  d.ordered('D', 'B', 'C');
  d.midpoint('E', 'A', 'D');
  d.onCircle('u', 'A', 'C', 'D', 'F');
  d.onCircle('v', 'B', 'D', 'E', 'F');
  d.onLine('g', 'E');
  d.onLine('g', 'F');
});

check('apmo-2023-p3', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.parallel('A', 'B', 'C', 'D');
  d.parallel('B', 'C', 'A', 'D');
  d.ordered('A', 'W', 'B');
  d.ordered('B', 'X', 'C');
  d.ordered('C', 'Y', 'D');
  d.ordered('D', 'Z', 'A');
  d.incenter('I_1', 'A', 'W', 'Z');
  d.incenter('I_2', 'B', 'X', 'W');
  d.incenter('I_3', 'C', 'Y', 'X');
  d.incenter('I_4', 'D', 'Z', 'Y');
  d.parallel('I_1', 'I_2', 'I_3', 'I_4');
  d.parallel('I_2', 'I_3', 'I_4', 'I_1');
  d.parallel('W', 'X', 'Y', 'Z');
  d.parallel('X', 'Y', 'W', 'Z');
});

check('apmo-2024-p1', (d) => {
  d.acute('A', 'B', 'C');
  d.ordered('A', 'D', 'B');
  d.ordered('A', 'E', 'C');
  d.parallel('D', 'E', 'B', 'C');
  d.convex(['B', 'C', 'E', 'D'], 'X');
  d.ordered('D', 'X', 'P');
  d.ordered('E', 'X', 'Q');
  d.ordered('B', 'Q', 'P', 'C');
  d.onCircle('u', 'B', 'Q', 'X', 'Y');
  d.onCircle('v', 'C', 'P', 'X', 'Y');
  d.collinear('A', 'X', 'Y');
});

check('apmo-2024-p5', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.cyclicOrder('ω', 'A', 'B', 'C', 'D');
  d.ordered('B', 'R', 'C');
  d.ordered('A', 'S', 'D');
  d.ordered('D', 'C', 'Q');
  d.ordered('B', 'A', 'P');
  d.collinear('R', 'S', 'Q');
  d.collinear('R', 'S', 'P');
  d.onCircle('u', 'Q', 'C', 'R', 'N');
  d.onCircle('v', 'Q', 'D', 'S', 'N');
  d.onCircle('g', 'P', 'A', 'S', 'M');
  d.onCircle('h', 'P', 'B', 'R', 'M');
  d.collinear('M', 'P', 'X');
  d.collinear('N', 'Q', 'X');
  d.collinear('A', 'B', 'K');
  d.collinear('C', 'D', 'K');
  d.collinear('B', 'C', 'L');
  d.collinear('A', 'D', 'L');
  d.collinear('X', 'K', 'L');
});

check('apmo-2025-p1', (d) => {
  d.acute('A', 'B', 'C');
  d.onCircle('Γ', 'A', 'B', 'C');
  d.ordered('B', 'A_1', 'C');
  d.perpendicular('A', 'A_1', 'B', 'C');
  d.ordered('A', 'B_1', 'B');
  d.ordered('A', 'C_1', 'C');
  d.perpendicular('A_1', 'B_1', 'A', 'B');
  d.perpendicular('A_1', 'C_1', 'A', 'C');
  d.convex(['A', 'B_1', 'P', 'C_1']);
  expect(Math.abs(d.side('A', 'B_1', 'P') + d.side('A', 'P', 'C_1'))).toBeCloseTo(
    Math.abs(d.side('A', 'B', 'C')),
    7,
  );
});

check('apmo-2026-p4', (d) => {
  d.convex(['A', 'B', 'C', 'D'], 'I');
  d.tangentSides(d.circle('ω'), ['A', 'B', 'C', 'D']);
  d.ordered('A', 'E', 'C');
  d.ordered('B', 'E', 'D');
  d.incenter('J', 'A', 'B', 'D');
  d.ordered('E', 'J', 'P');
  d.onCircle('ω', 'P');
  d.perpendicular('P', 'I', 'B', 'D');
});
