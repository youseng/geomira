import { expect } from 'vitest';
import { check } from './regional-geometry';

check('mytst-2024-p1', (d) => {
  d.acute('A', 'B', 'C');
  d.orthocenter('H', 'A', 'B', 'C');
  d.ordered('A', 'E', 'C');
  d.ordered('A', 'F', 'B');
  d.perpendicular('B', 'E', 'A', 'C');
  d.perpendicular('C', 'F', 'A', 'B');
  d.ordered('B', 'H', 'E', 'P');
  d.ordered('C', 'H', 'Q', 'F');
  d.parallel('P', 'Q', 'B', 'C');
  d.convex(['A', 'P', 'H', 'Q']);
  d.cyclicOrder('ω', 'A', 'P', 'H', 'Q');
  d.onCircle('μ', 'A', 'P', 'F', 'X');
  d.onCircle('ν', 'A', 'Q', 'E', 'X');
  expect(d.length('A', 'X')).toBeGreaterThan(0.1);
  d.parallel('A', 'X', 'B', 'C');
});

check('mytst-2024-p6', (d) => {
  d.contacts('ω_1', 'ω_2');
  d.contacts('ω_1', 'ω_3');
  d.contacts('ω_2', 'ω_3');
  d.onCircle('ω_1', 'A', 'B', 'C');
  d.onCircle('ω_2', 'A');
  d.onCircle('ω_3', 'X', 'Y');
  d.convex(['A', 'B', 'C']);
  d.tangent('ω_3', 'A', 'B');
  d.tangent('ω_3', 'A', 'C');
  d.collinear('B', 'C', 'X');
  d.collinear('B', 'C', 'Y');
  expect(d.length('X', 'Y')).toBeGreaterThan(0.1);
  d.smaller('B', 'Y', 'B', 'X');
  d.smaller('C', 'Y', 'C', 'X');
  const { center, radius } = d.circle('ω_2'),
    x = d.point('X');
  const u = center.x - x.x,
    v = center.y - x.y,
    L = u * u + v * v;
  expect(L).toBeGreaterThan(radius ** 2);
  // The two unit normals specify both candidate tangents through X.
  const tangentNormals = [1, -1].map((sign) => {
    const s = sign * Math.sqrt(L - radius ** 2);
    const nx = (u * radius - v * s) / L,
      ny = (v * radius + u * s) / L;
    expect(Math.hypot(nx, ny)).toBeCloseTo(1, 8);
    expect(u * nx + v * ny).toBeCloseTo(radius, 8);
    return [nx, ny] as const;
  });
  // Each excenter and its exradius have common denominator q + r − p.
  const gaps: number[] = [];
  for (const [a, b, c] of [
    ['A', 'B', 'C'],
    ['B', 'C', 'A'],
    ['C', 'A', 'B'],
  ] as const) {
    const p = d.length(b, c),
      q = d.length(c, a),
      r = d.length(a, b);
    const A = d.vector('X', a),
      B = d.vector('X', b),
      C = d.vector('X', c);
    const h = -p * A.x + q * B.x + r * C.x,
      k = -p * A.y + q * B.y + r * C.y;
    const twiceArea = Math.abs(d.side(a, b, c));
    for (const [nx, ny] of tangentNormals) {
      gaps.push(Math.abs(Math.abs(nx * h + ny * k) - twiceArea));
    }
  }
  expect(Math.min(...gaps)).toBeCloseTo(0, 7);
});
