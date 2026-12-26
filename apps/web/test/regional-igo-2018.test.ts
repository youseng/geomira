import { expect } from 'vitest';
import { check } from './regional-geometry';

check('igo-2018-e2', (d) => {
  d.convex(['A_1', 'A_2', 'A_3', 'A_4', 'A_5', 'A_6']);
  d.convex(['B_1', 'B_2', 'B_3', 'B_4', 'B_5', 'B_6']);
  for (const v of ['A_1', 'A_2', 'A_3', 'A_4', 'A_5', 'A_6']) {
    d.convex(['B_1', 'B_2', 'B_3', 'B_4', 'B_5', 'B_6'], v);
  }
  d.parallel('A_1', 'A_2', 'B_1', 'B_2');
  d.parallel('A_2', 'A_3', 'B_2', 'B_3');
  d.parallel('A_3', 'A_4', 'B_3', 'B_4');
  d.parallel('A_4', 'A_5', 'B_4', 'B_5');
  d.parallel('A_5', 'A_6', 'B_5', 'B_6');
  d.parallel('A_6', 'A_1', 'B_6', 'B_1');
  // Both alternating polygons in this figure are convex, in particular simple.
  d.convex(['A_1', 'B_2', 'A_3', 'B_4', 'A_5', 'B_6']);
  d.convex(['B_1', 'A_2', 'B_3', 'A_4', 'B_5', 'A_6']);
  const twiceArea = (a: string, b: string, c: string, e: string, f: string, g: string) =>
    d.side(a, b, c) + d.side(a, c, e) + d.side(a, e, f) + d.side(a, f, g);
  expect(twiceArea('A_1', 'B_2', 'A_3', 'B_4', 'A_5', 'B_6')).toBeCloseTo(
    twiceArea('B_1', 'A_2', 'B_3', 'A_4', 'B_5', 'A_6'),
    8,
  );
});

check('igo-2018-e3', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.parallel('A', 'B', 'D', 'C');
  d.parallel('A', 'D', 'B', 'C');
  d.degrees('A', 'D', 'C', 60);
  d.lengthIs('A', 'D', 2);
  expect(d.length('A', 'B')).toBeCloseTo(Math.sqrt(3) + 1, 8);
  d.midpoint('M', 'A', 'D');
  d.ordered('M', 'K', 'B');
  d.equalAngles('D', 'C', 'K', 'K', 'C', 'B');
});

check('igo-2018-e4', (d) => {
  d.onCircle('ω', 'A', 'B');
  d.ordered('A', 'P', 'B');
  d.ordered('A', 'Q', 'B');
  expect(d.sameSide('A', 'B', 'O_1', 'O_2')).toBe(false);
  for (const [circle, center, foot] of [
    ['u', 'O_1', 'P'],
    ['v', 'O_2', 'Q'],
  ] as const) {
    d.contacts('ω', circle, true);
    expect(d.circle(circle).radius).toBeLessThan(d.circle('ω').radius);
    d.onCircle(circle, foot);
    d.tangent(circle, 'A', 'B');
    d.perpendicular(center, foot, 'A', 'B');
    expect(d.circle(circle).center.x).toBeCloseTo(d.point(center).x, 8);
    expect(d.circle(circle).center.y).toBeCloseTo(d.point(center).y, 8);
  }
  const sum = d.angle('O_1', 'A', 'O_2') + d.angle('O_1', 'B', 'O_2');
  expect(sum).toBeGreaterThan(90);
});

check('igo-2018-i1', (d) => {
  // Only X and Y are named on the paper. The rectangles share WV and ES.
  d.convex(['A', 'U', 'V', 'W']);
  d.convex(['W', 'R', 'S', 'T']);
  d.convex(['E', 'S', 'C', 'F']);
  d.parallel('A', 'U', 'W', 'V');
  d.parallel('A', 'W', 'U', 'V');
  d.perpendicular('A', 'U', 'A', 'W');
  d.parallel('W', 'R', 'T', 'S');
  d.parallel('W', 'T', 'R', 'S');
  d.perpendicular('W', 'T', 'W', 'R');
  d.parallel('E', 'S', 'F', 'C');
  d.parallel('E', 'F', 'S', 'C');
  d.perpendicular('E', 'S', 'S', 'C');
  d.ordered('A', 'W', 'T');
  d.ordered('W', 'V', 'R');
  d.ordered('T', 'E', 'S');
  d.ordered('R', 'S', 'C');
  d.lengthIs('A', 'U', 4);
  d.lengthIs('A', 'W', 2);
  d.lengthIs('W', 'T', 5);
  d.lengthIs('V', 'R', 6);
  d.lengthIs('S', 'C', 3);
  d.lengthIs('C', 'F', 2);
  d.ordered('A', 'X', 'Y', 'C');
  d.perpendicular('V', 'X', 'A', 'C');
  d.perpendicular('E', 'Y', 'A', 'C');
});

check('igo-2018-i2', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.ordered('A', 'P', 'C');
  d.ordered('B', 'P', 'D');
  d.degrees('D', 'A', 'C', 90);
  expect(2 * d.angle('A', 'D', 'B')).toBeCloseTo(d.angle('A', 'C', 'B'), 8);
  expect(d.angle('D', 'B', 'C') + 2 * d.angle('A', 'D', 'C')).toBeCloseTo(180, 8);
  expect(2 * d.length('A', 'P')).toBeCloseTo(d.length('B', 'P'), 8);
});

check('igo-2018-i3', (d) => {
  d.onCircle('ω_1', 'A', 'B', 'D', 'X');
  d.onCircle('ω_2', 'A', 'B', 'C', 'Y');
  d.equidistant('O_1', 'A', 'B', 'D', 'X');
  d.equidistant('O_2', 'A', 'B', 'C', 'Y');
  d.ordered('O_1', 'B', 'C');
  d.ordered('O_2', 'A', 'D');
  d.ordered('A', 'X', 'C');
  d.ordered('B', 'Y', 'D');
  d.equal('C', 'X', 'D', 'Y');
});

check('igo-2018-i5', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.parallel('A', 'B', 'C', 'D');
  d.parallel('A', 'D', 'B', 'C');
  d.degrees('D', 'A', 'C', 90);
  d.ordered('D', 'H', 'C');
  d.perpendicular('A', 'H', 'D', 'C');
  d.ordered('P', 'A', 'C');
  d.onCircle('u', 'A', 'B', 'D');
  d.tangent('u', 'P', 'D');
  d.equalAngles('P', 'B', 'A', 'D', 'B', 'H');
});

check('igo-2018-a1', (d) => {
  d.onCircle('ω_1', 'A', 'B', 'P', 'X', "X'");
  d.onCircle('ω_2', 'A', 'B', 'Q', 'Y', "Y'");
  d.tangent('ω_1', 'P', 'Q');
  d.tangent('ω_2', 'P', 'Q');
  d.collinear('A', 'X', 'Y');
  d.equal('Q', 'Y', 'Q', "Y'");
  expect(d.length("Y'", 'Y')).toBeGreaterThan(0);
  d.collinear("Y'", 'B', "X'");
  d.equal('P', 'X', 'P', "X'");
});

check('igo-2018-a2', (d) => {
  d.acute('A', 'B', 'C');
  d.degrees('B', 'A', 'C', 45);
  d.equidistant('O', 'A', 'B', 'C');
  d.orthocenter('H', 'A', 'B', 'C');
  d.ordered('A', 'D', 'C');
  d.perpendicular('B', 'D', 'A', 'C');
  d.onCircle('u', 'A', 'D', 'H', 'X');
  expect(d.sameSide('A', 'H', 'X', 'D')).toBe(true);
  d.equal('X', 'A', 'X', 'H');
  d.equal('D', 'X', 'D', 'O');
});

check('igo-2018-a4', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.tangentSides(d.circle('u'), ['A', 'B', 'C', 'D']);
  d.ordered('A', 'P', 'C');
  d.ordered('B', 'P', 'D');
  expect(Math.abs(d.angle('A', 'P', 'B') - 90)).toBeGreaterThan(1);
  d.ordered('A', 'K', 'B');
  d.ordered('B', 'L', 'C');
  d.ordered('C', 'M', 'D');
  d.ordered('D', 'N', 'A');
  d.equalAngles('A', 'P', 'K', 'K', 'P', 'B');
  d.equalAngles('B', 'P', 'L', 'L', 'P', 'C');
  d.equalAngles('C', 'P', 'M', 'M', 'P', 'D');
  d.equalAngles('D', 'P', 'N', 'N', 'P', 'A');
  d.cyclic('K', 'L', 'M', 'N');
  d.cyclic('A', 'B', 'C', 'D');
});

check('igo-2018-a5', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.cyclic('A', 'B', 'C', 'D');
  d.onCircle('ω', 'A', 'B', 'C', 'D');
  d.onCircle('u', 'A', 'B', 'E');
  d.onCircle('v', 'C', 'D', 'F');
  d.ordered('C', 'E', 'D');
  d.ordered('A', 'F', 'B');
  d.tangent('u', 'C', 'D');
  d.tangent('v', 'A', 'B');
  d.ordered('A', 'G', 'E');
  d.ordered('D', 'G', 'F');
  d.ordered('B', 'H', 'E');
  d.ordered('C', 'H', 'F');
  d.incenter('I_1', 'A', 'G', 'F');
  d.incenter('I_2', 'B', 'H', 'F');
  d.incenter('I_3', 'C', 'H', 'E');
  d.incenter('I_4', 'D', 'G', 'E');
  d.cyclic('I_1', 'I_2', 'I_3', 'I_4');
});
