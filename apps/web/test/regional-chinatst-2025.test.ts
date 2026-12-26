import { expect } from 'vitest';
import { check } from './regional-geometry';

check('chinatst-2025-p2', (d) => {
  d.convex(['A', 'B', 'C']);
  d.midpoint('D', 'B', 'C');
  d.orthocenter('H', 'A', 'B', 'C');
  d.onCircle('ν', 'P', 'D');
  const circle = d.circle('ν');
  for (const [u, v] of [
    ['A', 'B'],
    ['A', 'C'],
  ] as const) {
    const a = d.point(u),
      b = d.point(v);
    expect(
      Math.hypot((a.x + b.x) / 2 - circle.center.x, (a.y + b.y) / 2 - circle.center.y),
    ).toBeCloseTo(circle.radius, 8);
  }
  d.collinear('B', 'C', 'Q');
  d.perpendicular('A', 'P', 'P', 'Q');
  d.collinear('P', 'Q', 'X');
  d.perpendicular('A', 'X', 'A', 'Q');
  d.midpoint('M', 'A', 'Q');
  d.perpendicular('H', 'X', 'D', 'M');
});

check('chinatst-2025-p8', (d) => {
  d.convex(['A_1', 'A_2', 'A_3', 'A_4']);
  const circle = d.circle('ω_2'),
    a = d.point('A_4');
  expect(
    Math.abs(Math.hypot(a.x - circle.center.x, a.y - circle.center.y) - circle.radius),
  ).toBeGreaterThan(0.01);
  for (const i of [1, 2, 3, 4]) {
    const j = (i % 4) + 1,
      k = ((i + 1) % 4) + 1,
      l = ((i + 2) % 4) + 1;
    const u = 'A_' + String(i),
      v = 'A_' + String(j),
      w = 'A_' + String(k),
      z = 'A_' + String(l),
      b = 'B_' + String(i),
      c = 'C_' + String(i),
      t = 'T_' + String(i);
    const p = d.vector(u, v),
      q = d.vector(w, z);
    expect(Math.abs(p.x * q.y - p.y * q.x)).toBeGreaterThan(0.01);
    d.onCircle('ω_' + String(i), z, u, v);
    d.tangent('ω_' + String(i), u, b);
    d.ordered(v, t, z);
    d.collinear(w, t, b);
    expect(d.length(v, t) / d.length(t, z)).toBeCloseTo((d.length(w, v) / d.length(w, z)) ** 2, 7);
    d.collinear(u, v, c);
    d.collinear(b, 'B_' + String(j), c);
  }
  d.collinear('C_1', 'C_2', 'C_3');
  d.collinear('C_1', 'C_2', 'C_4');
});

check('chinatst-2025-p16', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.perpendicular('A', 'B', 'A', 'D');
  d.equal('A', 'D', 'D', 'C');
  d.ordered('B', 'E', 'C');
  d.ordered('D', 'E', 'F');
  d.equalAngles('A', 'B', 'F', 'D', 'E', 'C');
  expect(d.angle('D', 'E', 'C')).toBeGreaterThan(90);
  d.equidistant('O', 'C', 'D', 'E');
  d.ordered('F', 'O', 'P');
  d.equal('F', 'B', 'F', 'P');
  d.collinear('B', 'P', 'Q');
  d.collinear('A', 'C', 'Q');
  d.equalAngles('A', 'Q', 'B', 'D', 'P', 'F');
});

check('chinatst-2025-p21', (d) => {
  d.convex(['P', 'Q', 'R', 'S']);
  d.cyclicOrder('ω', 'P', 'Q', 'R', 'S');
  const circle = d.circle('ω');
  for (const p of ['A', 'B']) {
    const point = d.point(p);
    expect(Math.hypot(point.x - circle.center.x, point.y - circle.center.y)).toBeGreaterThan(
      circle.radius,
    );
  }
  d.collinear('P', 'Q', 'A');
  d.collinear('R', 'S', 'A');
  d.collinear('P', 'S', 'B');
  d.collinear('Q', 'R', 'B');
});
