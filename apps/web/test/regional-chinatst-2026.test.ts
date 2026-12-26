import { expect } from 'vitest';
import { check } from './regional-geometry';

check('chinatst-2026-p2', (d) => {
  d.onCircle('Ω', 'A', 'B', 'P');
  d.equidistant('O', 'A', 'B', 'P');
  d.midpoint('M', 'A', 'B');
  expect(d.sameSide('A', 'B', 'O', 'P')).toBe(true);
  d.smaller('O', 'C', 'O', 'A');
  d.perpendicular('A', 'C', 'B', 'C');
  d.smaller('A', 'C', 'B', 'C');
  expect(d.angle('C', 'M', 'P')).toBeGreaterThan(90);
  d.parallel('C', 'Q', 'P', 'M');
  d.equalAngles('Q', 'P', 'M', 'M', 'C', 'P');
});

check('chinatst-2026-p11', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  for (const [a, b, c, i, s, t, omega] of [
    ['A', 'B', 'C', 'I_1', 'S', 'T', 'ω_1'],
    ['B', 'C', 'D', 'I_2', 'U', 'V', 'ω_2'],
    ['C', 'D', 'A', 'I_3', 'X', 'Y', 'ω_3'],
    ['D', 'A', 'B', 'I_4', 'Z', 'W', 'ω_4'],
  ] as const) {
    d.incenter(i, a, b, c);
    d.ordered(a, s, b);
    d.ordered(b, t, c);
    d.perpendicular(i, s, a, b);
    d.perpendicular(i, t, b, c);
    d.onCircle(omega, s, t);
    d.tangent(omega, a, b);
    d.tangent(omega, b, c);
    d.tangent(omega, c, a);
  }
  for (const [a, b, c, j, s, t, gamma] of [
    ['A', 'D', 'B', 'J_1', 'E', 'F', 'γ_1'],
    ['C', 'B', 'D', 'J_2', 'G', 'H', 'γ_2'],
  ] as const) {
    expect(d.sameSide(b, c, a, j)).toBe(false);
    d.ordered(a, b, s);
    d.ordered(a, c, t);
    d.perpendicular(j, s, a, b);
    d.perpendicular(j, t, a, c);
    d.equal(j, s, j, t);
    expect(d.length(j, s)).toBeCloseTo(d.segmentDistance(j, b, c), 7);
    d.onCircle(gamma, s, t);
    d.tangent(gamma, a, b);
    d.tangent(gamma, b, c);
    d.tangent(gamma, c, a);
  }
  d.ordered('S', 'L', 'Y');
  d.ordered('S', 'P', 'Y');
  d.ordered('T', 'Q', 'X');
  d.ordered('T', 'R', 'X');
  d.ordered('U', 'R', 'W');
  d.ordered('U', 'L', 'W');
  d.ordered('V', 'P', 'Z');
  d.ordered('V', 'Q', 'Z');
  d.convex(['P', 'Q', 'R', 'L']);
  d.cyclic('P', 'Q', 'R', 'L');
  d.onCircle('ν', 'P', 'Q', 'R', 'L');
  d.cyclic('E', 'F', 'G', 'H');
  d.onCircle('μ', 'E', 'F', 'G', 'H');
});

check('chinatst-2026-p13', (d) => {
  d.acute('A', 'B', 'C');
  expect(Math.abs(d.length('A', 'B') - d.length('A', 'C'))).toBeGreaterThan(0.01);
  d.onCircle('ω', 'A', 'B', 'C', 'D');
  d.perpendicular('A', 'D', 'B', 'C');
  d.convex(['A', 'B', 'C'], 'P');
  d.convex(['A', 'B', 'C'], 'Q');
  d.equalAngles('A', 'P', 'B', 'A', 'P', 'C');
  d.equalAngles('A', 'Q', 'B', 'A', 'Q', 'C');
  expect(d.angle('A', 'P', 'B') + d.angle('A', 'C', 'B')).toBeCloseTo(180, 7);
  expect(d.angle('A', 'Q', 'B') + d.angle('A', 'B', 'C')).toBeCloseTo(180, 7);
  d.cyclic('A', 'P', 'Q', 'D');
  d.onCircle('γ', 'A', 'P', 'Q', 'D');
});

check('chinatst-2026-p23', (d) => {
  d.convex(['A', 'B', 'C']);
  d.onCircle('Γ', 'A', 'B', 'C', 'P_1', 'P_2');
  expect(d.length('P_1', 'P_2')).toBeGreaterThan(0.01);
  for (const i of ['1', '2']) {
    const p = 'P_' + i,
      g = 'g_' + i;
    for (const [a, b, u] of [
      ['B', 'C', 'X_'],
      ['C', 'A', 'Y_'],
      ['A', 'B', 'Z_'],
    ] as const) {
      const q = u + i;
      d.collinear(a, b, q);
      d.perpendicular(a, b, p, q);
      d.onLine(g, q);
    }
    d.onLine(g, 'W');
  }
});
