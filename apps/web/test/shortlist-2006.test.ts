import { expect } from 'vitest';
import { check } from './shortlist-geometry';

check('ISL 2006 G1', (d) => {
  d.convex(['A', 'B', 'C'], 'P');
  d.convex(['A', 'B', 'C'], 'I');
  expect(d.angle('P', 'B', 'A') + d.angle('P', 'C', 'A')).toBeCloseTo(
    d.angle('P', 'B', 'C') + d.angle('P', 'C', 'B'),
    7,
  );
});

check('ISL 2006 G2', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.parallel('A', 'B', 'C', 'D');
  expect(d.length('A', 'B')).toBeGreaterThan(d.length('C', 'D'));
  d.ordered('A', 'K', 'B');
  d.ordered('D', 'L', 'C');
  d.ordered('K', 'P', 'L');
  d.ordered('K', 'Q', 'L');
  expect(d.length('A', 'K') / d.length('K', 'B')).toBeCloseTo(
    d.length('D', 'L') / d.length('L', 'C'),
    7,
  );
  expect(d.angle('A', 'P', 'B')).toBeCloseTo(d.angle('B', 'C', 'D'), 7);
  expect(d.angle('C', 'Q', 'D')).toBeCloseTo(d.angle('A', 'B', 'C'), 7);
});

check('ISL 2006 G3', (d) => {
  d.convex(['A', 'B', 'C', 'D', 'E']);
  expect(d.angle('B', 'A', 'C')).toBeCloseTo(d.angle('C', 'A', 'D'), 7);
  expect(d.angle('C', 'A', 'D')).toBeCloseTo(d.angle('D', 'A', 'E'), 7);
  expect(d.angle('A', 'B', 'C')).toBeCloseTo(d.angle('A', 'C', 'D'), 7);
  expect(d.angle('A', 'C', 'D')).toBeCloseTo(d.angle('A', 'D', 'E'), 7);
  d.ordered('B', 'P', 'D');
  d.ordered('C', 'P', 'E');
});

check('ISL 2006 G4', (d) => {
  expect(d.angle('B', 'C', 'A')).toBeLessThan(d.angle('B', 'A', 'C'));
  expect(d.angle('B', 'A', 'C')).toBeLessThan(90);
  d.ordered('A', 'D', 'C');
  d.ordered('A', 'K', 'B');
  d.ordered('A', 'L', 'C');
  expect(d.length('B', 'D')).toBeCloseTo(d.length('B', 'A'), 7);
  d.tangent('w', 'K', 'A');
  d.onCircle('w', 'K');
  d.tangent('w', 'L', 'A');
  d.onCircle('w', 'L');
  d.convex(['B', 'C', 'D'], 'J');
});

check('ISL 2006 G5', (d) => {
  d.ordered('B', 'A_1', 'C');
  d.ordered('A', 'C', 'B_1');
  d.ordered('A', 'B', 'C_1');
  d.tangent('w', 'A_1', 'B');
  d.onCircle('w', 'A_1');
  d.tangent('w', 'B_1', 'C');
  d.onCircle('w', 'B_1');
  d.tangent('w', 'C_1', 'B');
  d.onCircle('w', 'C_1');
  d.perpendicular('A_1', 'B_1', 'A', 'B');
  d.perpendicular('C_1', 'E', 'D', 'J');
  d.collinear('A_1', 'B_1', 'D');
  d.collinear('A', 'B', 'D');
  d.collinear('D', 'J', 'E');
});

check('ISL 2006 G6', (d) => {
  d.ordered('O_1', 'D', 'O_2');
  d.ordered('O', 'O_1', 'E');
  d.ordered('O', 'O_2', 'F');
  d.midpoint('O', 'A', 'B');
  d.onCircle('ω', 'A', 'B', 'E', 'F');
  d.onCircle('ω_1', 'D', 'E');
  d.onCircle('ω_2', 'D', 'F');
  d.touches('ω_1', 't');
  d.touches('ω_2', 't');
  d.parallel('A', 'B', 'O_1', 'O_2');
});

check('ISL 2006 G7', (d) => {
  d.onCircle('w', 'T_a', 'T_b', 'T_c');
  d.midpoint('M_a', 'B', 'C');
  d.midpoint('M_b', 'C', 'A');
  d.midpoint('M_c', 'A', 'B');
  d.touches('ω_a', 'p_b');
  d.touches('ω_a', 'p_c');
  d.touches('ω_b', 'p_c');
  d.touches('ω_b', 'p_a');
  d.touches('ω_c', 'p_a');
  d.touches('ω_c', 'p_b');
  // Each external tangent separates the third circle from both contacts.
  for (const i of 'abc') {
    const { p, d: u } = d.line('p_' + i);
    function offset(j: string) {
      const { center, radius } = d.circle('ω_' + j);
      return ((center.x - p.x) * u.y - (center.y - p.y) * u.x) / (Math.hypot(u.x, u.y) * radius);
    }
    expect(Math.abs(offset(i))).toBeGreaterThan(1);
    for (const j of 'abc') if (i !== j) expect(offset(i) * offset(j)).toBeLessThan(0);
  }
});

check('ISL 2006 G8', (d) => {
  d.convex(['A', 'B', 'C', 'D'], 'P');
  d.ordered('U', 'P', 'V');
  d.onCircle('u', 'A', 'D', 'P');
  d.onCircle('v', 'B', 'C', 'P');
  expect(d.angle('P', 'A', 'B') + d.angle('P', 'D', 'C')).toBeLessThan(90);
  expect(d.angle('P', 'B', 'A') + d.angle('P', 'C', 'D')).toBeLessThan(90);
});

check('ISL 2006 G9', (d) => {
  d.ordered('B', 'A_1', 'C');
  d.ordered('C', 'B_1', 'A');
  d.ordered('A', 'C_1', 'B');
  d.onCircle('w', 'A_2', 'B_2', 'C_2');
  d.onCircle('u', 'A_2');
  d.onCircle('v', 'B_2');
  d.onCircle('z', 'C_2');
  expect(d.length('B', 'A_1')).toBeCloseTo(d.length('C', 'A_3'), 7);
  expect(d.length('C', 'B_1')).toBeCloseTo(d.length('A', 'B_3'), 7);
  expect(d.length('A', 'C_1')).toBeCloseTo(d.length('B', 'C_3'), 7);
});

check('ISL 2006 G10', (d) => {
  d.convex(['A', 'B', 'C', 'D', 'E']);
  d.maximumTriangle('A', 'B', 'D');
  d.maximumTriangle('B', 'C', 'E');
  d.maximumTriangle('C', 'D', 'A');
  d.maximumTriangle('D', 'E', 'B');
  d.maximumTriangle('E', 'A', 'C');
});
