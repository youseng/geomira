import { expect } from 'vitest';
import { check } from './regional-geometry';

check('imo-2010-p2', (d) => {
  d.incenter('I', 'A', 'B', 'C');
  d.ordered('A', 'I', 'D');
  d.ordered('B', 'F', 'C');
  d.onCircle('Γ', 'A', 'B', 'C', 'D', 'E');
  expect(d.sameSide('B', 'C', 'E', 'D')).toBe(true);
  expect(d.sameSide('B', 'C', 'E', 'A')).toBe(false);
  d.equalAngles('B', 'A', 'F', 'C', 'A', 'E');
  d.midpoint('G', 'I', 'F');
  expect(d.angle('B', 'A', 'F')).toBeLessThan(d.angle('B', 'A', 'C') / 2);
});

check('imo-2010-p4', (d) => {
  d.convex(['A', 'B', 'C'], 'P');
  d.ordered('A', 'P', 'K');
  d.ordered('B', 'P', 'L');
  d.ordered('C', 'P', 'M');
  d.onCircle('Γ', 'A', 'B', 'C', 'K', 'L', 'M');
  d.tangent('Γ', 'C', 'S');
  d.collinear('A', 'B', 'S');
  d.equal('S', 'C', 'S', 'P');
  d.equal('M', 'K', 'M', 'L');
});

check('imo-2011-p6', (d) => {
  d.acute('A', 'B', 'C');
  d.onCircle('Γ', 'A', 'B', 'C', 'T');
  d.onLine('l', 'T');
  d.touches('Γ', 'l');
  const tangent = d.line('l');
  for (const [name, a, b, p, q] of [
    ['l_a', 'B', 'C', 'Y', 'Z'],
    ['l_b', 'C', 'A', 'Z', 'X'],
    ['l_c', 'A', 'B', 'X', 'Y'],
  ] as const) {
    const origin = d.point(a);
    const u = d.vector(a, b);
    for (const vertex of [p, q]) {
      d.onLine(name, vertex);
      // Reflect each end of this side back onto the original tangent.
      const v = d.vector(a, vertex);
      const scale = (2 * (u.x * v.x + u.y * v.y)) / (u.x * u.x + u.y * u.y);
      const dx = origin.x + scale * u.x - v.x - tangent.p.x;
      const dy = origin.y + scale * u.y - v.y - tangent.p.y;
      expect(dx * tangent.d.y - dy * tangent.d.x).toBeCloseTo(0, 8);
    }
  }
  d.onCircle('w', 'X', 'Y', 'Z');
  d.contacts('w', 'Γ', true);
});

check('imo-2012-p1', (d) => {
  d.ordered('B', 'M', 'C');
  d.ordered('A', 'B', 'K');
  d.ordered('A', 'C', 'L');
  d.equidistant('J', 'M', 'K', 'L');
  d.perpendicular('J', 'M', 'B', 'C');
  d.perpendicular('J', 'K', 'A', 'B');
  d.perpendicular('J', 'L', 'A', 'C');
  d.onCircle('w', 'M', 'K', 'L');
  d.tangent('w', 'A', 'B');
  d.tangent('w', 'A', 'C');
  d.tangent('w', 'B', 'C');
  d.collinear('L', 'M', 'F');
  d.collinear('B', 'J', 'F');
  d.collinear('K', 'M', 'G');
  d.collinear('C', 'J', 'G');
  d.collinear('A', 'F', 'S');
  d.collinear('B', 'C', 'S');
  d.collinear('A', 'G', 'T');
  d.collinear('B', 'C', 'T');
  d.midpoint('M', 'S', 'T');
});

check('imo-2012-p5', (d) => {
  d.perpendicular('A', 'C', 'B', 'C');
  d.ordered('A', 'D', 'B');
  d.perpendicular('C', 'D', 'A', 'B');
  d.ordered('C', 'X', 'D');
  d.ordered('A', 'K', 'X');
  d.ordered('B', 'L', 'X');
  d.equal('B', 'K', 'B', 'C');
  d.equal('A', 'L', 'A', 'C');
  d.collinear('A', 'L', 'M');
  d.collinear('B', 'K', 'M');
  d.equal('M', 'K', 'M', 'L');
});

check('imo-2013-p3', (d) => {
  for (const [a, b, c, f, o, r] of [
    ['A', 'B', 'C', 'A_1', 'J_1', 'e_a'],
    ['B', 'C', 'A', 'B_1', 'J_2', 'e_b'],
    ['C', 'A', 'B', 'C_1', 'J_3', 'e_c'],
  ] as const) {
    d.ordered(b, f, c);
    d.perpendicular(o, f, b, c);
    expect(d.sameSide(b, c, o, a)).toBe(false);
    d.onCircle(r, f);
    const { center } = d.circle(r);
    expect(center.x).toBeCloseTo(d.point(o).x, 8);
    expect(center.y).toBeCloseTo(d.point(o).y, 8);
    for (const x of [b, c]) {
      d.tangent(r, a, x);
      const u = d.vector(a, x);
      const v = d.vector(a, o);
      expect(u.x * v.x + u.y * v.y).toBeGreaterThan(u.x * u.x + u.y * u.y);
    }
  }
  d.equidistant('K', 'A_1', 'B_1', 'C_1');
  d.onCircle('w', 'A', 'B', 'C', 'K');
  const angles = [d.angle('A', 'B', 'C'), d.angle('B', 'C', 'A'), d.angle('C', 'A', 'B')];
  expect(Math.max(...angles)).toBeCloseTo(90, 8);
});

check('imo-2013-p4', (d) => {
  d.acute('A', 'B', 'C');
  d.orthocenter('H', 'A', 'B', 'C');
  d.ordered('B', 'W', 'C');
  d.ordered('C', 'M', 'A');
  d.ordered('A', 'N', 'B');
  d.perpendicular('B', 'M', 'A', 'C');
  d.perpendicular('C', 'N', 'A', 'B');
  d.onCircle('ω_1', 'B', 'W', 'N', 'X');
  d.onCircle('ω_2', 'C', 'W', 'M', 'Y');
  expect(d.length('W', 'X')).toBeCloseTo(2 * d.circle('ω_1').radius, 8);
  expect(d.length('W', 'Y')).toBeCloseTo(2 * d.circle('ω_2').radius, 8);
  d.collinear('X', 'Y', 'H');
});

check('imo-2014-p3', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.perpendicular('A', 'B', 'B', 'C');
  d.perpendicular('A', 'D', 'D', 'C');
  d.collinear('B', 'H', 'D');
  d.perpendicular('A', 'H', 'B', 'D');
  d.ordered('A', 'S', 'B');
  d.ordered('A', 'T', 'D');
  d.convex(['S', 'C', 'T'], 'H');
  expect(d.angle('C', 'H', 'S') - d.angle('C', 'S', 'B')).toBeCloseTo(90, 8);
  expect(d.angle('T', 'H', 'C') - d.angle('D', 'T', 'C')).toBeCloseTo(90, 8);
  d.onCircle('u', 'S', 'H', 'T');
  d.tangent('u', 'B', 'D');
});

check('imo-2014-p4', (d) => {
  d.acute('A', 'B', 'C');
  d.ordered('B', 'P', 'C');
  d.ordered('B', 'Q', 'C');
  d.equalAngles('P', 'A', 'B', 'B', 'C', 'A');
  d.equalAngles('C', 'A', 'Q', 'A', 'B', 'C');
  d.midpoint('P', 'A', 'M');
  d.midpoint('Q', 'A', 'N');
  d.onCircle('w', 'A', 'B', 'C');
});
