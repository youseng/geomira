import { expect } from 'vitest';
import { check } from './regional-geometry';

check('chinatst-2019-p1', (d) => {
  d.cyclicOrder('ω', 'A', 'B', 'C', 'D', 'E');
  d.equidistant('O', 'A', 'B', 'C', 'D', 'E');
  d.equal('A', 'B', 'A', 'E');
  d.equal('A', 'B', 'C', 'D');
  d.midpoint('I', 'B', 'C');
  d.midpoint('J', 'D', 'E');
  d.orthocenter('F', 'A', 'B', 'E');
  for (const axis of ['x', 'y'] as const) {
    expect(3 * d.point('G')[axis]).toBeCloseTo(
      d.point('A')[axis] + d.point('I')[axis] + d.point('J')[axis],
      9,
    );
  }
  d.ordered('C', 'H', 'E');
  d.ordered('B', 'H', 'D');
  d.collinear('O', 'G', 'M');
  d.collinear('F', 'H', 'M');
  d.perpendicular('A', 'M', 'C', 'D');
});

check('chinatst-2019-p7', (d) => {
  d.onCircle('ω', 'B', 'C', 'P');
  d.equidistant('O', 'B', 'C', 'P');
  d.perpendicular('A', 'B', 'O', 'B');
  d.perpendicular('A', 'C', 'O', 'C');
  expect(d.sameSide('B', 'C', 'O', 'P')).toBe(false);
  d.collinear('A', 'B', 'D');
  d.collinear('A', 'C', 'E');
  d.collinear('D', 'P', 'E');
  d.perpendicular('O', 'P', 'D', 'E');
  d.collinear('A', 'O', 'U');
  d.collinear('A', 'O', 'V');
  d.collinear('B', 'P', 'U');
  d.collinear('C', 'P', 'V');
  d.perpendicular('P', 'M', 'A', 'B');
  d.collinear('D', 'V', 'M');
  d.perpendicular('P', 'N', 'A', 'C');
  d.collinear('E', 'U', 'N');
});

check('chinatst-2019-p11', (d) => {
  d.convex(['A', 'B', 'C'], 'P');
  d.midpoint('M', 'B', 'C');
  d.onCircle('ω', 'B', 'C', 'D', 'E');
  d.equidistant('M', 'B', 'C', 'D', 'E');
  d.ordered('A', 'D', 'B');
  d.ordered('A', 'E', 'C');
  d.equalAngles('P', 'B', 'A', 'P', 'A', 'C');
  d.equalAngles('P', 'C', 'A', 'P', 'A', 'B');
  expect(2 * d.length('P', 'M') * d.length('D', 'E')).toBeCloseTo(d.length('B', 'C') ** 2, 7);
  d.smaller('M', 'B', 'M', 'X');
  d.parallel('X', 'M', 'A', 'P');
  expect(d.length('X', 'B') / d.length('X', 'C')).toBeCloseTo(
    d.length('A', 'B') / d.length('A', 'C'),
    8,
  );
  expect(d.angle('B', 'X', 'C') + d.angle('B', 'A', 'C')).toBeCloseTo(90, 7);
});

check('chinatst-2019-p17', (d) => {
  d.convex(['A', 'B', 'C']);
  d.collinear('D', 'B', 'C');
  d.perpendicular('A', 'D', 'B', 'C');
  d.collinear('A', 'B', 'E');
  d.collinear('A', 'B', 'F');
  d.ordered('E', 'B', 'F');
  d.equal('B', 'D', 'B', 'E');
  d.equal('B', 'D', 'B', 'F');
  d.incenter('I', 'A', 'B', 'C');
  expect(d.sameSide('B', 'C', 'A', 'J')).toBe(false);
  expect(d.segmentDistance('J', 'B', 'C')).toBeCloseTo(d.segmentDistance('J', 'A', 'B'), 8);
  expect(d.segmentDistance('J', 'B', 'C')).toBeCloseTo(d.segmentDistance('J', 'A', 'C'), 8);
  d.onCircle('ω', 'A', 'B', 'C');
});

check('chinatst-2019-p19', (d) => {
  d.cyclicOrder('ω', 'A', 'B', 'C', 'D');
  d.equidistant('O', 'A', 'B', 'C', 'D');
  d.midpoint('M', 'B', 'C');
  d.midpoint('N', 'C', 'D');
  d.ordered('A', 'E', 'B');
  d.ordered('A', 'F', 'D');
  d.midpoint('O', 'E', 'F');
  d.collinear('E', 'N', 'P');
  d.collinear('F', 'M', 'P');
  d.equidistant('S', 'P', 'E', 'F');
  d.collinear('P', 'O', 'Q');
  d.collinear('P', 'O', 'R');
  d.collinear('A', 'D', 'Q');
  d.collinear('B', 'A', 'R');
  d.convex(['O', 'S', 'P', 'C']);
  d.parallel('O', 'S', 'P', 'C');
  d.parallel('S', 'P', 'C', 'O');
  d.equal('A', 'Q', 'A', 'R');
});

check('chinatst-2020-p2', (d) => {
  d.convex(['A', 'B', 'C']);
  d.equal('A', 'B', 'A', 'C');
  d.midpoint('M', 'B', 'C');
  d.ordered('A', 'D', 'B');
  d.ordered('C', 'A', 'E');
  d.collinear('M', 'D', 'E');
  d.ordered('M', 'F', 'E');
  d.equal('E', 'F', 'D', 'M');
  d.ordered('M', 'K', 'D');
  d.onCircle('Γ_1', 'B', 'D', 'K', 'L');
  d.onCircle('Γ_2', 'C', 'E', 'K', 'L');
  expect(d.length('K', 'L')).toBeGreaterThan(0.01);
  d.onCircle('ω_1', 'L', 'D', 'E');
  d.onCircle('ω_2', 'L', 'K', 'M');
  const a = d.circle('ω_1'),
    b = d.circle('ω_2');
  expect(a.radius).toBeCloseTo(b.radius, 8);
  for (const axis of ['x', 'y'] as const) {
    expect(a.center[axis] + b.center[axis]).toBeCloseTo(2 * d.point('L')[axis], 8);
  }
  d.perpendicular('B', 'F', 'B', 'C');
});
