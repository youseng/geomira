import { expect } from 'vitest';
import { check } from './regional-geometry';

check('jbmo-2015-p3', (d) => {
  d.acute('A', 'B', 'C');
  d.midpoint('M', 'A', 'B');
  d.perpendicular('A', 'E', 'A', 'B');
  d.perpendicular('B', 'F', 'A', 'B');
  d.perpendicular('M', 'E', 'A', 'C');
  d.perpendicular('M', 'F', 'B', 'C');
  d.ordered('E', 'D', 'F');
  d.ordered('M', 'D', 'C');
  d.equalAngles('A', 'D', 'B', 'E', 'M', 'F');
});

check('jbmo-2016-p1', (d) => {
  d.convex(['A', 'B', 'C', 'D'], 'I');
  d.parallel('A', 'B', 'C', 'D');
  d.smaller('C', 'D', 'A', 'B');
  d.tangentSides(d.circle('ω'), ['A', 'B', 'C', 'D']);
  d.equidistant('I', 'U', 'V');
  d.incenter('J', 'A', 'B', 'C');
  d.ordered('A', 'M', 'B');
  d.ordered('A', 'N', 'C');
  d.perpendicular('J', 'M', 'A', 'B');
  d.perpendicular('J', 'N', 'A', 'C');
  d.equal('J', 'M', 'J', 'N');
  d.collinear('M', 'N', 'I');
});

check('jbmo-2017-p3', (d) => {
  d.acute('A', 'B', 'C');
  d.smaller('A', 'C', 'A', 'B');
  d.onCircle('Γ', 'A', 'B', 'C', 'D', 'E', 'X');
  d.equidistant('O', 'A', 'B', 'C');
  d.midpoint('M', 'B', 'C');
  d.perpendicular('A', 'D', 'B', 'C');
  d.parallel('B', 'D', 'C', 'T');
  d.parallel('D', 'C', 'T', 'B');
  expect(d.sameSide('B', 'C', 'A', 'Q')).toBe(true);
  d.equalAngles('B', 'Q', 'M', 'B', 'C', 'A');
  d.equalAngles('C', 'Q', 'M', 'C', 'B', 'A');
  d.midpoint('O', 'A', 'E');
  d.onCircle('ω', 'E', 'T', 'Q', 'X');
  d.ordered('A', 'M', 'X');
});

check('jbmo-2018-p4', (d) => {
  d.acute('A', 'B', 'C');
  d.reflection("A'", 'A', 'B', 'C');
  d.reflection("B'", 'B', 'C', 'A');
  d.reflection("C'", 'C', 'A', 'B');
  d.onCircle('u', 'A', 'B', "B'", 'A_1');
  d.onCircle('v', 'A', 'C', "C'", 'A_1');
  d.onCircle('w', 'B', 'C', "C'", 'B_1');
  d.onCircle('x', 'B', 'A', "A'", 'B_1');
  d.onCircle('y', 'C', 'A', "A'", 'C_1');
  d.onCircle('z', 'C', 'B', "B'", 'C_1');
  d.collinear('A', 'A_1', 'P');
  d.collinear('B', 'B_1', 'P');
  d.collinear('C', 'C_1', 'P');
});

check('jbmo-2019-p3', (d) => {
  d.smaller('A', 'B', 'A', 'C');
  d.collinear('A', 'B', 'P');
  d.collinear('A', 'C', 'Q');
  d.equal('P', 'B', 'P', 'C');
  d.equal('Q', 'B', 'Q', 'C');
  d.orthocenter('H', 'A', 'B', 'C');
  d.midpoint('M', 'B', 'C');
  d.midpoint('N', 'P', 'Q');
  d.collinear('H', 'M', 'X');
  d.collinear('A', 'N', 'X');
  d.onCircle('Γ', 'A', 'B', 'C', 'X');
});

check('jbmo-2020-p2', (d) => {
  d.degrees('B', 'A', 'C', 90);
  d.ordered('B', 'E', 'C');
  d.perpendicular('A', 'E', 'B', 'C');
  d.midpoint('B', 'A', 'Z');
  d.onCircle('c', 'A', 'E', 'Z', 'D', 'F');
  d.collinear('Z', 'C', 'D');
  d.midpoint('O', 'D', 'F');
  d.equidistant('O', 'A', 'E', 'Z');
  d.collinear('F', 'E', 'P');
  d.collinear('C', 'Z', 'P');
  d.tangent('c', 'Z', 'T');
  d.collinear('P', 'A', 'T');
  d.cyclic('T', 'E', 'B', 'Z');
});

check('jbmo-2021-p3', (d) => {
  d.acute('A', 'B', 'C');
  d.smaller('A', 'B', 'A', 'C');
  d.smaller('A', 'C', 'B', 'C');
  d.equidistant('O', 'A', 'B', 'C');
  d.ordered('B', 'D', 'C');
  d.perpendicular('A', 'D', 'B', 'C');
  d.collinear('B', 'C', 'E');
  d.collinear('A', 'O', 'E');
  d.perpendicular('K', 'L', 'A', 'O');
  d.collinear('K', 'E', 'L');
  d.collinear('A', 'B', 'K');
  d.collinear('A', 'C', 'L');
  d.onCircle('ω', 'A', 'K', 'L', 'X', 'P');
  d.collinear('A', 'D', 'X');
  d.onCircle('u', 'A', 'B', 'C', 'P');
  d.onCircle('v', 'D', 'E', 'X', 'P');
});

check('jbmo-2022-p2', (d) => {
  d.acute('A', 'B', 'C');
  d.orthocenter('H', 'A', 'B', 'C');
  d.midpoint('H', 'A', 'D');
  d.ordered('B', 'D', 'C');
  d.perpendicular('A', 'D', 'B', 'C');
  d.onCircle('ω', 'B', 'H', 'C');
  d.tangent('ω', 'H', 'S');
  d.ordered('S', 'H', 'T');
  d.collinear('S', 'A', 'B');
  d.collinear('T', 'A', 'C');
  d.midpoint('M', 'B', 'H');
  d.midpoint('N', 'C', 'H');
  d.parallel('S', 'M', 'T', 'N');
});

check('jbmo-2023-p4', (d) => {
  d.acute('A', 'B', 'C');
  d.equidistant('O', 'A', 'B', 'C');
  d.ordered('B', 'D', 'C');
  d.perpendicular('A', 'D', 'B', 'C');
  d.midpoint('M', 'O', 'D');
  d.equidistant('O_b', 'A', 'O', 'C');
  d.equidistant('O_c', 'A', 'O', 'B');
  d.equal('A', 'O', 'A', 'D');
  d.cyclic('A', 'O_b', 'M', 'O_c');
});

check('jbmo-2024-p2', (d) => {
  d.smaller('A', 'B', 'A', 'C');
  d.ordered('A', 'B', 'D');
  d.ordered('A', 'C', 'E');
  d.ordered('B', 'F', 'C');
  d.equidistant('J', 'D', 'E', 'F');
  d.perpendicular('J', 'D', 'A', 'B');
  d.perpendicular('J', 'E', 'A', 'C');
  d.perpendicular('J', 'F', 'B', 'C');
  d.onCircle('ω', 'D', 'E', 'F');
  d.ordered('B', 'P', 'C');
  d.onCircle('u', 'B', 'D', 'P', 'Q');
  d.onCircle('v', 'C', 'E', 'P', 'Q');
  d.collinear('R', 'F', 'J');
  d.perpendicular('A', 'R', 'F', 'J');
  d.collinear('P', 'Q', 'R');
});

check('jbmo-2025-p3', (d) => {
  d.degrees('B', 'A', 'C', 90);
  d.ordered('B', 'D', 'C');
  d.perpendicular('A', 'D', 'B', 'C');
  d.midpoint('E', 'D', 'C');
  d.onCircle('ω', 'A', 'B', 'D', 'F');
  d.collinear('A', 'E', 'F');
  d.collinear('A', 'B', 'X');
  d.collinear('D', 'F', 'X');
  d.equal('X', 'D', 'X', 'C');
});

check('jbmo-2026-p4', (d) => {
  d.smaller('A', 'B', 'A', 'C');
  d.incenter('I', 'A', 'B', 'C');
  d.convex(['A', 'B', 'C'], 'P');
  d.convex(['A', 'B', 'C'], 'Q');
  d.equal('P', 'B', 'P', 'C');
  d.smaller('Q', 'C', 'P', 'C');
  d.equal('Q', 'C', 'Q', 'B');
  d.collinear('B', 'P', 'X');
  d.collinear('C', 'Q', 'X');
  d.onCircle('ω', 'I', 'P', 'Q');
  d.tangent('ω', 'I', 'A');
  d.onCircle('u', 'A', 'B', 'Q', 'Y');
  d.onCircle('v', 'A', 'C', 'P', 'Y');
  d.onCircle('w', 'P', 'Q', 'X', 'Y');
});
