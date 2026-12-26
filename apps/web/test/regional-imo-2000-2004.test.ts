import { expect } from 'vitest';
import { check } from './regional-geometry';

check('imo-2000-p1', (d) => {
  d.cyclicOrder('u', 'C', 'A', 'M', 'N');
  d.cyclicOrder('v', 'N', 'M', 'B', 'D');
  d.tangent('u', 'A', 'B');
  d.tangent('v', 'A', 'B');
  d.ordered('C', 'P', 'M', 'Q', 'D');
  d.parallel('C', 'D', 'A', 'B');
  d.ordered('N', 'P', 'A');
  d.ordered('N', 'Q', 'B');
  d.ordered('C', 'A', 'E');
  d.ordered('D', 'B', 'E');
  d.equal('P', 'E', 'Q', 'E');
});

check('imo-2000-p6', (d) => {
  d.acute('A_1', 'A_2', 'A_3');
  d.ordered('A_2', 'K_1', 'A_3');
  d.ordered('A_3', 'K_2', 'A_1');
  d.ordered('A_1', 'K_3', 'A_2');
  d.perpendicular('A_1', 'K_1', 'A_2', 'A_3');
  d.perpendicular('A_2', 'K_2', 'A_3', 'A_1');
  d.perpendicular('A_3', 'K_3', 'A_1', 'A_2');
  d.ordered('A_2', 'L_1', 'A_3');
  d.ordered('A_3', 'L_2', 'A_1');
  d.ordered('A_1', 'L_3', 'A_2');
  d.onCircle('ω', 'L_1', 'L_2', 'L_3');
  d.tangentSides(d.circle('ω'), ['A_1', 'A_2', 'A_3']);
  for (const [name, a, b, p, q] of [
    ['l_1', 'L_2', 'L_3', 'K_2', 'K_3'],
    ['l_2', 'L_3', 'L_1', 'K_3', 'K_1'],
    ['l_3', 'L_1', 'L_2', 'K_1', 'K_2'],
  ] as const) {
    const { p: origin, d: v } = d.line(name);
    const u = d.vector(a, b);
    for (const k of [p, q]) {
      const w = d.vector(a, k);
      const scale = (2 * (u.x * w.x + u.y * w.y)) / (u.x * u.x + u.y * u.y);
      const x = d.point(a).x + scale * u.x - w.x;
      const y = d.point(a).y + scale * u.y - w.y;
      expect((x - origin.x) * v.y - (y - origin.y) * v.x).toBeCloseTo(0, 8);
    }
  }
  d.onLine('l_1', 'Y');
  d.onLine('l_1', 'Z');
  d.onLine('l_2', 'Z');
  d.onLine('l_2', 'X');
  d.onLine('l_3', 'X');
  d.onLine('l_3', 'Y');
  d.onCircle('ω', 'X', 'Y', 'Z');
});

check('imo-2001-p1', (d) => {
  d.acute('A', 'B', 'C');
  d.equidistant('O', 'A', 'B', 'C');
  d.ordered('B', 'P', 'C');
  d.perpendicular('A', 'P', 'B', 'C');
  expect(d.angle('B', 'C', 'A')).toBeGreaterThanOrEqual(d.angle('A', 'B', 'C') + 30);
  expect(d.angle('C', 'A', 'B') + d.angle('C', 'O', 'P')).toBeLessThan(90);
});

check('imo-2001-p5', (d) => {
  d.ordered('B', 'P', 'C');
  d.ordered('C', 'Q', 'A');
  d.equalAngles('B', 'A', 'P', 'P', 'A', 'C');
  d.equalAngles('A', 'B', 'Q', 'Q', 'B', 'C');
  d.degrees('B', 'A', 'C', 60);
  expect(d.length('A', 'B') + d.length('B', 'P')).toBeCloseTo(
    d.length('A', 'Q') + d.length('Q', 'B'),
    8,
  );
});

check('imo-2002-p2', (d) => {
  d.midpoint('O', 'B', 'C');
  d.onCircle('ω', 'A', 'B', 'C', 'D', 'E', 'F');
  d.equidistant('O', 'A', 'B', 'C', 'D', 'E', 'F');
  expect(d.angle('A', 'O', 'C')).toBeGreaterThan(60);
  d.equidistant('E', 'A', 'O');
  d.equidistant('F', 'A', 'O');
  d.equidistant('D', 'A', 'B');
  expect(d.sameSide('A', 'B', 'D', 'C')).toBe(false);
  d.parallel('O', 'J', 'A', 'D');
  d.collinear('A', 'C', 'J');
  d.incenter('J', 'C', 'E', 'F');
});

check('imo-2003-p3', (d) => {
  d.convex(['A', 'B', 'C', 'D', 'E', 'F']);
  d.midpoint('M_1', 'A', 'B');
  d.midpoint('M_2', 'B', 'C');
  d.midpoint('M_3', 'C', 'D');
  d.midpoint('M_4', 'D', 'E');
  d.midpoint('M_5', 'E', 'F');
  d.midpoint('M_6', 'F', 'A');
  for (const [p, q, a, b, c, e] of [
    ['M_1', 'M_4', 'A', 'B', 'D', 'E'],
    ['M_2', 'M_5', 'B', 'C', 'E', 'F'],
    ['M_3', 'M_6', 'C', 'D', 'F', 'A'],
  ] as const) {
    expect(d.length(p, q)).toBeCloseTo((Math.sqrt(3) * (d.length(a, b) + d.length(c, e))) / 2, 8);
  }
  d.equalAngles('F', 'A', 'B', 'A', 'B', 'C');
  d.equalAngles('A', 'B', 'C', 'B', 'C', 'D');
  d.equalAngles('B', 'C', 'D', 'C', 'D', 'E');
  d.equalAngles('C', 'D', 'E', 'D', 'E', 'F');
  d.equalAngles('D', 'E', 'F', 'E', 'F', 'A');
});

check('imo-2003-p4', (d) => {
  d.cyclicOrder('ω', 'A', 'B', 'C', 'D');
  d.collinear('A', 'B', 'P');
  d.collinear('B', 'C', 'Q');
  d.collinear('C', 'A', 'R');
  d.perpendicular('D', 'P', 'A', 'B');
  d.perpendicular('D', 'Q', 'B', 'C');
  d.perpendicular('D', 'R', 'C', 'A');
  d.equalAngles('A', 'B', 'X', 'X', 'B', 'C');
  d.equalAngles('C', 'D', 'X', 'X', 'D', 'A');
  d.ordered('A', 'X', 'C');
  d.equal('R', 'P', 'R', 'Q');
});

check('imo-2004-p1', (d) => {
  d.acute('A', 'B', 'C');
  expect(Math.abs(d.length('A', 'B') - d.length('A', 'C'))).toBeGreaterThan(0);
  d.midpoint('O', 'B', 'C');
  d.ordered('A', 'M', 'B');
  d.ordered('A', 'N', 'C');
  d.onCircle('ω', 'B', 'C', 'M', 'N');
  d.equidistant('O', 'B', 'C', 'M', 'N');
  d.equalAngles('B', 'A', 'R', 'R', 'A', 'C');
  d.equalAngles('M', 'O', 'R', 'R', 'O', 'N');
  d.onCircle('u', 'B', 'M', 'R', 'T');
  d.onCircle('v', 'C', 'N', 'R', 'T');
  d.ordered('B', 'T', 'C');
});

check('imo-2004-p5', (d) => {
  d.convex(['A', 'B', 'C', 'D'], 'P');
  expect(Math.abs(d.angle('A', 'B', 'D') - d.angle('D', 'B', 'C'))).toBeGreaterThan(0);
  expect(Math.abs(d.angle('C', 'D', 'B') - d.angle('B', 'D', 'A'))).toBeGreaterThan(0);
  d.equalAngles('P', 'B', 'C', 'D', 'B', 'A');
  d.equalAngles('P', 'D', 'C', 'B', 'D', 'A');
  d.cyclic('A', 'B', 'C', 'D');
  d.equal('A', 'P', 'C', 'P');
});
