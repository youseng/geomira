import { expect } from 'vitest';
import { check } from './regional-geometry';

check('chinatst-2022-p1', (d) => {
  d.convex(['A', 'B', 'C', 'D', 'E', 'F']);
  d.cyclicOrder('ω', 'A', 'B', 'C', 'D', 'E', 'F');
  d.ordered('A', 'B', 'G');
  d.ordered('D', 'C', 'G');
  d.ordered('A', 'F', 'H');
  d.ordered('D', 'E', 'H');
  d.equidistant('M', 'B', 'C', 'G');
  d.equidistant('N', 'E', 'F', 'H');
  d.ordered('B', 'T', 'E');
  d.ordered('C', 'T', 'F');
  d.collinear('M', 'N', 'T');
});

check('chinatst-2022-p4', (d) => {
  d.acute('A', 'B', 'C');
  expect(d.angle('A', 'C', 'B')).toBeGreaterThan(2 * d.angle('A', 'B', 'C'));
  d.incenter('I', 'A', 'B', 'C');
  d.reflection('K', 'I', 'B', 'C');
  d.ordered('B', 'A', 'D');
  d.ordered('K', 'C', 'D');
  d.parallel('B', 'E', 'C', 'I');
  d.onCircle('ω', 'A', 'B', 'C', 'E');
  expect(d.sameSide('B', 'C', 'O', 'E')).toBe(false);
  d.equidistant('O', 'A', 'B', 'C');
  d.parallel('A', 'F', 'B', 'C');
  d.collinear('B', 'E', 'F');
  d.equal('B', 'F', 'C', 'E');
  d.equal('A', 'D', 'F', 'K');
});

check('chinatst-2022-p8', (d) => {
  d.convex(['A', 'B', 'C']);
  d.smaller('A', 'B', 'A', 'C');
  d.smaller('A', 'C', 'B', 'C');
  for (const angle of [d.angle('A', 'B', 'C'), d.angle('B', 'C', 'A'), d.angle('C', 'A', 'B')]) {
    expect(Math.abs(angle - 90)).toBeGreaterThan(1);
  }
  d.onCircle('ω', 'A', 'B', 'C', 'Q_1', 'Q_2');
  d.collinear('P_1', 'P_2', 'Q_1');
  d.collinear('P_1', 'P_2', 'Q_2');
  expect(d.length('P_1', 'P_2')).toBeGreaterThan(0.01);
  expect(d.length('Q_1', 'Q_2')).toBeGreaterThan(0.01);
  for (const i of ['1', '2']) {
    const p = 'P_' + i,
      q = 'Q_' + i,
      u = 'D_' + i,
      v = 'E_' + i,
      z = 'F_' + i,
      x = 'X_' + i,
      y = 'Y_' + i;
    d.onCircle('ω', u, v, z);
    d.collinear('A', p, u);
    d.collinear('B', p, v);
    d.collinear('C', p, z);
    expect(
      Math.min(d.length('A', u), d.length('B', v), d.length('C', z), d.length(u, v)),
    ).toBeGreaterThan(0.01);
    d.perpendicular(u, v, u, z);
    d.equal(u, v, u, z);
    d.collinear('A', 'B', x);
    d.collinear('A', 'C', y);
    d.perpendicular(q, x, 'A', 'B');
    d.perpendicular(q, y, 'A', 'C');
    d.collinear(x, y, 'W');
  }
  const circle = d.circle('ν');
  for (const [u, v] of [
    ['A', 'B'],
    ['B', 'C'],
    ['A', 'C'],
  ] as const) {
    const a = d.point(u),
      b = d.point(v);
    expect(
      Math.hypot((a.x + b.x) / 2 - circle.center.x, (a.y + b.y) / 2 - circle.center.y),
    ).toBeCloseTo(circle.radius, 8);
  }
  d.onCircle('ν', 'W');
});

check('chinatst-2022-p13', (d) => {
  const outside = d.circle('Γ_1'),
    inside = d.circle('Γ_2');
  expect(
    Math.hypot(outside.center.x - inside.center.x, outside.center.y - inside.center.y) +
      inside.radius,
  ).toBeLessThan(outside.radius);
  d.onCircle('Γ_1', 'A', 'B');
  d.onCircle('Γ_2', 'C', 'D');
  d.onLine('g', 'A');
  d.onLine('g', 'B');
  d.onLine('g', 'C');
  d.onLine('g', 'D');
  d.ordered('A', 'C', 'D', 'B');
});

check('chinatst-2022-p20', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.incenter('I', 'A', 'B', 'C');
  d.incenter('J', 'A', 'D', 'C');
  d.ordered('A', 'P', 'C');
  d.ordered('B', 'P', 'D');
  d.collinear('I', 'J', 'P');
  d.perpendicular('P', 'E', 'B', 'D');
  d.perpendicular('P', 'F', 'B', 'D');
  expect(d.segmentDistance('E', 'B', 'A')).toBeCloseTo(d.segmentDistance('E', 'D', 'A'), 8);
  expect(d.sameSide('A', 'B', 'D', 'E')).not.toBe(d.sameSide('A', 'D', 'B', 'E'));
  expect(d.segmentDistance('F', 'B', 'C')).toBeCloseTo(d.segmentDistance('F', 'D', 'C'), 8);
  expect(d.sameSide('C', 'B', 'D', 'F')).not.toBe(d.sameSide('C', 'D', 'B', 'F'));
  d.midpoint('P', 'E', 'F');
});
