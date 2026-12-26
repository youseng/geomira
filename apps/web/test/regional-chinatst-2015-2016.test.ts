import { expect } from 'vitest';
import { check } from './regional-geometry';

check('chinatst-2015-p1', (d) => {
  d.convex(['A', 'B', 'C']);
  d.onCircle('Γ', 'A', 'E', 'F', 'P');
  d.ordered('A', 'E', 'C');
  d.ordered('A', 'F', 'B');
  d.onCircle('ω', 'A', 'B', 'C', 'P');
  d.equidistant('O', 'A', 'B', 'C', 'P');
  d.reflection('Q', 'P', 'E', 'F');
  d.collinear('B', 'C', 'Q');
  d.onCircle('Γ', 'O');
});

check('chinatst-2015-p9', (d) => {
  d.acute('A', 'B', 'C');
  d.smaller('A', 'B', 'A', 'C');
  d.equidistant('O', 'A', 'B', 'C');
  d.midpoint('D', 'B', 'C');
  for (const axis of ['x', 'y'] as const) {
    expect(3 * d.point('G')[axis]).toBeCloseTo(
      d.point('A')[axis] + d.point('B')[axis] + d.point('C')[axis],
      9,
    );
  }
  d.onCircle('v', 'B', 'C', 'E');
  d.equal('D', 'E', 'D', 'B');
  d.perpendicular('A', 'E', 'B', 'C');
  expect(d.sameSide('B', 'C', 'A', 'E')).toBe(true);
  d.ordered('E', 'G', 'F');
  d.collinear('O', 'D', 'F');
  d.collinear('B', 'C', 'K');
  d.collinear('B', 'C', 'L');
  d.parallel('F', 'K', 'O', 'B');
  d.parallel('F', 'L', 'O', 'C');
  d.ordered('A', 'M', 'B');
  d.ordered('A', 'N', 'C');
  d.perpendicular('M', 'K', 'B', 'C');
  d.perpendicular('N', 'L', 'B', 'C');
  d.onCircle('ω', 'B', 'C');
  d.tangent('ω', 'O', 'B');
  d.tangent('ω', 'O', 'C');
  d.onCircle('u', 'A', 'M', 'N');
  d.contacts('u', 'ω');
});

check('chinatst-2015-p13', (d) => {
  d.convex(['A', 'B', 'C'], 'D');
  d.equal('A', 'B', 'A', 'C');
  d.smaller('B', 'C', 'A', 'C');
  expect(d.length('D', 'A')).toBeCloseTo(d.length('D', 'B') + d.length('D', 'C'), 8);
  d.equal('P', 'A', 'P', 'B');
  d.equal('Q', 'A', 'Q', 'C');
  expect(d.angle('A', 'D', 'P') + d.angle('B', 'D', 'P')).toBeCloseTo(180, 7);
  expect(d.angle('A', 'D', 'Q') + d.angle('C', 'D', 'Q')).toBeCloseTo(180, 7);
  d.cyclic('B', 'C', 'P', 'Q');
});

check('chinatst-2016-p1', (d) => {
  d.cyclicOrder('ω', 'A', 'B', 'C', 'D', 'E', 'F');
  d.equal('A', 'B', 'B', 'C');
  d.equal('B', 'C', 'C', 'D');
  d.equal('C', 'D', 'D', 'E');
  d.ordered('A', 'K', 'E');
  d.equalAngles('B', 'K', 'C', 'K', 'F', 'E');
  d.equalAngles('C', 'K', 'D', 'K', 'F', 'A');
  d.equal('K', 'C', 'K', 'F');
});

check('chinatst-2016-p5', (d) => {
  d.cyclicOrder('ω', 'A', 'B', 'C', 'D');
  d.equidistant('O', 'A', 'B', 'C', 'D');
  d.convex(['A', 'B', 'C', 'D'], 'I');
  d.convex(['A', 'B', 'C', 'D'], 'J');
  d.equalAngles('D', 'A', 'I', 'I', 'A', 'B');
  d.equalAngles('B', 'C', 'I', 'I', 'C', 'D');
  d.equalAngles('A', 'B', 'J', 'J', 'B', 'C');
  d.equalAngles('C', 'D', 'J', 'J', 'D', 'A');
  d.ordered('A', 'B', 'P');
  d.ordered('C', 'D', 'R');
  d.ordered('B', 'Q', 'C');
  d.ordered('D', 'S', 'A');
  for (const x of ['P', 'Q', 'R', 'S']) {
    d.collinear('I', 'J', x);
  }
  d.midpoint('M', 'P', 'R');
  d.midpoint('N', 'Q', 'S');
  expect(d.segmentDistance('O', 'I', 'J')).toBeGreaterThan(0.01);
  d.perpendicular('O', 'M', 'O', 'N');
});

check('chinatst-2016-p7', (d) => {
  d.acute('A', 'B', 'C');
  d.convex(['A', 'B', 'C'], 'P');
  d.reflection('D', 'P', 'B', 'C');
  d.reflection('E', 'P', 'C', 'A');
  d.reflection('F', 'P', 'A', 'B');
  d.ordered('A', 'P', 'L');
  d.ordered('B', 'P', 'M');
  d.ordered('C', 'P', 'N');
  d.onCircle('ω', 'A', 'B', 'C', 'L', 'M', 'N');
  d.onCircle('u', 'P', 'D', 'L', 'T');
  d.onCircle('v', 'P', 'E', 'M', 'T');
  d.onCircle('w', 'P', 'F', 'N', 'T');
  expect(d.length('P', 'T')).toBeGreaterThan(0.01);
});

check('chinatst-2016-p12', (d) => {
  d.cyclicOrder('ω', 'A', 'B', 'C', 'D');
  d.ordered('A', 'P', 'C');
  d.ordered('B', 'P', 'D');
  d.ordered('A', 'B', 'X');
  d.ordered('B', 'C', 'Y');
  d.ordered('A', 'D', 'Z');
  d.ordered('D', 'C', 'T');
  d.onCircle('Γ', 'X', 'Y', 'Z', 'T', 'S');
  d.tangent('Γ', 'A', 'B');
  d.tangent('Γ', 'B', 'C');
  d.tangent('Γ', 'A', 'D');
  d.tangent('Γ', 'D', 'C');
  d.onCircle('Ω', 'A', 'B', 'S');
  d.contacts('Γ', 'Ω');
  d.perpendicular('S', 'P', 'S', 'T');
});

check('chinatst-2016-p15', (d) => {
  d.cyclicOrder('ω', 'A', 'B', 'C', 'D');
  d.smaller('B', 'C', 'A', 'B');
  d.smaller('D', 'C', 'A', 'D');
  d.incenter('I', 'A', 'B', 'C');
  d.incenter('J', 'A', 'D', 'C');
  d.onCircle('u', 'A', 'C', 'X', 'Y');
  d.perpendicular('A', 'X', 'C', 'X');
  d.perpendicular('A', 'Y', 'C', 'Y');
  d.ordered('I', 'X', 'B');
  d.ordered('J', 'D', 'Y');
  d.cyclic('B', 'I', 'J', 'D');
  d.onCircle('v', 'B', 'I', 'J', 'D');
  d.reflection('X', 'Y', 'A', 'C');
});
