import { expect } from 'vitest';
import { check } from './regional-geometry';

check('chinatst-2021-p5', (d) => {
  d.convex(['A', 'B', 'C']);
  d.midpoint('D', 'A', 'C');
  d.equidistant('O', 'A', 'B', 'C');
  d.onCircle('Ω', 'B', 'C', 'P');
  d.equidistant('U', 'B', 'C', 'P');
  d.perpendicular('U', 'B', 'A', 'B');
  d.perpendicular('U', 'C', 'A', 'C');
  expect(d.sameSide('B', 'C', 'U', 'P')).toBe(false);
  d.onCircle('Γ', 'A', 'C', 'P', 'Q', 'R');
  d.equidistant('H', 'A', 'C', 'P', 'Q', 'R');
  d.ordered('A', 'Q', 'B');
  expect(d.sameSide('P', 'Q', 'H', 'R')).toBe(false);
  d.equal('P', 'R', 'R', 'Q');
  d.perpendicular('C', 'R', 'A', 'B');
  d.ordered('P', 'Q', 'L');
  d.ordered('C', 'A', 'L');
  d.midpoint('M', 'A', 'L');
  d.midpoint('N', 'D', 'R');
  d.collinear('O', 'N', 'X');
  d.perpendicular('M', 'X', 'O', 'N');
  d.convex(['D', 'N', 'X']);
  d.onCircle('ω', 'D', 'N', 'X', 'H');
});

check('chinatst-2021-p7', (d) => {
  d.cyclicOrder('Γ', 'A', 'B', 'C', 'D');
  expect(d.length('A', 'B') + d.length('B', 'C')).toBeCloseTo(
    d.length('A', 'D') + d.length('D', 'C'),
    8,
  );
  d.onCircle('Γ', 'E', 'F');
  expect(d.sameSide('B', 'D', 'C', 'E')).toBe(true);
  d.equal('B', 'E', 'E', 'D');
  d.midpoint('O', 'A', 'F');
  d.equidistant('O', 'A', 'B', 'E', 'F');
  expect(d.length('F', 'C')).toBeGreaterThan(0.01);
  d.incenter('I', 'A', 'B', 'C');
  d.incenter('K', 'B', 'C', 'D');
  expect(d.sameSide('B', 'C', 'A', 'J')).toBe(false);
  expect(d.sameSide('A', 'B', 'C', 'J')).toBe(true);
  expect(d.sameSide('A', 'C', 'B', 'J')).toBe(true);
  expect(d.segmentDistance('J', 'B', 'C')).toBeCloseTo(d.segmentDistance('J', 'A', 'B'), 8);
  expect(d.segmentDistance('J', 'B', 'C')).toBeCloseTo(d.segmentDistance('J', 'A', 'C'), 8);
  d.equalAngles('B', 'I', 'C', 'K', 'P', 'J');
  d.equalAngles('I', 'B', 'C', 'P', 'K', 'J');
  expect(d.side('B', 'I', 'C') * d.side('K', 'P', 'J')).toBeGreaterThan(0);
  d.collinear('E', 'K', 'T');
  d.collinear('P', 'F', 'T');
  d.onCircle('Γ', 'T');
});

check('chinatst-2021-p12', (d) => {
  d.onCircle('ω', 'A', 'B', 'C');
  expect(d.circle('ω').radius).toBeCloseTo(1, 9);
  d.convex(['P', 'Q', 'R'], 'A');
  d.convex(['P', 'Q', 'R'], 'B');
  d.convex(['P', 'Q', 'R'], 'C');
  d.equal('P', 'Q', 'Q', 'R');
  d.equal('Q', 'R', 'R', 'P');
  d.lengthIs('Q', 'R', 2.92);
});

check('chinatst-2021-p20', (d) => {
  d.acute('A', 'B', 'C');
  d.smaller('A', 'B', 'A', 'C');
  d.incenter('I', 'A', 'B', 'C');
  d.cyclicOrder('ω', 'M', 'A', 'B', 'N', 'C', 'D');
  d.equidistant('O', 'A', 'B', 'C', 'M', 'N');
  d.equal('B', 'M', 'C', 'M');
  d.equal('B', 'N', 'C', 'N');
  d.parallel('A', 'D', 'B', 'C');
  d.ordered('B', 'E', 'C');
  expect(d.sameSide('B', 'C', 'A', 'J')).toBe(false);
  expect(d.sameSide('A', 'B', 'C', 'J')).toBe(true);
  expect(d.sameSide('A', 'C', 'B', 'J')).toBe(true);
  d.perpendicular('J', 'E', 'B', 'C');
  expect(d.segmentDistance('J', 'A', 'B')).toBeCloseTo(d.length('J', 'E'), 7);
  expect(d.segmentDistance('J', 'A', 'C')).toBeCloseTo(d.length('J', 'E'), 7);
  d.convex(['A', 'B', 'C'], 'F');
  d.parallel('I', 'F', 'B', 'C');
  d.equalAngles('B', 'A', 'F', 'C', 'A', 'E');
  d.ordered('N', 'F', 'R');
  d.onCircle('ω', 'R');
  d.collinear('A', 'F', 'K');
  d.collinear('D', 'I', 'K');
  d.collinear('A', 'R', 'L');
  d.collinear('I', 'F', 'L');
  d.perpendicular('N', 'K', 'M', 'L');
});

check('chinatst-2021-p23', (d) => {
  d.convex(['A', 'B', 'C', 'D', 'E']);
  d.convex(["A'", "B'", "C'", "D'", "E'"]);
  expect(
    Math.abs(d.side('A', 'B', 'C') + d.side('A', 'C', 'D') + d.side('A', 'D', 'E')) / 2,
  ).toBeCloseTo(1, 8);
  d.midpoint('M', 'A', "A'");
  d.midpoint('M', 'B', "B'");
  d.midpoint('M', 'C', "C'");
  d.midpoint('M', 'D', "D'");
  d.midpoint('M', 'E', "E'");
  for (const point of ['B', 'C', "B'", "C'"]) {
    d.convex(['A', "D'", "E'", "A'", 'D', 'E'], point);
  }
});
