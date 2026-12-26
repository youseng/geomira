import { expect } from 'vitest';
import { check } from './regional-geometry';

check('chinatst-2023-p1', (d) => {
  d.convex(['A_1', 'A_2', 'A_3', 'A_4', 'A_5', 'A_6'], 'P');
  d.cyclicOrder('ω', 'A_1', 'A_2', 'A_3', 'A_4', 'A_5', 'A_6');
  d.equalAngles('P', 'A_1', 'A_2', 'P', 'A_2', 'A_3');
  d.equalAngles('P', 'A_1', 'A_2', 'P', 'A_3', 'A_4');
  d.equalAngles('P', 'A_1', 'A_2', 'P', 'A_4', 'A_5');
  d.equalAngles('P', 'A_1', 'A_2', 'P', 'A_5', 'A_6');
  d.equalAngles('P', 'A_1', 'A_2', 'P', 'A_6', 'A_1');
  expect(d.length('A_1', 'A_2') * d.length('A_3', 'A_4') * d.length('A_5', 'A_6')).toBeCloseTo(
    d.length('A_2', 'A_3') * d.length('A_4', 'A_5') * d.length('A_6', 'A_1'),
    7,
  );
});

check('chinatst-2023-p8', (d) => {
  d.acute('A', 'B', 'C');
  const sides = [d.length('A', 'B'), d.length('B', 'C'), d.length('C', 'A')];
  expect(new Set(sides.map((x) => x.toFixed(6))).size).toBe(3);
  d.orthocenter('H', 'A', 'B', 'C');
  d.ordered('B', 'P', 'C');
  d.ordered('C', 'Q', 'A');
  d.ordered('A', 'R', 'B');
  d.perpendicular('A', 'P', 'B', 'C');
  d.perpendicular('B', 'Q', 'C', 'A');
  d.perpendicular('C', 'R', 'A', 'B');
  d.midpoint('A_1', 'B', 'C');
  d.collinear('A', 'A_1', 'K');
  d.collinear('Q', 'R', 'K');
  d.collinear('Q', 'R', 'D');
  d.parallel('A', 'D', 'B', 'C');
  d.midpoint('X', 'A', 'H');
  d.collinear('X', 'K', 'A_2');
  d.collinear('D', 'A_1', 'A_2');
  d.midpoint('B_1', 'C', 'A');
  d.collinear('B', 'B_1', 'K_2');
  d.collinear('R', 'P', 'K_2');
  d.collinear('R', 'P', 'D_2');
  d.parallel('B', 'D_2', 'C', 'A');
  d.midpoint('Y', 'B', 'H');
  d.collinear('Y', 'K_2', 'B_2');
  d.collinear('D_2', 'B_1', 'B_2');
  d.midpoint('C_1', 'A', 'B');
  d.collinear('C', 'C_1', 'K_3');
  d.collinear('P', 'Q', 'K_3');
  d.collinear('P', 'Q', 'D_3');
  d.parallel('C', 'D_3', 'A', 'B');
  d.midpoint('Z', 'C', 'H');
  d.collinear('Z', 'K_3', 'C_2');
  d.collinear('D_3', 'C_1', 'C_2');
  d.convex(['A_2', 'B_2', 'C_2']);
  d.onCircle('ω', 'A_2', 'B_2', 'C_2');
});

check('chinatst-2023-p15', (d) => {
  d.convex(['A', 'B', 'C', 'D'], 'P');
  expect(Math.abs(d.side('A', 'C', 'P'))).toBeGreaterThan(0.01);
  expect(Math.abs(d.side('B', 'D', 'P'))).toBeGreaterThan(0.01);
  d.ordered('A', 'P', "A'");
  d.ordered('B', 'P', "B'");
  d.ordered('C', 'P', "C'");
  d.ordered('D', 'P', "D'");
  d.ordered('B', "A'", 'C');
  d.ordered('C', "B'", 'D');
  d.ordered('A', "C'", 'B');
  d.ordered('B', "D'", 'C');
  const common = d.length('A', 'P') * d.length('P', "A'");
  for (const vertex of ['B', 'C', 'D']) {
    expect(d.length(vertex, 'P') * d.length('P', vertex + "'")).toBeCloseTo(common, 7);
  }
});

check('chinatst-2023-p16', (d) => {
  d.contacts('Γ', 'Γ_1');
  d.contacts('Γ', 'Γ_2');
  d.contacts('Γ_1', 'Γ_2');
  d.onCircle('Γ', 'A', 'B_1', 'B_2');
  d.onCircle('Γ_1', 'A_1', 'B_1', 'C');
  d.onCircle('Γ_2', 'A_2', 'B_2', 'C');
  d.ordered('A_1', 'A', 'A_2');
  d.onLine('g', 'A_1');
  d.onLine('g', 'A');
  d.onLine('g', 'A_2');
  d.touches('Γ', 'g');
  d.touches('Γ_1', 'g');
  d.touches('Γ_2', 'g');
  d.collinear('A_1', 'C', 'D_1');
  d.collinear('A_2', 'B_2', 'D_1');
  d.collinear('A_2', 'C', 'D_2');
  d.collinear('A_1', 'B_1', 'D_2');
  d.parallel('D_1', 'D_2', 'A_1', 'A_2');
});

check('chinatst-2023-p19', (d) => {
  d.onCircle('ω', 'A', 'B', 'P', 'S', 'T');
  d.equidistant('O', 'A', 'B', 'S', 'T');
  expect(d.circle('ω').radius).toBeCloseTo(1, 8);
  expect(d.length('A', 'B')).toBeGreaterThan(Math.SQRT2);
  expect(d.length('A', 'B')).toBeLessThan(2);
  d.acute('A', 'B', 'P');
  d.smaller('A', 'B', 'A', 'P');
  d.smaller('B', 'P', 'A', 'B');
  d.orthocenter('H', 'A', 'B', 'P');
  expect(d.sameSide('A', 'P', 'S', 'O')).toBe(false);
  d.equal('S', 'H', 'A', 'H');
  expect(d.sameSide('A', 'B', 'T', 'O')).toBe(false);
  d.parallel('T', 'B', 'A', 'P');
  d.collinear('S', 'T', 'Q');
  d.collinear('B', 'P', 'Q');
  d.onCircle('γ', 'H', 'Q');
  expect(d.circle('γ').radius * 2).toBeCloseTo(d.length('H', 'Q'), 8);
});
