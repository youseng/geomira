import { expect } from 'vitest';
import { check } from './regional-geometry';

check('imo-1963-p3', (d) => {
  d.convex(['A', 'B', 'C', 'D', 'E', 'F']);
  d.degrees('F', 'A', 'B', 120);
  d.degrees('A', 'B', 'C', 120);
  d.degrees('B', 'C', 'D', 120);
  d.degrees('C', 'D', 'E', 120);
  d.degrees('D', 'E', 'F', 120);
  d.degrees('E', 'F', 'A', 120);
  d.equal('A', 'B', 'B', 'C');
  d.equal('B', 'C', 'C', 'D');
  d.equal('C', 'D', 'D', 'E');
  d.equal('D', 'E', 'E', 'F');
  d.equal('E', 'F', 'F', 'A');
});

check('imo-1964-p3', (d) => {
  d.convex(['A', 'B', 'C']);
  d.incenter('I', 'A', 'B', 'C');
  d.tangent('u', 'A', 'B');
  d.tangent('u', 'B', 'C');
  d.tangent('u', 'C', 'A');
  d.ordered('A', 'D', 'F', 'B');
  d.ordered('B', 'G', 'J', 'C');
  d.ordered('C', 'K', 'E', 'A');
  d.parallel('D', 'E', 'B', 'C');
  d.parallel('F', 'G', 'C', 'A');
  d.parallel('J', 'K', 'A', 'B');
  d.tangent('u', 'D', 'E');
  d.tangent('u', 'F', 'G');
  d.tangent('u', 'J', 'K');
  for (const [k, a, b, c] of [
    ['u_1', 'A', 'D', 'E'],
    ['u_2', 'B', 'F', 'G'],
    ['u_3', 'C', 'J', 'K'],
  ] as const) {
    d.tangent(k, a, b);
    d.tangent(k, b, c);
    d.tangent(k, c, a);
    const center = d.circle(k).center;
    for (const [p, q, r] of [
      [a, b, c],
      [b, c, a],
      [c, a, b],
    ] as const) {
      const v = d.vector(p, q),
        w = d.point(p);
      const side = v.x * (center.y - w.y) - v.y * (center.x - w.x);
      expect(side * d.side(p, q, r)).toBeGreaterThan(0);
    }
  }
});

check('imo-1965-p5', (d) => {
  d.convex(['O', 'A', 'B']);
  d.ordered('A', 'M', 'B');
  expect(d.angle('A', 'O', 'B')).toBeLessThan(90);
  expect(d.length('M', 'O')).toBeGreaterThan(0);
  d.ordered('O', 'P', 'A');
  d.ordered('O', 'Q', 'B');
  d.perpendicular('M', 'P', 'O', 'A');
  d.perpendicular('M', 'Q', 'O', 'B');
  d.orthocenter('H', 'O', 'P', 'Q');
  d.perpendicular('O', 'H', 'P', 'Q');
});

check('imo-1966-p2', (d) => {
  d.convex(['A', 'B', 'C']);
  const a = d.length('B', 'C'),
    b = d.length('C', 'A');
  const alpha = (d.angle('B', 'A', 'C') * Math.PI) / 180,
    beta = (d.angle('A', 'B', 'C') * Math.PI) / 180,
    gamma = (d.angle('A', 'C', 'B') * Math.PI) / 180;
  expect(a + b).toBeCloseTo(Math.tan(gamma / 2) * (a * Math.tan(alpha) + b * Math.tan(beta)), 8);
  d.equal('B', 'C', 'C', 'A');
});

check('imo-1966-p6', (d) => {
  d.convex(['A', 'B', 'C']);
  d.ordered('B', 'K', 'C');
  d.ordered('C', 'L', 'A');
  d.ordered('A', 'M', 'B');
  const areas = [d.side('A', 'M', 'L'), d.side('B', 'K', 'M'), d.side('C', 'L', 'K')].map(Math.abs);
  expect(Math.min(...areas)).toBeGreaterThan(0);
  expect(Math.min(...areas)).toBeLessThanOrEqual(Math.abs(d.side('A', 'B', 'C')) / 4);
});

check('imo-1967-p1', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.parallel('A', 'B', 'C', 'D');
  d.parallel('A', 'D', 'B', 'C');
  d.lengthIs('A', 'D', 1);
  d.acute('A', 'B', 'D');
  for (const [k, v] of [
    ['u', 'A'],
    ['v', 'B'],
    ['w', 'C'],
    ['z', 'D'],
  ] as const) {
    const { center, radius } = d.circle(k);
    expect(center).toMatchObject({ x: d.point(v).x, y: d.point(v).y });
    expect(radius).toBeCloseTo(1, 8);
  }
  // For the two congruent acute triangles, compare the circumradius with one.
  const alpha = (d.angle('B', 'A', 'D') * Math.PI) / 180;
  const radius = d.length('B', 'D') / (2 * Math.sin(alpha));
  expect(radius <= 1).toBe(d.length('A', 'B') <= Math.cos(alpha) + Math.sqrt(3) * Math.sin(alpha));
});

check('imo-1967-p4', (d) => {
  d.acute('A_0', 'B_0', 'C_0');
  d.acute('A_1', 'B_1', 'C_1');
  d.acute('A', 'B', 'C');
  d.ordered('B', 'A_0', 'C');
  d.ordered('C', 'B_0', 'A');
  d.ordered('A', 'C_0', 'B');
  d.equalAngles('B', 'A', 'C', 'B_1', 'A_1', 'C_1');
  d.equalAngles('A', 'B', 'C', 'A_1', 'B_1', 'C_1');
  d.equalAngles('B', 'C', 'A', 'B_1', 'C_1', 'A_1');
});

check('imo-1968-p1', (d) => {
  d.convex(['A', 'B', 'C']);
  const n = d.length('B', 'C');
  expect(n).toBeGreaterThan(0);
  expect(n).toBeCloseTo(Math.round(n), 8);
  d.lengthIs('C', 'A', n + 1);
  d.lengthIs('A', 'B', n + 2);
  expect(d.angle('A', 'C', 'B')).toBeCloseTo(2 * d.angle('B', 'A', 'C'), 8);
});

check('imo-1969-p4', (d) => {
  d.onCircle('γ', 'A', 'B', 'C');
  d.midpoint('O', 'A', 'B');
  d.equidistant('O', 'A', 'B', 'C');
  d.degrees('A', 'C', 'B', 90);
  d.ordered('A', 'D', 'B');
  d.perpendicular('C', 'D', 'A', 'B');
  d.tangent('γ_1', 'A', 'B');
  d.tangent('γ_1', 'B', 'C');
  d.tangent('γ_1', 'C', 'A');
  d.incenter('I', 'A', 'B', 'C');
  expect(d.circle('γ_1').center).toMatchObject({ x: d.point('I').x, y: d.point('I').y });
  for (const [k, p, v] of [
    ['γ_2', 'I_2', 'A'],
    ['γ_3', 'I_3', 'B'],
  ] as const) {
    const center = d.circle(k).center;
    expect(center).toMatchObject({ x: d.point(p).x, y: d.point(p).y });
    expect(d.sameSide('C', 'D', p, v)).toBe(true);
    expect(d.sameSide('A', 'B', p, 'C')).toBe(true);
    d.tangent(k, 'A', 'B');
    d.tangent(k, 'C', 'D');
    d.contacts(k, 'γ', true);
    expect(d.circle(k).radius).toBeLessThan(d.length('C', 'D'));
    expect(d.circle(k).radius).toBeLessThan(d.length('D', v));
  }
  d.touches('γ_1', 't');
  d.touches('γ_2', 't');
  d.touches('γ_3', 't');
  expect(d.lineDistance('t', 'D')).toBeGreaterThan(0);
});
