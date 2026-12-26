import { expect } from 'vitest';
import { check } from './regional-geometry';

check('msst-2023-p2', (d) => {
  d.orthocenter('H', 'A', 'B', 'C');
  for (const point of ['A', 'P']) d.onLine('l_b', point);
  for (const point of ['A', 'Q']) d.onLine('l_c', point);
  d.equalAngles('B', 'A', 'H', 'H', 'A', 'P');
  d.equalAngles('C', 'A', 'H', 'H', 'A', 'Q');
  expect(d.sameSide('A', 'H', 'B', 'P')).toBe(false);
  expect(d.sameSide('A', 'H', 'C', 'Q')).toBe(false);
  d.collinear('C', 'H', 'P');
  d.collinear('B', 'H', 'Q');
  d.onLine('ah', 'A');
  d.onLine('ah', 'H');
  d.onLine('pq', 'P');
  d.onLine('pq', 'Q');
});

check('msst-2023-p6', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.cyclicOrder('w', 'A', 'B', 'C', 'D');
  d.equidistant('O', 'A', 'B', 'C', 'D');
  d.ordered('A', 'P', 'B');
  d.ordered('A', 'Q', 'C');
  d.ordered('D', 'R', 'B');
  d.ordered('D', 'S', 'C');
  d.reflection('X', 'D', 'P', 'Q');
  d.reflection('Y', 'A', 'R', 'S');
  d.onCircle('u', 'A', 'O', 'D', 'P', 'Q', 'R', 'S');
  d.onCircle('v', 'B', 'P', 'X');
  d.onCircle('z', 'C', 'S', 'Y');
});

check('msst-2024-p1', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.cyclicOrder('w', 'A', 'B', 'C', 'D');
  expect(d.length('A', 'C')).toBeCloseTo(2 * d.circle('w').radius, 8);
  d.collinear('B', 'D', 'K');
  d.perpendicular('C', 'K', 'B', 'D');
  d.collinear('B', 'D', 'T');
  d.tangent('w', 'A', 'T');
  d.onCircle('w', 'X');
  d.collinear('A', 'K', 'X');
  d.collinear('A', 'K', 'Y');
  d.degrees('T', 'Y', 'A', 90);
  d.equal('A', 'Y', 'K', 'X');
});

check('msst-2024-p8', (d) => {
  d.incenter('I', 'A', 'B', 'C');
  expect(d.sameSide('B', 'C', 'A', 'J')).toBe(false);
  expect(d.sameSide('A', 'B', 'C', 'J')).toBe(true);
  expect(d.sameSide('A', 'C', 'B', 'J')).toBe(true);
  const radius = d.segmentDistance('J', 'B', 'C');
  expect(d.segmentDistance('J', 'A', 'B')).toBeCloseTo(radius, 8);
  expect(d.segmentDistance('J', 'A', 'C')).toBeCloseTo(radius, 8);
  for (const point of ['A', 'P', 'Q', 'R', 'S']) d.onLine('l', point);
  d.perpendicular('A', 'P', 'B', 'C');
  d.collinear('B', 'I', 'P');
  d.collinear('C', 'I', 'Q');
  d.collinear('B', 'J', 'R');
  d.collinear('C', 'J', 'S');
  d.ordered('B', 'K', 'C');
  d.equalAngles('B', 'A', 'K', 'K', 'A', 'C');
  d.onCircle('w', 'A', 'B', 'C', 'L');
  expect(d.length('A', 'L')).toBeCloseTo(2 * d.circle('w').radius, 8);
  d.onCircle('u', 'I', 'P', 'Q');
  d.onCircle('v', 'J', 'R', 'S');
  d.equidistant('U', 'I', 'P', 'Q');
  d.equidistant('V', 'J', 'R', 'S');
  d.onLine('kl', 'K');
  d.onLine('kl', 'L');
  d.onLine('uv', 'U');
  d.onLine('uv', 'V');
});

check('msst-2025-p2', (d) => {
  d.midpoint('M', 'B', 'C');
  d.perpendicular('A', 'C', 'C', 'D');
  d.perpendicular('B', 'C', 'M', 'D');
  d.equidistant('D', 'B', 'C');
  d.collinear('A', 'D', 'E');
  d.parallel('B', 'E', 'C', 'D');
  d.equalAngles('A', 'B', 'C', 'B', 'E', 'M');
});

check('msst-2025-p7', (d) => {
  expect(d.figure.scene.primitives.map((p) => p.name).sort()).toEqual(['A', 'G']);
  expect(d.figure.doc.objects.map((o) => o.name).sort()).toEqual(['A', 'G']);
  expect(d.length('A', 'G')).toBeGreaterThan(0);
});
