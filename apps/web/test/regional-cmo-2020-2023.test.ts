import { expect } from 'vitest';
import { check } from './regional-geometry';

check('cmo-2020-p2', (d) => {
  d.convex(['A', 'B', 'C']);
  d.smaller('A', 'C', 'A', 'B');
  d.ordered('B', 'D', 'C');
  d.equalAngles('B', 'A', 'D', 'D', 'A', 'C');
  d.ordered('D', 'A', 'P');
  d.onCircle('u', 'A', 'B', 'D', 'Q');
  d.onCircle('v', 'A', 'C', 'D', 'R');
  d.tangent('u', 'P', 'Q');
  d.tangent('v', 'P', 'R');
  expect(d.sameSide('A', 'D', 'Q', 'B')).toBe(true);
  expect(d.sameSide('A', 'D', 'R', 'C')).toBe(true);
  d.ordered('B', 'K', 'R');
  d.ordered('C', 'K', 'Q');
  d.collinear('Q', 'D', 'E');
  d.collinear('A', 'D', 'L');
  d.collinear('R', 'D', 'F');
  d.parallel('E', 'K', 'B', 'C');
  d.collinear('E', 'K', 'L');
  d.collinear('E', 'K', 'F');
  d.equal('E', 'L', 'F', 'K');
});

check('cmo-2021-p4', (d) => {
  d.acute('A', 'B', 'C');
  d.smaller('A', 'C', 'A', 'B');
  d.onCircle('ω', 'A', 'B', 'C', 'K', 'M');
  d.equidistant('O', 'A', 'B', 'C', 'K', 'M');
  expect(d.sameSide('B', 'C', 'A', 'M')).toBe(false);
  d.equal('M', 'B', 'M', 'C');
  d.midpoint('O', 'A', 'K');
  d.parallel('D', 'E', 'A', 'M');
  d.collinear('D', 'O', 'E');
  d.ordered('A', 'D', 'B');
  d.ordered('C', 'A', 'E');
  d.collinear('B', 'M', 'P');
  d.collinear('C', 'K', 'P');
  d.collinear('C', 'M', 'Q');
  d.collinear('B', 'K', 'Q');
  expect(d.angle('O', 'E', 'B') + d.angle('O', 'P', 'B')).toBeCloseTo(
    d.angle('O', 'D', 'C') + d.angle('O', 'Q', 'C'),
    7,
  );
});

check('cmo-2022-p1', (d) => {
  d.convex(['A', 'B', 'C', 'D'], 'I');
  d.equal('A', 'B', 'D', 'A');
  d.equal('B', 'C', 'C', 'D');
  d.lengthIs('A', 'B', 5);
  d.lengthIs('B', 'C', 4);
  const circle = d.circle('u');
  expect(circle.center.x).toBeCloseTo(d.point('I').x, 8);
  expect(circle.center.y).toBeCloseTo(d.point('I').y, 8);
  d.tangentSides(circle, ['A', 'B', 'C', 'D']);
});

check('cmo-2022-p5', (d) => {
  d.lengthIs('A', 'B', 1);
  expect(d.figure.scene.primitives.map((p) => p.shape.kind)).toEqual(['point', 'point']);
});

check('cmo-2023-p2', (d) => {
  d.lengthIs('A', 'B', 1);
  d.lengthIs('B', 'C', 1);
  d.lengthIs('C', 'A', 1);
  d.ordered('B', 'D', 'C');
  d.ordered('C', 'E', 'A');
  d.ordered('A', 'F', 'B');
  d.convex(['D', 'E', 'F']);
  expect(d.length('D', 'E') / 20).toBeCloseTo(d.length('E', 'F') / 22, 9);
  expect(d.length('D', 'E') / 20).toBeCloseTo(d.length('F', 'D') / 38, 9);
  d.collinear('B', 'C', 'X');
  d.collinear('C', 'A', 'Y');
  d.collinear('A', 'B', 'Z');
  d.convex(['X', 'Y', 'Z']);
  d.perpendicular('X', 'Y', 'D', 'E');
  d.perpendicular('Y', 'Z', 'E', 'F');
  d.perpendicular('Z', 'X', 'F', 'D');
});
