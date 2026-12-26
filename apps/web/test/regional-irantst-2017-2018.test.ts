import { expect } from 'vitest';
import { check } from './regional-geometry';

check('irantst-2017-p3', (d) => {
  expect(d.sameSide('B', 'C', 'A', 'I_a')).toBe(false);
  expect(d.sameSide('A', 'B', 'C', 'I_a')).toBe(true);
  expect(d.sameSide('A', 'C', 'B', 'I_a')).toBe(true);
  const r = d.segmentDistance('I_a', 'A', 'B');
  expect(d.segmentDistance('I_a', 'C', 'A')).toBeCloseTo(r, 8);
  expect(d.segmentDistance('I_a', 'B', 'C')).toBeCloseTo(r, 8);
  d.ordered('A', 'B', 'X');
  d.ordered('A', 'C', 'Y');
  d.onCircle('w', 'A', 'I_a', 'X', 'Y');
  d.ordered('I_a', 'S', 'B');
  d.ordered('I_a', 'T', 'C');
  d.equalAngles('A', 'X', 'I_a', 'B', 'T', 'I_a');
  d.equalAngles('A', 'Y', 'I_a', 'C', 'S', 'I_a');
  d.collinear('B', 'T', 'K');
  d.collinear('C', 'S', 'K');
  d.collinear('K', 'I_a', 'Z');
  d.collinear('T', 'S', 'Z');
  d.collinear('X', 'Y', 'Z');
});

check('irantst-2017-p5', (d) => {
  d.ordered('B', 'P', 'Q', 'C');
  d.equal('B', 'P', 'C', 'Q');
  d.ordered('A', 'E', 'B');
  d.ordered('A', 'F', 'C');
  d.onCircle('u', 'A', 'P', 'Q', 'E', 'F');
  d.collinear('E', 'P', 'T');
  d.collinear('F', 'Q', 'T');
  d.midpoint('M', 'B', 'C');
  d.parallel('M', 'X', 'A', 'B');
  d.parallel('M', 'Y', 'A', 'C');
  d.collinear('E', 'P', 'X');
  d.collinear('F', 'Q', 'Y');
  d.onCircle('v', 'T', 'X', 'Y');
  d.contacts('u', 'v');
});

check('irantst-2017-p7', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.parallel('A', 'B', 'C', 'D');
  d.ordered('A', 'P', 'C');
  d.ordered('B', 'P', 'D');
  d.onCircle('w_1', 'A', 'B');
  d.tangent('w_1', 'A', 'C');
  d.onCircle('w_2', 'C', 'D');
  d.tangent('w_2', 'B', 'D');
  d.onCircle('w_3', 'B', 'P', 'C');
  d.onCircle('w_1', 'E');
  d.onCircle('w_3', 'E');
  d.onCircle('w_2', 'F');
  d.onCircle('w_3', 'F');
  d.collinear('B', 'E', 'T');
  d.collinear('C', 'F', 'T');
  d.collinear('A', 'D', 'T');
});

check('irantst-2017-p14', (d) => {
  d.convex(['A', 'B', 'C', 'D'], 'P');
  d.degrees('B', 'P', 'C', 2 * d.angle('B', 'A', 'C'));
  d.equalAngles('P', 'C', 'A', 'P', 'A', 'D');
  d.equalAngles('P', 'D', 'A', 'P', 'A', 'C');
  d.degrees('P', 'B', 'D', Math.abs(d.angle('B', 'C', 'A') - d.angle('P', 'C', 'A')));
});

check('irantst-2017-p16', (d) => {
  const points = ['A', 'B', 'C', 'D', 'E', 'F'];
  for (const a of points) {
    for (const b of points.filter((name) => name > a)) {
      for (const c of points.filter((name) => name > b)) {
        expect(Math.abs(d.side(a, b, c))).toBeGreaterThan(1e-6);
        for (const p of points.filter((name) => name > c)) {
          // For each quadruple, p has zero power with respect to the circle through a,b,c.
          d.cyclic(a, b, c, p);
        }
      }
    }
  }
  d.onCircle('w', 'A', 'B', 'C', 'D', 'E', 'F');
});

check('irantst-2017-p18', (d) => {
  d.equidistant('O', 'A', 'B', 'C');
  d.orthocenter('H', 'A', 'B', 'C');
  d.reflection('P', 'A', 'O', 'H');
  expect(d.sameSide('B', 'C', 'A', 'P')).toBe(false);
  d.ordered('A', 'E', 'B');
  d.ordered('A', 'F', 'C');
  d.equal('B', 'E', 'P', 'C');
  d.equal('C', 'F', 'P', 'B');
  d.collinear('A', 'P', 'K');
  d.collinear('O', 'H', 'K');
  d.degrees('E', 'K', 'F', 90);
});

check('irantst-2018-p3', (d) => {
  d.midpoint('M', 'B', 'C');
  d.convex(['A', 'B', 'C'], 'I');
  d.ordered('A', 'E', 'B');
  d.ordered('A', 'F', 'C');
  d.onCircle('w', 'E', 'F', 'P', 'Q');
  d.tangent('w', 'A', 'B');
  d.tangent('w', 'A', 'C');
  d.tangent('w', 'M', 'P');
  d.tangent('w', 'M', 'Q');
  expect(d.segmentDistance('I', 'B', 'C')).toBeGreaterThan(d.circle('w').radius);
  d.equidistant('I', 'E', 'F', 'P', 'Q');
  expect(d.sameSide('A', 'M', 'P', 'B')).toBe(true);
  d.collinear('P', 'M', 'X');
  d.collinear('B', 'F', 'X');
  d.collinear('Q', 'M', 'Y');
  d.collinear('C', 'E', 'Y');
  d.equal('P', 'M', 'B', 'M');
  d.tangent('w', 'X', 'Y');
});

check('irantst-2018-p4', (d) => {
  expect(d.angle('B', 'A', 'C')).not.toBeCloseTo(90, 7);
  d.collinear('A', 'E', 'C');
  d.collinear('A', 'F', 'B');
  d.perpendicular('B', 'E', 'A', 'C');
  d.perpendicular('C', 'F', 'A', 'B');
  d.equalAngles('B', 'A', 'N', 'N', 'A', 'C');
  d.ordered('B', 'N', 'C');
  d.collinear('A', 'M', 'N');
  d.collinear('E', 'F', 'M');
  d.perpendicular('M', 'P', 'E', 'F');
  d.perpendicular('N', 'P', 'B', 'C');
  d.midpoint('T', 'B', 'C');
  d.collinear('A', 'P', 'T');
});

check('irantst-2018-p11', (d) => {
  d.equal('A', 'B', 'A', 'C');
  d.onCircle('w', 'A', 'B', 'C', 'P');
  d.ordered('B', 'Q', 'C');
  d.equal('A', 'P', 'A', 'Q');
  d.collinear('A', 'P', 'R');
  d.collinear('B', 'C', 'R');
  d.incenter('I', 'A', 'Q', 'R');
  d.tangentSides(d.circle('i'), ['A', 'Q', 'R']);
  d.tangent('i', 'B', 'T');
  d.tangent('i', 'C', 'T');
  expect(Math.abs(d.side('B', 'C', 'T'))).toBeGreaterThan(1e-7);
  d.onCircle('w', 'T');
});

check('irantst-2018-p13', (d) => {
  d.onCircle('w_1', 'A', 'B', 'L');
  d.equidistant('O', 'A', 'B', 'L');
  d.onCircle('w_2', 'A', 'B', 'O', 'P', 'K');
  d.ordered('A', 'S', 'B');
  d.perpendicular('O', 'S', 'A', 'B');
  d.collinear('O', 'S', 'P');
  d.equalAngles('A', 'S', 'L', 'L', 'S', 'P');
  expect(d.sameSide('O', 'P', 'A', 'L')).toBe(true);
  expect(d.sameSide('O', 'P', 'A', 'K')).toBe(true);
  d.equal('P', 'S', 'P', 'K');
  d.equal('S', 'L', 'K', 'L');
});

check('irantst-2018-p18', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.cyclicOrder('w', 'A', 'B', 'C', 'D');
  d.ordered('A', 'P', 'C');
  d.ordered('B', 'P', 'D');
  d.ordered('A', 'E', 'B');
  d.ordered('C', 'F', 'D');
  d.equalAngles('A', 'P', 'E', 'D', 'P', 'F');
  d.onCircle('u', 'P', 'E', 'F');
  d.onCircle('w', 'X', 'Y');
  d.onCircle('w_1', 'P', 'X');
  d.onCircle('w_2', 'P', 'Y');
  d.contacts('w', 'w_1', true);
  d.contacts('w', 'w_2', true);
  d.contacts('u', 'w_1', true);
  d.contacts('u', 'w_2');
  expect(d.length('E', 'X') / d.length('E', 'Y')).toBeCloseTo(
    d.length('F', 'X') / d.length('F', 'Y'),
    8,
  );
});
