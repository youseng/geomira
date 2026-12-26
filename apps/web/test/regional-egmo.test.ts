import { expect } from 'vitest';
import { check } from './regional-geometry';

check('egmo-2015-p1', (d) => {
  d.acute('A', 'B', 'C');
  d.ordered('A', 'D', 'B');
  d.perpendicular('C', 'D', 'A', 'B');
  d.ordered('C', 'E', 'D');
  d.equalAngles('A', 'B', 'E', 'E', 'B', 'C');
  d.collinear('B', 'E', 'F');
  d.onCircle('ω', 'A', 'D', 'E', 'F');
  d.degrees('A', 'D', 'F', 45);
  d.tangent('ω', 'C', 'F');
});

check('egmo-2015-p6', (d) => {
  d.midpoint('J', 'B', 'C');
  d.ordered('A', 'G', 'J');
  expect(d.length('A', 'G')).toBeCloseTo(2 * d.length('G', 'J'), 8);
  d.acute('A', 'B', 'C');
  d.smaller('A', 'B', 'A', 'C');
  d.orthocenter('H', 'A', 'B', 'C');
  d.onCircle('ω', 'A', 'B', 'C', 'P');
  d.collinear('A', 'G', 'P');
  d.reflection("P'", 'P', 'B', 'C');
  d.degrees('C', 'A', 'B', 60);
  d.equal('H', 'G', 'G', "P'");
});

check('egmo-2016-p2', (d) => {
  d.convex(['A', 'B', 'C', 'D'], 'X');
  d.cyclicOrder('Γ', 'A', 'B', 'C', 'D');
  d.ordered('A', 'X', 'C');
  d.ordered('B', 'X', 'D');
  d.midpoint('C_1', 'C', 'X');
  d.midpoint('D_1', 'D', 'X');
  d.midpoint('M', 'C', 'D');
  d.collinear('A', 'D_1', 'Y');
  d.collinear('B', 'C_1', 'Y');
  d.collinear('M', 'Y', 'E');
  d.collinear('M', 'Y', 'F');
  d.ordered('A', 'E', 'C');
  d.ordered('B', 'F', 'D');
  d.onCircle('ω', 'E', 'F', 'X');
  d.tangent('ω', 'X', 'Y');
});

check('egmo-2016-p4', (d) => {
  d.equal('O_1', 'T_1', 'O_2', 'T_2');
  d.onCircle('ω_1', 'X_1', 'X_2', 'T_1');
  d.onCircle('ω_2', 'X_1', 'X_2', 'T_2');
  d.onCircle('ω', 'T_1', 'T_2', 'P');
  d.contacts('ω', 'ω_1');
  d.contacts('ω', 'ω_2', true);
  d.collinear('X_1', 'T_1', 'P');
  d.collinear('X_2', 'T_2', 'P');
});

check('egmo-2017-p1', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.degrees('D', 'A', 'B', 90);
  d.degrees('B', 'C', 'D', 90);
  expect(d.angle('A', 'B', 'C')).toBeGreaterThan(d.angle('C', 'D', 'A'));
  d.ordered('B', 'Q', 'C');
  d.ordered('C', 'R', 'D');
  d.collinear('A', 'B', 'P');
  d.collinear('A', 'D', 'S');
  d.ordered('P', 'Q', 'R', 'S');
  d.equal('P', 'Q', 'R', 'S');
  d.midpoint('M', 'B', 'D');
  d.midpoint('N', 'Q', 'R');
  d.cyclic('M', 'N', 'A', 'C');
});

check('egmo-2017-p6', (d) => {
  d.midpoint('J', 'B', 'C');
  d.ordered('A', 'G', 'J');
  expect(d.length('A', 'G')).toBeCloseTo(2 * d.length('G', 'J'), 8);
  d.acute('A', 'B', 'C');
  d.smaller('B', 'C', 'A', 'B');
  d.smaller('A', 'B', 'A', 'C');
  d.equidistant('O', 'A', 'B', 'C');
  d.onCircle('ω', 'A', 'B', 'C');
  d.reflection('G_1', 'G', 'B', 'C');
  d.onCircle('g_1', 'G_1', 'G_2', 'C');
  d.reflection('G_2', 'G', 'C', 'A');
  d.onCircle('g_2', 'G_2', 'G_3', 'A');
  d.reflection('G_3', 'G', 'A', 'B');
  d.onCircle('g_3', 'G_3', 'G_1', 'B');
  d.reflection('O_1', 'O', 'B', 'C');
  d.onCircle('o_1', 'O_1', 'O_2', 'C');
  d.reflection('O_2', 'O', 'C', 'A');
  d.onCircle('o_2', 'O_2', 'O_3', 'A');
  d.reflection('O_3', 'O', 'A', 'B');
  d.onCircle('o_3', 'O_3', 'O_1', 'B');
});

check('egmo-2018-p1', (d) => {
  d.equal('C', 'A', 'C', 'B');
  d.degrees('A', 'C', 'B', 120);
  d.midpoint('M', 'A', 'B');
  d.onCircle('ω', 'A', 'B', 'C', 'P');
  d.ordered('C', 'Q', 'P');
  expect(d.length('Q', 'P')).toBeCloseTo(2 * d.length('Q', 'C'), 8);
  d.perpendicular('P', 'N', 'A', 'B');
  d.collinear('M', 'Q', 'N');
});

check('egmo-2018-p5', (d) => {
  d.onCircle('Γ', 'A', 'B', 'C', 'X');
  d.onCircle('Ω', 'T', 'X', 'P', 'Q');
  d.contacts('Ω', 'Γ', true);
  d.tangent('Ω', 'A', 'B');
  d.ordered('A', 'T', 'B');
  expect(d.sameSide('A', 'B', 'X', 'C')).toBe(true);
  d.collinear('C', 'P', 'Q');
  d.equalAngles('B', 'C', 'P', 'P', 'C', 'A');
  d.equalAngles('A', 'B', 'P', 'Q', 'B', 'C');
});

check('egmo-2019-p3', (d) => {
  expect(d.angle('C', 'A', 'B')).toBeGreaterThan(d.angle('A', 'B', 'C'));
  d.incenter('I', 'A', 'B', 'C');
  d.ordered('B', 'D', 'C');
  d.equalAngles('C', 'A', 'D', 'A', 'B', 'C');
  d.onCircle('ω', 'A', 'I', 'X');
  d.tangent('ω', 'A', 'C');
  d.onCircle('Γ', 'A', 'B', 'C', 'X');
  d.equalAngles('D', 'A', 'P', 'P', 'A', 'B');
  d.equalAngles('C', 'X', 'P', 'P', 'X', 'B');
  d.collinear('B', 'P', 'C');
});

check('egmo-2019-p4', (d) => {
  d.incenter('I', 'A', 'B', 'C');
  d.onCircle('ω_1', 'B', 'I', 'P');
  d.onCircle('ω_2', 'C', 'I', 'Q');
  d.tangent('ω_1', 'A', 'I');
  d.tangent('ω_2', 'A', 'I');
  d.ordered('A', 'P', 'B');
  d.ordered('A', 'Q', 'C');
  d.tangentSides(d.circle('ω'), ['A', 'B', 'C']);
  d.tangent('ω', 'P', 'Q');
});

check('egmo-2020-p3', (d) => {
  d.convex(['A', 'B', 'C', 'D', 'E', 'F']);
  d.equalAngles('F', 'A', 'B', 'B', 'C', 'D');
  d.equalAngles('F', 'A', 'B', 'D', 'E', 'F');
  d.equalAngles('A', 'B', 'C', 'C', 'D', 'E');
  d.equalAngles('A', 'B', 'C', 'E', 'F', 'A');
  d.equalAngles('F', 'A', 'U', 'U', 'A', 'B');
  d.equalAngles('B', 'C', 'U', 'U', 'C', 'D');
  d.equalAngles('D', 'E', 'U', 'U', 'E', 'F');
  d.equalAngles('A', 'B', 'V', 'V', 'B', 'C');
  d.equalAngles('C', 'D', 'V', 'V', 'D', 'E');
  d.equalAngles('E', 'F', 'V', 'V', 'F', 'A');
});

check('egmo-2020-p5', (d) => {
  expect(d.angle('B', 'C', 'A')).toBeGreaterThan(90);
  d.onCircle('Γ', 'A', 'B', 'C', 'D', 'E');
  d.ordered('A', 'P', 'B');
  d.equal('P', 'B', 'P', 'C');
  expect(d.length('P', 'A')).toBeCloseTo(d.circle('Γ').radius, 8);
  d.equidistant('D', 'P', 'B');
  d.equidistant('E', 'P', 'B');
  d.incenter('P', 'C', 'D', 'E');
});

check('egmo-2021-p3', (d) => {
  expect(d.angle('B', 'A', 'C')).toBeGreaterThan(90);
  d.collinear('E', 'A', 'F');
  d.equalAngles('E', 'A', 'B', 'C', 'A', 'F');
  d.perpendicular('E', 'B', 'A', 'C');
  d.perpendicular('F', 'C', 'A', 'B');
  d.ordered('E', 'M', 'C');
  d.ordered('F', 'N', 'B');
  d.equalAngles('E', 'M', 'A', 'B', 'C', 'A');
  d.equalAngles('A', 'N', 'F', 'A', 'B', 'C');
  d.cyclic('E', 'F', 'N', 'M');
});

check('egmo-2021-p4', (d) => {
  d.incenter('I', 'A', 'B', 'C');
  d.ordered('B', 'D', 'C');
  d.perpendicular('D', 'E', 'B', 'I');
  d.collinear('C', 'I', 'E');
  d.perpendicular('D', 'F', 'C', 'I');
  d.collinear('B', 'I', 'F');
  d.reflection("A'", 'A', 'E', 'F');
  d.collinear('B', "A'", 'C');
});

check('egmo-2022-p1', (d) => {
  d.acute('A', 'B', 'C');
  d.smaller('B', 'C', 'A', 'B');
  d.smaller('B', 'C', 'C', 'A');
  d.ordered('A', 'P', 'B');
  d.ordered('A', 'Q', 'C');
  d.equal('B', 'Q', 'B', 'C');
  d.equal('B', 'C', 'C', 'P');
  d.equidistant('T', 'A', 'P', 'Q');
  d.orthocenter('H', 'A', 'B', 'C');
  d.collinear('B', 'Q', 'S');
  d.collinear('C', 'P', 'S');
  d.collinear('T', 'H', 'S');
});

check('egmo-2022-p6', (d) => {
  d.convex(['A', 'B', 'C', 'D'], 'P');
  d.cyclicOrder('ω', 'A', 'B', 'C', 'D');
  d.equidistant('O', 'A', 'B', 'C', 'D');
  d.ordered('A', 'P', 'C');
  d.ordered('B', 'P', 'D');
  d.equalAngles('D', 'A', 'X', 'X', 'A', 'B');
  d.equalAngles('A', 'B', 'X', 'X', 'B', 'C');
  d.equalAngles('A', 'B', 'Y', 'Y', 'B', 'C');
  d.equalAngles('B', 'C', 'Y', 'Y', 'C', 'D');
  d.equalAngles('B', 'C', 'Z', 'Z', 'C', 'D');
  d.equalAngles('C', 'D', 'Z', 'Z', 'D', 'A');
  d.equalAngles('C', 'D', 'W', 'W', 'D', 'A');
  d.equalAngles('D', 'A', 'W', 'W', 'A', 'B');
  for (const [i, a] of Array.from('XYZWOP').entries())
    for (const b of 'XYZWOP'.slice(i + 1)) expect(d.length(a, b)).toBeGreaterThan(0.01);
});

check('egmo-2023-p2', (d) => {
  d.acute('A', 'B', 'C');
  d.onCircle('Γ', 'A', 'B', 'C', 'D');
  d.midpoint('O', 'A', 'D');
  d.equidistant('O', 'A', 'B', 'C', 'D');
  d.ordered('A', 'K', 'B');
  d.ordered('A', 'L', 'C');
  d.onCircle('ω', 'A', 'K', 'L');
  d.tangent('ω', 'D', 'K');
  d.tangent('ω', 'D', 'L');
  d.orthocenter('H', 'A', 'B', 'C');
  d.collinear('K', 'H', 'L');
});

check('egmo-2023-p6', (d) => {
  d.onCircle('Ω', 'A', 'B', 'C', 'S_b', 'S_c', 'N_a', 'T');
  d.equal('S_b', 'A', 'S_b', 'C');
  d.equal('S_c', 'A', 'S_c', 'B');
  d.equal('N_a', 'B', 'N_a', 'C');
  expect(d.sameSide('A', 'C', 'B', 'S_b')).toBe(false);
  expect(d.sameSide('A', 'B', 'C', 'S_c')).toBe(false);
  expect(d.sameSide('B', 'C', 'N_a', 'A')).toBe(true);
  d.incenter('I', 'A', 'B', 'C');
  d.onCircle('ω_b', 'S_b', 'X', 'Y');
  d.onCircle('ω_c', 'S_c', 'X', 'Y');
  d.tangent('ω_b', 'A', 'B');
  d.tangent('ω_c', 'A', 'C');
  d.contacts('ω_b', 'Ω', true);
  d.contacts('ω_c', 'Ω', true);
  d.collinear('I', 'N_a', 'T');
  d.collinear('X', 'Y', 'T');
});

check('egmo-2024-p2', (d) => {
  d.smaller('A', 'B', 'A', 'C');
  d.onCircle('Ω', 'A', 'B', 'C', 'T', 'P');
  d.incenter('I', 'A', 'B', 'C');
  d.tangentSides(d.circle('ω'), ['A', 'B', 'C']);
  d.ordered('B', 'D', 'C');
  d.ordered('C', 'E', 'A');
  d.ordered('A', 'F', 'B');
  d.onCircle('ω', 'D', 'E', 'F', 'X', 'Y');
  d.cyclicOrder('ω', 'D', 'Y', 'E', 'F', 'X');
  expect(d.angle('D', 'I', 'X') + d.angle('X', 'I', 'F')).toBeCloseTo(d.angle('D', 'I', 'F'), 8);
  expect(d.angle('D', 'I', 'Y') + d.angle('Y', 'I', 'E')).toBeCloseTo(d.angle('D', 'I', 'E'), 8);
  d.equalAngles('B', 'X', 'D', 'D', 'Y', 'C');
  d.collinear('X', 'Y', 'K');
  d.collinear('B', 'C', 'K');
  d.tangent('Ω', 'K', 'T');
  expect(d.sameSide('B', 'C', 'T', 'A')).toBe(true);
  d.collinear('T', 'D', 'P');
  d.collinear('A', 'I', 'P');
});

check('egmo-2025-p3', (d) => {
  d.acute('A', 'B', 'C');
  d.acute('A', 'D', 'E');
  for (const names of [
    ['D', 'H', 'M', 'P'],
    ['E', 'H', 'N', 'Q'],
  ]) {
    for (const [i, a] of names.entries())
      for (const b of names.slice(i + 1)) expect(d.length(a, b)).toBeGreaterThan(1e-7);
  }
  d.ordered('B', 'D', 'E', 'C');
  d.equal('B', 'D', 'D', 'E');
  d.equal('D', 'E', 'E', 'C');
  d.midpoint('M', 'A', 'D');
  d.midpoint('N', 'A', 'E');
  d.orthocenter('H', 'A', 'D', 'E');
  d.collinear('B', 'M', 'P');
  d.collinear('C', 'N', 'Q');
  d.onCircle('u', 'D', 'H', 'M', 'P');
  d.onCircle('v', 'E', 'H', 'N', 'Q');
  d.cyclic('P', 'Q', 'N', 'M');
});

check('egmo-2025-p4', (d) => {
  d.acute('A', 'B', 'C');
  d.incenter('I', 'A', 'B', 'C');
  d.smaller('A', 'C', 'A', 'B');
  d.onCircle('ω', 'A', 'B', 'C', 'P', 'Q');
  d.ordered('B', 'I', 'P');
  d.ordered('C', 'I', 'Q');
  d.parallel('A', 'Q', 'R', 'B');
  d.parallel('A', 'B', 'Q', 'R');
  d.parallel('A', 'C', 'S', 'P');
  d.parallel('A', 'P', 'C', 'S');
  d.collinear('R', 'B', 'T');
  d.collinear('S', 'C', 'T');
  d.cyclic('R', 'S', 'T', 'I');
});

check('egmo-2026-p5', (d) => {
  d.acute('A', 'B', 'C');
  d.smaller('A', 'B', 'A', 'C');
  d.onCircle('ω', 'A', 'B', 'C');
  d.equidistant('O', 'A', 'B', 'C');
  d.tangent('ω', 'K', 'B');
  d.tangent('ω', 'K', 'C');
  d.onCircle('u', 'A', 'B', 'K', 'Z');
  d.collinear('B', 'C', 'Z');
  d.midpoint('L', 'K', 'Z');
  d.collinear('K', 'Z', 'X');
  d.collinear('A', 'B', 'X');
  d.onCircle('v', 'A', 'B', 'L', 'V');
  expect(d.sameSide('B', 'C', 'V', 'A')).toBe(true);
  d.perpendicular('O', 'V', 'K', 'Z');
  d.perpendicular('L', 'V', 'C', 'X');
});
