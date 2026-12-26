import { expect } from 'vitest';
import { check } from './regional-geometry';

check('cmo-2024-p5', (d) => {
  d.acute('A', 'B', 'C');
  d.ordered('B', 'C', 'K');
  d.parallel('K', 'P', 'A', 'B');
  d.equal('B', 'K', 'B', 'P');
  d.parallel('K', 'Q', 'A', 'C');
  d.equal('C', 'K', 'C', 'Q');
  d.onCircle('ω', 'K', 'P', 'Q', 'T');
  d.collinear('A', 'K', 'T');
  expect(d.angle('B', 'T', 'C') + d.angle('A', 'P', 'B')).toBeCloseTo(d.angle('C', 'Q', 'A'), 7);
  expect(d.length('A', 'P') * d.length('B', 'T') * d.length('C', 'Q')).toBeCloseTo(
    d.length('A', 'Q') * d.length('C', 'T') * d.length('B', 'P'),
    7,
  );
});

check('cmo-2025-p2', (d) => {
  d.incenter('I', 'A', 'B', 'C');
  d.midpoint('L', 'A', 'I');
  d.midpoint('M', 'A', 'C');
  d.midpoint('N', 'C', 'I');
  d.ordered('A', 'D', 'M');
  d.equal('B', 'C', 'B', 'D');
  d.incenter('U', 'A', 'B', 'D');
  d.ordered('A', 'E', 'D');
  d.ordered('B', 'F', 'D');
  d.onCircle('u', 'E', 'F');
  d.perpendicular('U', 'E', 'A', 'D');
  d.perpendicular('U', 'F', 'B', 'D');
  d.tangentSides(d.circle('u'), ['A', 'B', 'D']);
  d.equidistant('J', 'A', 'I', 'C');
  d.onCircle('ω', 'J', 'M', 'D', 'P', 'Q');
  d.collinear('M', 'N', 'P');
  d.collinear('J', 'L', 'Q');
  d.collinear('X', 'P', 'Q');
  d.collinear('X', 'L', 'N');
  d.collinear('X', 'E', 'F');
});

check('cmo-2026-p2', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.onCircle('ω', 'A', 'B', 'C', 'D');
  d.equidistant('O', 'A', 'B', 'C', 'D');
  d.lengthIs('O', 'A', 1);
  expect(d.angle('A', 'B', 'C')).toBeLessThan(d.angle('B', 'C', 'D'));
  expect(d.angle('B', 'C', 'D')).toBeLessThan(90);
  d.collinear('B', 'A', 'P');
  d.collinear('C', 'D', 'P');
  d.ordered('A', 'Q', 'C');
  d.ordered('B', 'Q', 'D');
  d.ordered('B', 'K', 'C');
  d.onCircle('u', 'P', 'A', 'K', 'D');
  expect(d.length('K', 'B') * d.length('K', 'C')).toBeCloseTo(d.length('O', 'P') ** 2 / 2, 9);
  d.perpendicular('Q', 'T', 'B', 'C');
  d.collinear('O', 'P', 'T');
});

check('cmo-2027-p4', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.parallel('A', 'D', 'B', 'C');
  d.ordered('A', 'E', 'C');
  d.ordered('B', 'E', 'D');
  d.convex(['E', 'B', 'C'], 'F');
  d.onCircle('u', 'F', 'B', 'A', 'E');
  d.onCircle('v', 'F', 'C', 'D', 'E');
  d.ordered('F', 'E', 'G');
  d.parallel('A', 'G', 'B', 'D');
  expect(d.length('A', 'E') ** 2).toBeCloseTo(d.length('E', 'F') * d.length('E', 'G'), 8);
});

check('cmo-2027-p10', (d) => {
  d.convex(['A', 'B', 'C']);
  d.convex(["A'", "B'", "C'"]);
  for (const [a, b, c] of [
    ['A', 'B', 'C'],
    ['B', 'C', 'A'],
    ['C', 'A', 'B'],
  ] as const) {
    expect(d.length(a, b)).not.toBeCloseTo(d.length(a, c), 6);
  }
  d.onCircle('ω', 'A', 'B', 'C', "A'", "B'", "C'");
  d.equidistant('O', 'A', 'B', 'C', "A'", "B'", "C'");
  expect(d.length('O', 'P')).not.toBeCloseTo(d.length('O', 'A'), 6);
  d.collinear('A', 'P', "A'");
  d.collinear('B', 'P', "B'");
  d.collinear('C', 'P', "C'");
  d.incenter('I', 'A', 'B', 'C');
  d.incenter('I', "A'", "B'", "C'");
  d.tangentSides(d.circle('u'), ['A', 'B', 'C']);
  d.tangentSides(d.circle('u'), ["A'", "B'", "C'"]);
});
