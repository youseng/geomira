import { expect } from 'vitest';
import { check } from './regional-geometry';

check('igo-2023-e2', (d) => {
  d.equal('A', 'B', 'A', 'C');
  d.degrees('B', 'A', 'C', 30);
  d.ordered('A', 'K', 'L', 'B');
  d.ordered('A', 'M', 'C');
  d.equal('A', 'L', 'C', 'M');
  d.degrees('A', 'M', 'K', 45);
  d.degrees('L', 'M', 'C', 75);
  expect(d.length('K', 'M') + d.length('M', 'L')).toBeCloseTo(d.length('B', 'C'), 8);
});

check('igo-2023-e4', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.ordered('A', 'E', 'C');
  d.ordered('B', 'E', 'D');
  d.equal('C', 'D', 'B', 'C');
  d.equal('B', 'C', 'B', 'E');
  expect(d.length('A', 'D') + d.length('D', 'C')).toBeGreaterThanOrEqual(d.length('A', 'B'));
});

check('igo-2023-i1', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.equal('A', 'B', 'B', 'C');
  d.equal('B', 'C', 'C', 'D');
  d.equal('C', 'D', 'D', 'A');
  d.perpendicular('A', 'B', 'B', 'C');
  d.midpoint('M', 'A', 'B');
  d.midpoint('N', 'B', 'C');
  d.midpoint('P', 'A', 'C');
  d.midpoint('P', 'B', 'D');
  expect(d.sameSide('B', 'C', 'P', 'Q')).toBe(false);
  expect(d.sameSide('A', 'B', 'P', 'R')).toBe(false);
  for (const [center, vertices] of [
    ['Q', ['B', 'N', 'H_1', 'H_2', 'H_3', 'E']],
    ['R', ['S', 'M', 'B', 'E', 'V_1', 'V_2', 'V_3', 'V_4', 'V_5', 'V_6', 'V_7', 'V_8']],
  ] as const) {
    d.convex([...vertices]);
    d.equidistant(center, 'B', ...vertices);
    for (const [i, a] of vertices.entries()) {
      const b = vertices[i + 1] ?? vertices[0];
      d.equal(a, b, 'B', 'M');
      d.degrees(a, center, b, 360 / vertices.length);
    }
  }
  d.cyclic('P', 'Q', 'R', 'S');
});

check('igo-2023-i2', (d) => {
  d.convex(['A', 'B', 'C', 'D', 'E', 'F'], 'P');
  d.convex(['B', 'C', 'E', 'F']);
  d.equal('B', 'C', 'C', 'E');
  d.equal('C', 'E', 'E', 'F');
  d.equal('E', 'F', 'F', 'B');
  d.perpendicular('B', 'C', 'C', 'E');
  d.equal('B', 'A', 'B', 'P');
  d.perpendicular('B', 'A', 'B', 'P');
  d.equal('C', 'P', 'C', 'D');
  d.perpendicular('C', 'P', 'C', 'D');
  d.collinear('A', 'F', 'G');
  d.collinear('D', 'E', 'G');
  d.perpendicular('G', 'P', 'B', 'C');
});

check('igo-2023-i3', (d) => {
  d.onCircle('ω', 'A', 'B', 'C', 'M');
  expect(d.angle('A', 'B', 'C')).toBeCloseTo(3 * d.angle('A', 'C', 'B'), 7);
  d.equalAngles('B', 'A', 'M', 'M', 'A', 'C');
  d.ordered('A', 'D', 'M');
  d.ordered('B', 'D', 'C');
  d.ordered('C', 'M', 'E');
  expect(d.length('M', 'E')).toBeCloseTo(d.circle('ω').radius, 8);
  d.onCircle('u', 'A', 'C', 'E');
  d.onCircle('v', 'B', 'D', 'M');
  d.contacts('u', 'v', true);
});

check('igo-2023-i4', (d) => {
  d.onCircle('ω', 'A', 'B', 'C', 'P');
  expect(d.sameSide('B', 'C', 'P', 'A')).toBe(true);
  d.equidistant('P', 'B', 'C');
  d.orthocenter('H', 'A', 'B', 'C');
  d.convex(['H', 'A', 'P', 'Q']);
  d.parallel('H', 'A', 'Q', 'P');
  d.parallel('A', 'P', 'H', 'Q');
  d.convex(['S', 'A', 'C', 'Q']);
  d.parallel('S', 'A', 'Q', 'C');
  d.parallel('A', 'C', 'S', 'Q');
  d.midpoint('T', 'A', 'Q');
  d.collinear('S', 'Q', 'R');
  d.collinear('P', 'B', 'R');
});

check('igo-2023-a1', (d) => {
  d.acute('A', 'B', 'C');
  d.ordered('B', 'P', 'C');
  d.equalAngles('B', 'A', 'P', 'P', 'A', 'C');
  d.ordered('A', 'D', 'B');
  d.ordered('A', 'E', 'C');
  d.parallel('B', 'C', 'D', 'E');
  d.ordered('P', 'K', 'D');
  d.ordered('P', 'L', 'E');
  d.onCircle('ω', 'A', 'D', 'E', 'K', 'L');
  d.cyclic('B', 'C', 'K', 'L');
});

check('igo-2023-a2', (d) => {
  d.incenter('I', 'A', 'B', 'C');
  d.ordered('B', 'I', 'X');
  d.ordered('C', 'I', 'Y');
  d.ordered('A', 'X', 'C');
  d.ordered('A', 'Y', 'B');
  d.onCircle('ω', 'A', 'B', 'C', 'M');
  expect(d.sameSide('B', 'C', 'M', 'A')).toBe(true);
  d.equidistant('M', 'B', 'C');
  d.cyclicOrder('u', 'M', 'X', 'I', 'Y');
  const quad = d.side('M', 'B', 'I') + d.side('M', 'I', 'C');
  const pentagon = d.side('B', 'C', 'X') + d.side('B', 'X', 'I') + d.side('B', 'I', 'Y');
  expect(Math.abs(quad)).toBeCloseTo(Math.abs(pentagon), 7);
});

check('igo-2023-a4', (d) => {
  d.incenter('I', 'A', 'B', 'C');
  d.ordered('B', 'I', 'E');
  d.ordered('C', 'I', 'F');
  d.ordered('A', 'E', 'C');
  d.ordered('A', 'F', 'B');
  d.ordered('B', 'D', 'C');
  d.perpendicular('I', 'D', 'B', 'C');
  d.orthocenter('M', 'A', 'I', 'F');
  d.orthocenter('N', 'A', 'I', 'E');
  d.collinear('E', 'M', 'P');
  d.collinear('F', 'N', 'P');
  d.midpoint('X', 'B', 'C');
  d.collinear('A', 'D', 'Y');
  d.perpendicular('X', 'Y', 'I', 'P');
  expect(d.side('A', 'I', 'X') + d.side('A', 'I', 'Y')).toBeCloseTo(0, 8);
  expect(d.sameSide('A', 'I', 'X', 'Y')).toBe(false);
});

check('igo-2023-a5', (d) => {
  d.midpoint('M', 'A', 'C');
  d.midpoint('N', 'A', 'B');
  d.ordered('B', 'D', 'C');
  d.perpendicular('A', 'D', 'B', 'C');
  d.equidistant('O', 'A', 'B', 'C');
  d.onCircle('u', 'B', 'O', 'C', 'R', 'T');
  d.onCircle('v', 'D', 'M', 'N', 'R', 'T');
  d.collinear('D', 'T', 'E');
  d.collinear('D', 'R', 'F');
  d.collinear('M', 'N', 'E');
  d.collinear('M', 'N', 'F');
  d.collinear('C', 'T', 'K');
  d.collinear('B', 'R', 'K');
  d.ordered('P', 'D', 'K');
  d.equalAngles('B', 'P', 'K', 'K', 'P', 'C');
  d.onCircle('w', 'A', 'R', 'T');
  d.onCircle('z', 'P', 'E', 'F');
  d.contacts('w', 'z', true);
});
