import { expect } from 'vitest';
import { check } from './regional-geometry';

check('igo-2015-e2', (d) => {
  d.degrees('B', 'A', 'C', 60);
  d.ordered('B', 'M', 'C');
  d.ordered('A', 'N', 'C');
  d.ordered('A', 'K', 'B');
  d.equal('B', 'K', 'K', 'M');
  d.equal('K', 'M', 'M', 'N');
  d.equal('M', 'N', 'N', 'C');
  expect(d.length('A', 'N')).toBeCloseTo(2 * d.length('A', 'K'), 8);
});

check('igo-2015-e3', (d) => {
  d.degrees('A', 'B', 'C', 90);
  d.degrees('B', 'C', 'D', 30);
  d.equal('A', 'B', 'C', 'D');
  expect(d.length('B', 'C')).toBeCloseTo(2 * d.length('A', 'D'), 8);
  d.degrees('B', 'A', 'D', 30);
});

check('igo-2015-e4', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.parallel('A', 'B', 'C', 'D');
  d.parallel('B', 'C', 'A', 'D');
  d.perpendicular('A', 'B', 'B', 'C');
  d.ordered('A', 'M', 'B');
  d.ordered('B', 'N', 'C');
  d.ordered('C', 'P', 'D');
  d.ordered('D', 'Q', 'A');
  const area = Math.abs(d.side('A', 'Q', 'M'));
  expect(Math.abs(d.side('B', 'M', 'N'))).toBeCloseTo(area, 8);
  expect(Math.abs(d.side('C', 'N', 'P'))).toBeCloseTo(area, 8);
  expect(Math.abs(d.side('D', 'P', 'Q'))).toBeCloseTo(area, 8);
  d.parallel('M', 'N', 'P', 'Q');
  d.parallel('N', 'P', 'M', 'Q');
});

check('igo-2015-i1', (d) => {
  d.onCircle('ω', 'P', 'A', 'B');
  d.equidistant('O', 'P', 'A', 'B');
  d.smaller('O', 'Q', 'O', 'A');
  d.degrees('P', 'A', 'Q', 90);
  d.equal('P', 'Q', 'B', 'Q');
  expect(d.angle('A', 'Q', 'B') - d.angle('P', 'Q', 'A')).toBeCloseTo(d.angle('A', 'O', 'B'), 8);
});

check('igo-2015-i2', (d) => {
  d.acute('A', 'B', 'C');
  d.ordered('A', 'H', 'C');
  d.perpendicular('B', 'H', 'A', 'C');
  d.midpoint('D', 'A', 'B');
  d.midpoint('E', 'A', 'C');
  d.reflection('F', 'H', 'E', 'D');
  d.equidistant('O', 'A', 'B', 'C');
  d.collinear('B', 'F', 'O');
});

check('igo-2015-i3', (d) => {
  d.midpoint('M', 'B', 'C');
  d.midpoint('N', 'A', 'C');
  d.midpoint('K', 'A', 'B');
  d.onCircle('ω_C', 'A', 'B', 'X');
  d.onCircle('ω_B', 'A', 'C', 'Y');
  d.equidistant('K', 'A', 'B', 'X');
  d.equidistant('N', 'A', 'C', 'Y');
  expect(d.sameSide('A', 'B', 'X', 'C')).toBe(false);
  expect(d.sameSide('A', 'C', 'Y', 'B')).toBe(false);
  d.ordered('M', 'K', 'X');
  d.ordered('M', 'N', 'Y');
  d.tangent('ω_C', 'X', 'Z');
  d.tangent('ω_B', 'Y', 'Z');
  d.perpendicular('X', 'Z', 'X', 'K');
  d.perpendicular('Y', 'Z', 'Y', 'N');
  d.perpendicular('A', 'Z', 'B', 'C');
});

check('igo-2015-i4', (d) => {
  d.equal('A', 'B', 'B', 'C');
  d.equal('A', 'B', 'A', 'C');
  d.equidistant('O', 'A', 'B', 'C', 'P');
  d.cyclicOrder('ω', 'A', 'B', 'P', 'C');
  expect(d.sameSide('B', 'C', 'A', 'P')).toBe(false);
  d.ordered('A', 'B', 'K');
  d.ordered('A', 'C', 'L');
  d.ordered('K', 'P', 'L');
  d.tangent('ω', 'K', 'L');
  d.perpendicular('O', 'P', 'K', 'L');
  expect(d.angle('K', 'O', 'L')).toBeGreaterThan(90);
});

check('igo-2015-a1', (d) => {
  d.onCircle('ω_1', 'A', 'B', 'Y');
  d.onCircle('ω_2', 'A', 'B', 'X', "X'", 'K');
  d.equidistant('O_1', 'A', 'B', 'Y');
  d.equidistant('O_2', 'A', 'B', 'X', "X'", 'K');
  d.degrees('X', 'B', 'Y', 90);
  d.collinear('O_1', 'X', "X'");
  d.collinear("X'", 'Y', 'K');
  d.equal('X', 'A', 'X', 'K');
});

check('igo-2015-a2', (d) => {
  d.equal('A', 'B', 'B', 'C');
  d.equal('A', 'B', 'A', 'C');
  d.equidistant('O', 'A', 'B', 'C', 'P');
  d.cyclicOrder('ω', 'A', 'B', 'P', 'C');
  expect(d.sameSide('B', 'C', 'A', 'P')).toBe(false);
  d.ordered('A', 'B', 'K');
  d.ordered('A', 'C', 'L');
  d.ordered('K', 'P', 'L');
  d.tangent('ω', 'K', 'L');
  d.perpendicular('O', 'P', 'K', 'L');
  expect(d.angle('K', 'O', 'L')).toBeGreaterThan(90);
});

check('igo-2015-a3', (d) => {
  d.orthocenter('H', 'A', 'B', 'C');
  d.ordered('B', 'D', 'E', 'C');
  d.ordered('A', 'B', 'Z');
  d.ordered('A', 'C', 'X');
  d.ordered('Z', 'D', 'H');
  d.ordered('X', 'E', 'H');
  d.perpendicular('H', 'D', 'H', 'E');
  d.parallel('Y', 'D', 'A', 'C');
  d.parallel('Y', 'E', 'A', 'B');
  d.collinear('X', 'Y', 'Z');
});

check('igo-2015-a4', (d) => {
  for (const [p, q, r] of [
    ['A', 'B', 'C'],
    ['B', 'C', 'A'],
    ['C', 'A', 'B'],
  ] as const) {
    d.ordered(p + '_2', p, p + '_1');
    d.ordered(p + '_4', p, p + '_3');
    d.collinear(p, p + '_1', r);
    d.collinear(p, p + '_3', q);
    d.onCircle('c_' + p + q, q, p + '_1', p + '_2');
    d.onCircle('c_' + p + r, r, p + '_3', p + '_4');
    d.equidistant(p, q, p + '_1', p + '_2');
    d.equidistant(p, r, p + '_3', p + '_4');
  }
  d.onCircle('u', 'A_1', 'A_3', 'B_1', 'B_3', 'C_1', 'C_3');
  d.onCircle('v', 'A_2', 'A_4', 'B_2', 'B_4', 'C_2', 'C_4');
  d.lengthIs('A', 'B_1', 0);
  d.lengthIs('A', 'C_3', 0);
  d.lengthIs('B', 'C_1', 0);
  d.lengthIs('B', 'A_3', 0);
  d.lengthIs('C', 'A_1', 0);
  d.lengthIs('C', 'B_3', 0);
});

check('igo-2015-a5', (d) => {
  for (const [a, b, c] of [
    ['A', 'B', 'C'],
    ['B', 'C', 'A'],
    ['C', 'A', 'B'],
  ] as const) {
    const p = a + '_1',
      q = b + '_2';
    d.convex([a, b, p, q]);
    d.perpendicular(a, b, b, p);
    d.parallel(a, b, p, q);
    d.parallel(b, p, a, q);
    expect(d.side(a, b, p) * d.side(a, b, c)).toBeLessThan(0);
    d.perpendicular(c + "'", p, p, c + '_2');
    d.perpendicular(c + "'", q, q, c + '_1');
    d.collinear(c, c + "'", 'T');
  }
});
