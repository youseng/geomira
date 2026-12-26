import { expect } from 'vitest';
import { check } from './regional-geometry';

check('mytst-2025-p4', (d) => {
  d.convex(['A', 'B', 'C']);
  d.incenter('I', 'A', 'B', 'C');
  expect(d.sameSide('B', 'C', 'A', 'J')).toBe(false);
  expect(d.sameSide('A', 'B', 'C', 'J')).toBe(true);
  expect(d.sameSide('A', 'C', 'B', 'J')).toBe(true);
  expect(d.segmentDistance('J', 'A', 'B')).toBeCloseTo(d.segmentDistance('J', 'B', 'C'), 8);
  expect(d.segmentDistance('J', 'A', 'C')).toBeCloseTo(d.segmentDistance('J', 'B', 'C'), 8);
  d.onCircle('ω', 'A', 'B', 'C', 'P', 'Q', 'R', 'S');
  d.ordered('B', 'I', 'P');
  d.ordered('C', 'I', 'Q');
  d.ordered('R', 'B', 'J');
  d.ordered('S', 'C', 'J');
  d.onCircle('μ', 'I', 'P', 'Q', 'M');
  d.onCircle('ν', 'J', 'R', 'S', 'N');
  expect(d.length('I', 'M')).toBeCloseTo(2 * d.circle('μ').radius, 8);
  expect(d.length('J', 'N')).toBeCloseTo(2 * d.circle('ν').radius, 8);
  expect(d.angle('B', 'A', 'M') + d.angle('C', 'A', 'N')).toBeCloseTo(180, 8);
});

check('mytst-2025-p8', (d) => {
  d.equal('A', 'B', 'B', 'C');
  d.equal('B', 'C', 'C', 'A');
  d.convex(['A', 'B', 'C'], 'I');
  d.tangentSides(d.circle('ι'), ['A', 'B', 'C']);
  d.onCircle('ι', 'P');
  d.onCircle('ω_a', 'A', 'P');
  d.tangent('ω_a', 'A', 'B');
  d.onCircle('ω_b', 'B', 'P');
  d.tangent('ω_b', 'B', 'C');
  d.onCircle('ω_c', 'C', 'P');
  d.tangent('ω_c', 'C', 'A');
  const a = d.circle('ω_a'),
    b = d.circle('ω_b'),
    c = d.circle('ω_c');
  // Check both signed distances to each circle using a common unit normal.
  const u = b.center.x - a.center.x,
    v = b.center.y - a.center.y;
  const w = c.center.x - a.center.x,
    z = c.center.y - a.center.y;
  const determinant = u * z - v * w;
  expect(Math.abs(determinant)).toBeGreaterThan(1e-5);
  const gaps: number[] = [];
  for (const m of [-1, 1]) {
    for (const n of [-1, 1]) {
      const s = m * b.radius - a.radius,
        t = n * c.radius - a.radius;
      const nx = (s * z - t * v) / determinant,
        ny = (t * u - s * w) / determinant;
      gaps.push(Math.abs(Math.hypot(nx, ny) - 1));
    }
  }
  expect(Math.min(...gaps)).toBeCloseTo(0, 7);
});

check('mytst-2025-p12', (d) => {
  d.contacts('ω_1', 'ω_2');
  d.onCircle('ω_1', 'A', 'B', 'X', 'R', 'S');
  d.onCircle('ω_2', 'A', 'C', 'Y', 'P', 'Q');
  d.onLine('ell', 'B');
  d.onLine('ell', 'C');
  d.touches('ω_1', 'ell');
  d.touches('ω_2', 'ell');
  expect(d.length('B', 'A')).toBeGreaterThan(0.1);
  expect(d.length('C', 'A')).toBeGreaterThan(0.1);
  expect(d.length('B', 'X')).toBeCloseTo(2 * d.circle('ω_1').radius, 8);
  expect(d.length('C', 'Y')).toBeCloseTo(2 * d.circle('ω_2').radius, 8);
  d.tangent('ω_2', 'X', 'P');
  d.tangent('ω_2', 'X', 'Q');
  d.tangent('ω_1', 'Y', 'R');
  d.tangent('ω_1', 'Y', 'S');
  d.onCircle('Γ', 'P', 'Q', 'R', 'S');
  d.ordered('X', 'M', 'P');
  d.ordered('X', 'N', 'Q');
  d.ordered('Y', 'N', 'R');
  d.ordered('Y', 'M', 'S');
  d.convex(['X', 'M', 'Y', 'N'], 'I');
  d.tangentSides(d.circle('γ'), ['X', 'M', 'Y', 'N']);
  expect(d.circle('γ').radius * Math.sqrt(5)).toBeCloseTo(d.circle('Γ').radius, 8);
});
