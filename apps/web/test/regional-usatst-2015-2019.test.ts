import { expect } from 'vitest';
import { check } from './regional-geometry';

check('usatst-2015-p1', (d) => {
  for (const [x, y, z] of [
    ['A', 'B', 'C'],
    ['B', 'C', 'A'],
    ['C', 'A', 'B'],
  ] as const) {
    expect(Math.abs(d.length(x, y) - d.length(y, z))).toBeGreaterThan(1e-7);
  }
  d.incenter('I', 'A', 'B', 'C');
  d.ordered('B', 'D', 'C');
  d.ordered('C', 'E', 'A');
  d.ordered('A', 'F', 'B');
  d.onCircle('w', 'D', 'E', 'F');
  d.perpendicular('I', 'D', 'B', 'C');
  d.perpendicular('I', 'E', 'C', 'A');
  d.perpendicular('I', 'F', 'A', 'B');
  d.midpoint('M', 'B', 'C');
  d.convex(['A', 'B', 'C'], 'P');
  d.equal('M', 'D', 'M', 'P');
  d.equalAngles('P', 'A', 'B', 'P', 'A', 'C');
  d.onCircle('w', 'Q');
  d.perpendicular('A', 'Q', 'Q', 'D');
  const e = Math.abs(d.angle('P', 'Q', 'E') - 90);
  const f = Math.abs(d.angle('P', 'Q', 'F') - 90);
  expect(Math.min(e, f)).toBeCloseTo(0, 7);
});

check('usatst-2015-p6', (d) => {
  expect(Math.abs(d.length('A', 'B') - d.length('B', 'C'))).toBeGreaterThan(1e-7);
  d.midpoint('M_a', 'B', 'C');
  d.midpoint('M_b', 'C', 'A');
  d.midpoint('M_c', 'A', 'B');
  d.orthocenter('H', 'A', 'B', 'C');
  d.equidistant('O', 'A', 'B', 'C');
  d.collinear('O', 'H', 'S');
  d.onCircle('w', 'M_a', 'M_b', 'M_c', 'X', 'Y', 'Z');
  d.collinear('M_a', 'S', 'X');
  d.collinear('M_b', 'S', 'Y');
  d.collinear('M_c', 'S', 'Z');
  d.collinear('A', 'X', 'P');
  d.collinear('B', 'Y', 'P');
  d.collinear('C', 'Z', 'P');
});

check('usatst-2016-p2', (d) => {
  for (const [x, y, z] of [
    ['A', 'B', 'C'],
    ['B', 'C', 'A'],
    ['C', 'A', 'B'],
  ] as const) {
    expect(Math.abs(d.length(x, y) - d.length(y, z))).toBeGreaterThan(1e-7);
  }
  d.onCircle('Ω', 'A', 'B', 'C', 'M', 'T');
  d.incenter('I', 'A', 'B', 'C');
  d.ordered('B', 'D', 'C');
  d.perpendicular('I', 'D', 'B', 'C');
  d.onCircle('w', 'D');
  d.ordered('B', 'K', 'C');
  d.equalAngles('B', 'A', 'K', 'K', 'A', 'C');
  d.ordered('A', 'K', 'M');
  d.onCircle('u', 'D', 'K', 'M', 'S_1', 'S_2', 'T');
  d.onCircle('v', 'S_1', 'S_2');
  d.tangentSides(d.circle('w'), ['A', 'B', 'C']);
  expect(d.sameSide('B', 'C', 'A', 'J')).toBe(false);
  expect(d.sameSide('A', 'B', 'C', 'J')).toBe(true);
  expect(d.sameSide('A', 'C', 'B', 'J')).toBe(true);
  expect(d.segmentDistance('J', 'A', 'B')).toBeCloseTo(d.segmentDistance('J', 'B', 'C'), 8);
  expect(d.segmentDistance('J', 'A', 'C')).toBeCloseTo(d.segmentDistance('J', 'B', 'C'), 8);
  d.tangent('v', 'A', 'B');
  d.tangent('v', 'B', 'C');
  d.tangent('v', 'C', 'A');
  expect(
    Math.min(d.segmentDistance('S_1', 'A', 'T'), d.segmentDistance('S_2', 'A', 'T')),
  ).toBeCloseTo(0, 7);
});

check('usatst-2016-p6', (d) => {
  for (const [x, y, z] of [
    ['A', 'B', 'C'],
    ['B', 'C', 'A'],
    ['C', 'A', 'B'],
  ] as const) {
    expect(Math.abs(d.length(x, y) - d.length(y, z))).toBeGreaterThan(1e-7);
  }
  d.acute('A', 'B', 'C');
  d.convex(['A', 'B', 'C'], 'P');
  d.ordered('B', 'A_1', 'C');
  d.ordered('C', 'B_1', 'A');
  d.ordered('A', 'C_1', 'B');
  d.perpendicular('P', 'A_1', 'B', 'C');
  d.perpendicular('P', 'B_1', 'C', 'A');
  d.perpendicular('P', 'C_1', 'A', 'B');
  d.collinear('A', 'A_1', 'K');
  d.collinear('B', 'B_1', 'K');
  d.collinear('C', 'C_1', 'K');
  expect(d.angle('P', 'A', 'B') + d.angle('P', 'B', 'C') + d.angle('P', 'C', 'A')).toBeCloseTo(
    90,
    7,
  );
});

check('usatst-2017-p2', (d) => {
  for (const [x, y, z] of [
    ['A', 'B', 'C'],
    ['B', 'C', 'A'],
    ['C', 'A', 'B'],
  ] as const) {
    expect(Math.abs(d.length(x, y) - d.length(y, z))).toBeGreaterThan(1e-7);
  }
  d.acute('A', 'B', 'C');
  d.equidistant('O', 'A', 'B', 'C');
  d.orthocenter('H', 'A', 'B', 'C');
  for (const [a, b, c, t, r, s] of [
    ['A', 'B', 'C', 'T', 'w_a', 'u_a'],
    ['B', 'C', 'A', 'U', 'w_b', 'u_b'],
    ['C', 'A', 'B', 'V', 'w_c', 'u_c'],
  ] as const) {
    const x = a + '_1',
      y = a + '_2';
    d.collinear(b, c, t);
    d.perpendicular(a, t, a, 'O');
    d.onCircle(r, a, t, x, y);
    d.perpendicular(a, x, t, x);
    d.perpendicular(a, y, t, y);
    d.onCircle(s, b, 'O', c, x, y);
    d.smaller('O', x, 'O', y);
    d.collinear(a, x, 'P');
    d.collinear(a, y, 'Q');
  }
  d.collinear('O', 'H', 'Q');
});

check('usatst-2017-p5', (d) => {
  d.ordered('B', 'E', 'C');
  d.perpendicular('A', 'E', 'B', 'C');
  d.ordered('B', 'D', 'C');
  d.onCircle('w', 'D', 'F', 'G');
  d.onCircle('u', 'A', 'B', 'C', 'F', 'G');
  d.tangent('w', 'B', 'C');
  d.tangent('w', 'C', 'A');
  d.tangent('w', 'A', 'B');
  expect(d.sameSide('B', 'C', 'A', 'J')).toBe(false);
  expect(d.sameSide('A', 'B', 'C', 'J')).toBe(true);
  expect(d.sameSide('A', 'C', 'B', 'J')).toBe(true);
  expect(d.segmentDistance('J', 'A', 'B')).toBeCloseTo(d.segmentDistance('J', 'B', 'C'), 8);
  expect(d.segmentDistance('J', 'A', 'C')).toBeCloseTo(d.segmentDistance('J', 'B', 'C'), 8);
});

check('usatst-2018-p5', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.cyclicOrder('w', 'A', 'B', 'C', 'D');
  d.ordered('A', 'H', 'C');
  d.ordered('B', 'H', 'D');
  d.perpendicular('A', 'C', 'B', 'D');
  expect(Math.abs(d.length('A', 'B') - d.length('B', 'C'))).toBeGreaterThan(1e-7);
  expect(Math.abs(d.length('B', 'C') - d.length('C', 'D'))).toBeGreaterThan(1e-7);
  d.midpoint('M', 'B', 'C');
  d.midpoint('N', 'C', 'D');
  d.ordered('M', 'H', 'S');
  d.ordered('N', 'H', 'T');
  d.ordered('A', 'S', 'D');
  d.ordered('A', 'T', 'B');
});

check('usatst-2019-p1', (d) => {
  d.midpoint('M', 'A', 'B');
  d.midpoint('N', 'A', 'C');
  d.onCircle('w', 'A', 'B', 'C');
  d.tangent('w', 'A', 'X');
  d.onCircle('ω_B', 'M', 'B', 'P');
  d.onCircle('ω_C', 'N', 'C', 'P');
  d.tangent('ω_B', 'M', 'X');
  d.tangent('ω_C', 'N', 'X');
  d.collinear('B', 'C', 'P');
});

check('usatst-2019-p6', (d) => {
  d.incenter('I', 'A', 'B', 'C');
  d.collinear('D', 'B', 'C');
  d.perpendicular('A', 'I', 'I', 'D');
  for (const [a, b, c, j] of [
    ['A', 'B', 'C', 'J'],
    ['B', 'C', 'A', 'K'],
    ['C', 'A', 'B', 'L'],
  ] as const) {
    expect(d.sameSide(b, c, a, j)).toBe(false);
    expect(d.sameSide(a, b, c, j)).toBe(true);
    expect(d.sameSide(a, c, b, j)).toBe(true);
    const foot = a + '_1';
    d.ordered(b, foot, c);
    d.perpendicular(foot, j, b, c);
    const r = d.length(foot, j);
    expect(d.segmentDistance(j, a, b)).toBeCloseTo(r, 8);
    expect(d.segmentDistance(j, a, c)).toBeCloseTo(r, 8);
  }
  d.onCircle('w', 'A', 'B_1', 'A_1', 'C_1');
  d.onCircle('u', 'D', 'B_1', 'C_1');
  d.tangent('u', 'A', 'D');
});
