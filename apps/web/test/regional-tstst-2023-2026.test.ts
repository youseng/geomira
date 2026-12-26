import { expect } from 'vitest';
import { check } from './regional-geometry';

check('tstst-2023-p1', (d) => {
  for (const k of ['x', 'y'] as const) {
    expect(3 * d.point('G')[k]).toBeCloseTo(d.point('A')[k] + d.point('B')[k] + d.point('C')[k], 8);
  }
  d.ordered('G', 'B', 'R');
  d.ordered('G', 'S', 'C');
  const theta = d.angle('B', 'G', 'C');
  d.degrees('A', 'B', 'S', 180 - theta);
  d.degrees('A', 'C', 'R', 180 - theta);
  expect(d.angle('R', 'A', 'S') + d.angle('B', 'A', 'C')).toBeCloseTo(theta, 8);
});

check('tstst-2023-p6', (d) => {
  for (const [x, y, z] of [
    ['A', 'B', 'C'],
    ['B', 'C', 'A'],
    ['C', 'A', 'B'],
  ] as const) {
    expect(Math.abs(d.length(x, y) - d.length(y, z))).toBeGreaterThan(1e-7);
  }
  d.convex(['A', 'B', 'C'], 'P');
  d.convex(['A', 'B', 'C'], 'Q');
  expect(d.length('P', 'Q')).toBeGreaterThan(1e-7);
  d.orthocenter('H', 'A', 'B', 'C');
  d.equidistant('O', 'A', 'B', 'C');
  for (const [x, y, z] of [
    ['A', 'B', 'C'],
    ['B', 'C', 'A'],
    ['C', 'A', 'B'],
  ] as const) {
    d.perpendicular(x, 'H', y, z);
    d.equalAngles('P', x, 'H', 'H', x, 'Q');
    d.degrees('P', x, 'Q', 2 * d.angle('P', x, 'H'));
  }
  d.midpoint('M', 'P', 'Q');
  expect(d.length('O', 'H')).toBeGreaterThan(1e-7);
  d.onLine('e', 'O');
  d.onLine('e', 'H');
  d.onLine('e', 'M');
  d.collinear('M', 'O', 'H');
});

check('tstst-2023-p8', (d) => {
  d.lengthIs('A', 'B', 1);
  d.lengthIs('B', 'C', 1);
  d.lengthIs('C', 'A', 1);
  d.ordered('B', 'A_1', 'A_2', 'C');
  d.ordered('C', 'B_1', 'B_2', 'A');
  d.ordered('A', 'C_1', 'C_2', 'B');
  d.ordered('B_1', 'K', 'C_2');
  d.ordered('C_1', 'K', 'A_2');
  d.ordered('A_1', 'K', 'B_2');
  const perimeter = (a: string, b: string, c: string) =>
    d.length(a, b) + d.length(b, c) + d.length(c, a);
  const p = perimeter('A', 'B_2', 'C_1');
  expect(perimeter('B', 'C_2', 'A_1')).toBeCloseTo(p, 8);
  expect(perimeter('C', 'A_2', 'B_1')).toBeCloseTo(p, 8);
});

check('tstst-2024-p4', (d) => {
  d.cyclicOrder('w', 'A', 'B', 'C', 'D');
  d.equidistant('O', 'A', 'B', 'C', 'D');
  d.ordered('A', 'E', 'C');
  d.ordered('B', 'E', 'D');
  d.onCircle('ω_1', 'A', 'D', 'E');
  d.onCircle('ω_2', 'B', 'C', 'E');
  d.tangent('ω_1', 'A', 'P');
  d.tangent('ω_2', 'C', 'P');
  d.tangent('ω_1', 'D', 'Q');
  d.tangent('ω_2', 'B', 'Q');
  d.equal('O', 'P', 'O', 'Q');
});

check('tstst-2024-p8', (d) => {
  for (const [x, y, z] of [
    ['A', 'B', 'C'],
    ['B', 'C', 'A'],
    ['C', 'A', 'B'],
  ] as const) {
    expect(Math.abs(d.length(x, y) - d.length(y, z))).toBeGreaterThan(1e-7);
  }
  d.ordered('B', 'D', 'C');
  d.equalAngles('B', 'A', 'D', 'D', 'A', 'C');
  d.convex(['A', 'B', 'C'], 'X');
  d.convex(['A', 'B', 'C'], 'Y');
  d.equalAngles('A', 'B', 'X', 'A', 'C', 'Y');
  d.equalAngles('B', 'A', 'X', 'C', 'A', 'Y');
  d.onCircle('u', 'A', 'B', 'D', 'Y');
  d.onCircle('v', 'A', 'C', 'D', 'X');
  d.collinear('B', 'X', 'S');
  d.collinear('C', 'Y', 'S');
  d.collinear('B', 'Y', 'T');
  d.collinear('C', 'X', 'T');
  d.parallel('D', 'S', 'A', 'T');
});

check('tstst-2025-p9', (d) => {
  d.acute('A', 'B', 'C');
  d.orthocenter('H', 'A', 'B', 'C');
  d.collinear('A', 'B', 'B_1');
  d.collinear('A', 'C', 'C_1');
  d.collinear('B', 'H', 'B_2');
  d.collinear('C', 'H', 'C_2');
  d.collinear('B_1', 'C_1', 'B_2');
  d.collinear('B_1', 'C_1', 'C_2');
  d.onCircle('ω_B', 'B', 'B_1', 'B_2');
  d.onCircle('ω_C', 'C', 'C_1', 'C_2');
  for (const [p, c] of [
    ['U', 'ω_B'],
    ['V', 'ω_C'],
  ] as const) {
    expect(d.point(p).x).toBeCloseTo(d.circle(c).center.x, 8);
    expect(d.point(p).y).toBeCloseTo(d.circle(c).center.y, 8);
  }
  expect(d.length('U', 'V')).toBeGreaterThan(1e-7);
  d.collinear('U', 'K', 'V');
  d.onLine('a', 'K');
  const { d: v } = d.line('a'),
    u = d.vector('U', 'V');
  expect(u.x * v.x + u.y * v.y).toBeCloseTo(0, 8);
  expect(d.length('U', 'K') ** 2 - d.length('U', 'B') ** 2).toBeCloseTo(
    d.length('V', 'K') ** 2 - d.length('V', 'C') ** 2,
    8,
  );
  d.midpoint('L', 'A', 'B');
  d.midpoint('M', 'B', 'C');
  d.midpoint('N', 'C', 'A');
  d.onCircle('n', 'L', 'M', 'N', 'K');
});

check('tstst-2026-p1', (d) => {
  for (const [x, y, z] of [
    ['A', 'B', 'C'],
    ['B', 'C', 'A'],
    ['C', 'A', 'B'],
  ] as const) {
    expect(Math.abs(d.length(x, y) - d.length(y, z))).toBeGreaterThan(1e-7);
  }
  d.acute('A', 'B', 'C');
  d.equidistant('O', 'A', 'B', 'C');
  d.ordered('B', 'D', 'C');
  d.perpendicular('A', 'D', 'B', 'C');
  d.collinear('A', 'O', 'P');
  d.onCircle('w', 'A', 'B', 'C');
  expect(Math.abs(d.length('O', 'A') - d.length('O', 'P'))).toBeGreaterThan(1e-7);
  d.onCircle('u', 'A', 'P', 'E', 'F');
  d.onCircle('v', 'B', 'C', 'P', 'E');
  expect(d.length('E', 'P')).toBeGreaterThan(1e-7);
  expect(d.length('A', 'F')).toBeGreaterThan(1e-7);
  d.perpendicular('A', 'E', 'E', 'P');
  d.perpendicular('A', 'F', 'F', 'P');
  d.parallel('A', 'F', 'B', 'C');
  d.collinear('D', 'E', 'F');
});

check('tstst-2026-p6', (d) => {
  d.convex(['A', 'B', 'C'], 'S');
  d.onCircle('Γ', 'A', 'B', 'C', 'T');
  d.onCircle('u', 'B', 'C', 'S', 'P');
  d.collinear('A', 'S', 'P');
  d.onCircle('v', 'A', 'B', 'P', 'Q');
  d.onCircle('w', 'A', 'C', 'P', 'R');
  d.collinear('A', 'T', 'Q');
  d.collinear('A', 'T', 'R');
  for (const [a, b] of [
    ['P', 'S'],
    ['A', 'T'],
    ['A', 'Q'],
    ['A', 'R'],
    ['X', 'Y'],
  ] as const) {
    expect(d.length(a, b)).toBeGreaterThan(1e-7);
  }
  expect(Math.abs(d.side('P', 'Q', 'R'))).toBeGreaterThan(1e-7);
  d.onCircle('ω', 'P', 'Q', 'R', 'X', 'Y');
  d.collinear('S', 'T', 'X');
  d.collinear('S', 'T', 'Y');
});
