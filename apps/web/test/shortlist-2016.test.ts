import { expect } from 'vitest';
import { check } from './shortlist-geometry';

check('ISL 2016 G1', (d) => {
  d.convex(['A', 'B', 'C', 'D', 'E']);
  d.ordered('A', 'F', 'C');
  d.perpendicular('F', 'B', 'B', 'C');
  expect(d.angle('F', 'A', 'B')).toBeCloseTo(d.angle('F', 'B', 'A'), 7);
  expect(d.angle('F', 'B', 'A')).toBeCloseTo(d.angle('D', 'A', 'C'), 7);
  expect(d.angle('D', 'A', 'C')).toBeCloseTo(d.angle('D', 'C', 'A'), 7);
  expect(d.angle('D', 'C', 'A')).toBeCloseTo(d.angle('E', 'A', 'D'), 7);
  expect(d.angle('E', 'A', 'D')).toBeCloseTo(d.angle('E', 'D', 'A'), 7);
  d.midpoint('M', 'C', 'F');
  d.parallel('A', 'M', 'E', 'X');
  d.parallel('M', 'X', 'A', 'E');
});

check('ISL 2016 G2', (d) => {
  d.midpoint('M', 'B', 'C');
  d.ordered('B', 'D', 'C');
  d.ordered('A', 'F', 'B');
  d.ordered('A', 'E', 'C');
  d.perpendicular('I', 'D', 'B', 'C');
  d.perpendicular('A', 'I', 'E', 'F');
  d.collinear('E', 'I', 'F');
  d.onCircle('Γ', 'X');
  d.onCircle('w', 'X');
});

check('ISL 2016 G3', (d) => {
  expect(d.point('B')).toMatchObject({ x: -1, y: 0 });
  expect(d.point('C')).toMatchObject({ x: 1, y: 0 });
  expect(d.point('A').x).toBeGreaterThanOrEqual(0);
  expect(d.point('A').y).toBeGreaterThanOrEqual(0);
  expect(d.length('B', 'C')).toBeCloseTo(2, 7);
  expect(d.length('A', 'B') / d.length('B', 'C')).toBeCloseTo(
    d.length('P_1', 'P_2') / d.length('P_2', 'P_3'),
    7,
  );
  expect(d.length('A', 'C') / d.length('B', 'C')).toBeCloseTo(
    d.length('P_1', 'P_3') / d.length('P_2', 'P_3'),
    7,
  );
});

check('ISL 2016 G4', (d) => {
  expect(d.length('A', 'B')).toBeCloseTo(d.length('A', 'C'), 7);
  expect(d.length('A', 'I')).toBeCloseTo(d.length('A', 'J'), 7);
  expect(d.length('C', 'I')).toBeCloseTo(d.length('C', 'J'), 7);
  expect(d.length('A', 'B')).toBeLessThan(d.length('B', 'C'));
  d.collinear('B', 'I', 'D');
  d.collinear('A', 'C', 'D');
  d.collinear('A', 'I', 'E');
  d.perpendicular('D', 'E', 'A', 'C');
});

check('ISL 2016 G5', (d) => {
  d.acute('A', 'B', 'C');
  d.orthocenter('H', 'A', 'B', 'C');
  d.collinear('O', 'H', 'D');
  d.perpendicular('A', 'D', 'O', 'H');
  d.onCircle('ω', 'A', 'D', 'X', 'Y');
  d.ordered('A', 'X', 'B');
  d.ordered('A', 'Y', 'C');
  d.ordered('B', 'P', 'C');
  d.midpoint('M', 'B', 'C');
  expect(d.length('K', 'X')).toBeCloseTo(d.length('K', 'S'), 7);
  expect(d.length('K', 'S')).toBeCloseTo(d.length('K', 'Y'), 7);
});

check('ISL 2016 G6', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  expect(d.angle('A', 'B', 'C')).toBeCloseTo(d.angle('A', 'D', 'C'), 7);
  expect(d.angle('A', 'B', 'E')).toBeCloseTo(d.angle('E', 'B', 'C'), 7);
  expect(d.angle('A', 'D', 'F')).toBeCloseTo(d.angle('F', 'D', 'C'), 7);
  expect(d.angle('A', 'B', 'C')).toBeLessThan(90);
  d.ordered('A', 'E', 'C');
  d.ordered('A', 'F', 'C');
  d.ordered('B', 'X', 'M');
  d.ordered('D', 'Y', 'M');
  d.collinear('B', 'E', 'P');
  d.collinear('D', 'F', 'P');
  d.collinear('X', 'E', 'Q');
  d.collinear('Y', 'F', 'Q');
  d.midpoint('M', 'A', 'C');
  d.onCircle('ω', 'X', 'Y');
});

check('ISL 2016 G7', (d) => {
  expect(d.length('B', 'I_A')).toBeCloseTo(d.length('B', "I_A'"), 7);
  expect(d.length('C', 'I_A')).toBeCloseTo(d.length('C', "I_A'"), 7);
  expect(d.length('A', 'I_B')).toBeCloseTo(d.length('A', "I_B'"), 7);
  expect(d.length('C', 'I_B')).toBeCloseTo(d.length('C', "I_B'"), 7);
  d.onLine('l_A', 'P');
  d.onLine('l_B', 'P');
  d.touches('v', 'm');
  d.onCircle('w', 'X', 'Y');
  d.collinear('P', 'X', 'Y');
});

check('ISL 2016 G8', (d) => {
  d.acute('A', 'B', 'C');
  d.ordered('B', 'A_1', 'C');
  d.ordered('C', 'B_1', 'A');
  d.ordered('A', 'C_1', 'B');
  d.collinear('A', 'I', 'A_1');
  d.collinear('B', 'I', 'B_1');
  d.collinear('C', 'I', 'C_1');
  d.orthocenter('H', 'A_1', 'B_1', 'C_1');
});
