import { expect } from 'vitest';
import { check } from './regional-geometry';

check('igo-2016-e1', (d) => {
  // Each grid square has side one. Coordinates are measured from the lower left.
  const point = (name: string, x: number, y: number) => {
    expect(d.point(name)).toEqual({ kind: 'point', x, y });
  };
  point('A', 12, 7);
  point('B', 1, 3);
  for (const [a, x, bottom, top] of [
    [1, 1, 1, 3],
    [2, 4, 1, 7],
    [3, 8, 4, 11],
  ] as const) {
    point('P_' + String(a), x, bottom);
    point('Q_' + String(a), x + 1, bottom);
    point('R_' + String(a), x + 1, top);
    point(a === 1 ? 'B' : 'S_' + String(a), x, top);
  }
  for (const x of Array.from({ length: 14 }, (_, i) => i)) {
    const line = d.line('v_' + String(x));
    expect(line.p.x).toBe(x);
    expect(line.p.y).toBe(0);
    expect(line.d.x).toBe(0);
    expect(line.d.y).toBe(12);
  }
  for (const y of Array.from({ length: 13 }, (_, i) => i)) {
    const line = d.line('h_' + String(y));
    expect(line.p.x).toBe(0);
    expect(line.p.y).toBe(y);
    expect(line.d.x).toBe(13);
    expect(line.d.y).toBe(0);
  }
});

check('igo-2016-e2', (d) => {
  d.onCircle('ω', 'A', 'B', 'C', 'Y', 'P');
  d.smaller('A', 'B', 'A', 'C');
  d.ordered('A', 'X', 'C');
  d.equal('C', 'X', 'C', 'Y');
  d.equal('A', 'B', 'C', 'X');
  expect(d.sameSide('B', 'C', 'A', 'Y')).toBe(false);
  d.ordered('Y', 'X', 'P');
  d.equal('P', 'B', 'P', 'C');
});

check('igo-2016-e3', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  expect(Math.abs(d.side('A', 'B', 'D') - d.side('A', 'B', 'C'))).toBeGreaterThan(0.01);
  expect(Math.abs(d.side('B', 'C', 'A') - d.side('B', 'C', 'D'))).toBeGreaterThan(0.01);
  d.parallel('A', 'P', 'B', 'C');
  d.parallel('C', 'P', 'B', 'A');
  d.parallel('B', 'Q', 'C', 'D');
  d.parallel('D', 'Q', 'C', 'B');
  d.parallel('C', 'R', 'D', 'A');
  d.parallel('A', 'R', 'D', 'C');
  d.parallel('D', 'S', 'A', 'B');
  d.parallel('B', 'S', 'A', 'D');
  const inner = ['P', 'Q', 'R', 'S'].filter(
    (p) =>
      d.sameSide('A', 'B', p, 'C') &&
      d.sameSide('B', 'C', p, 'D') &&
      d.sameSide('C', 'D', p, 'A') &&
      d.sameSide('D', 'A', p, 'B'),
  );
  expect(inner).toHaveLength(1);
});

check('igo-2016-e4', (d) => {
  d.degrees('B', 'A', 'C', 90);
  d.ordered('A', 'K', 'C');
  d.equal('K', 'B', 'K', 'C');
  d.ordered('A', 'L', 'B');
  d.equal('L', 'B', 'L', 'K');
  d.equalAngles('A', 'C', 'L', 'L', 'C', 'B');
  d.onLine('g', 'K');
  d.onLine('g', 'M');
  d.midpoint('M', 'B', 'C');
  d.perpendicular('K', 'M', 'B', 'C');
  d.onLine('h', 'L');
  d.onLine('h', 'N');
  d.midpoint('N', 'B', 'K');
  d.perpendicular('L', 'N', 'B', 'K');
});

check('igo-2016-e5', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.degrees('A', 'D', 'C', 135);
  const turn = d.angle('A', 'D', 'B') - d.angle('A', 'B', 'D');
  expect(turn).toBeCloseTo(2 * d.angle('D', 'A', 'B'), 8);
  expect(turn).toBeCloseTo(4 * d.angle('C', 'B', 'D'), 8);
  expect(d.length('B', 'C')).toBeCloseTo(Math.SQRT2 * d.length('C', 'D'), 8);
  expect(d.length('A', 'B')).toBeCloseTo(d.length('B', 'C') + d.length('A', 'D'), 8);
});

check('igo-2016-i1', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.parallel('A', 'B', 'C', 'D');
  d.midpoint('M', 'A', 'D');
  d.midpoint('N', 'B', 'C');
  d.onCircle('ω_1', 'A', 'D', 'X');
  d.onCircle('ω_2', 'B', 'C', 'Y');
  d.equidistant('M', 'A', 'D', 'X');
  d.equidistant('N', 'B', 'C', 'Y');
  d.degrees('A', 'X', 'D', 90);
  d.degrees('B', 'Y', 'C', 90);
  const perimeter =
    d.length('A', 'B') + d.length('B', 'C') + d.length('C', 'D') + d.length('D', 'A');
  expect(2 * d.length('X', 'Y')).toBeLessThanOrEqual(perimeter);
});

check('igo-2016-i2', (d) => {
  d.onCircle('c_1', 'A', 'B', 'Q', 'C');
  d.onCircle('c_2', 'A', 'B', 'P', 'D');
  d.tangent('c_1', 'A', 'P');
  d.ordered('P', 'B', 'Q');
  expect(d.length('O_2', 'Q')).toBeGreaterThan(d.circle('c_2').radius);
  d.equidistant('O_2', 'A', 'B', 'P', 'D');
  d.tangent('c_2', 'Q', 'D');
  d.collinear('Q', 'C', 'D');
  expect(d.sameSide('P', 'Q', 'A', 'D')).toBe(false);
  d.equalAngles('C', 'A', 'D', 'D', 'A', 'P');
});

check('igo-2016-i4', (d) => {
  d.degrees('B', 'A', 'C', 90);
  d.onCircle('ω', 'A', 'B', 'C', 'M', 'Q');
  d.tangent('ω', 'A', 'P');
  d.collinear('B', 'C', 'P');
  d.equal('M', 'A', 'M', 'B');
  expect(d.sameSide('A', 'B', 'C', 'M')).toBe(false);
  d.collinear('P', 'M', 'Q');
  d.tangent('ω', 'Q', 'K');
  d.collinear('A', 'C', 'K');
  d.degrees('P', 'K', 'C', 90);
});

check('igo-2016-i5', (d) => {
  d.onCircle('ω', 'A', 'B', 'D', 'E', 'X');
  d.onCircle("ω'", 'A', 'B', 'C', 'F', 'Y');
  d.tangent('ω', 'A', 'C');
  d.tangent("ω'", 'A', 'D');
  d.collinear('A', 'E', 'F');
  d.equalAngles('C', 'A', 'E', 'E', 'A', 'D');
  d.equalAngles('C', 'A', 'F', 'F', 'A', 'D');
  d.collinear('A', 'X', 'Y');
  d.perpendicular('A', 'X', 'A', 'E');
  d.onCircle('u', 'B', 'E', 'F');
  d.midpoint('M', 'X', 'Y');
  d.onLine('b', 'M');
  d.touches('u', 'b');
  const v = d.line('b').d,
    xy = d.vector('X', 'Y');
  expect(v.x * xy.x + v.y * xy.y).toBeCloseTo(0, 8);
});

check('igo-2016-a1', (d) => {
  d.onCircle('ω', 'A', 'B', 'D', 'E', 'Q');
  d.onCircle("ω'", 'A', 'B', 'C', 'F', 'P');
  d.tangent('ω', 'A', 'C');
  d.tangent("ω'", 'A', 'D');
  d.ordered('C', 'E', 'F', 'D');
  d.perpendicular('E', 'P', 'A', 'C');
  d.perpendicular('F', 'Q', 'A', 'D');
  expect(d.sameSide('C', 'D', 'A', 'P')).toBe(true);
  expect(d.sameSide('C', 'D', 'A', 'Q')).toBe(true);
  d.collinear('A', 'P', 'Q');
});

check('igo-2016-a2', (d) => {
  d.acute('A', 'B', 'C');
  d.ordered('B', 'D', 'C');
  d.perpendicular('A', 'D', 'B', 'C');
  d.midpoint('M', 'A', 'C');
  d.degrees('A', 'X', 'B', 90);
  d.degrees('D', 'X', 'M', 90);
  expect(d.sameSide('B', 'M', 'X', 'C')).toBe(false);
  expect(d.angle('X', 'M', 'B')).toBeCloseTo(2 * d.angle('M', 'B', 'C'), 8);
});

check('igo-2016-a3', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.ordered('P', 'A', 'D');
  d.ordered('P', 'B', 'C');
  d.incenter('I_1', 'P', 'A', 'B');
  d.incenter('I_2', 'P', 'D', 'C');
  d.equidistant('O', 'P', 'A', 'B');
  d.orthocenter('H', 'P', 'D', 'C');
  d.onCircle('u', 'A', 'I_1', 'B');
  d.onCircle('v', 'D', 'H', 'C');
  d.onCircle('w', 'A', 'O', 'B');
  d.onCircle('z', 'D', 'I_2', 'C');
  d.contacts('u', 'v');
  d.contacts('w', 'z');
});

check('igo-2016-a4', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.collinear('A', 'B', 'E');
  d.collinear('C', 'D', 'E');
  d.collinear('A', 'D', 'F');
  d.collinear('B', 'C', 'F');
  d.ordered('A', 'P', 'C');
  d.ordered('B', 'P', 'D');
  d.onCircle('ω_1', 'D', 'P', 'X', 'Q');
  d.onCircle('ω_2', 'C', 'P', 'Y', 'Q');
  d.tangent('ω_1', 'A', 'C');
  d.tangent('ω_2', 'B', 'D');
  d.ordered('A', 'X', 'D');
  d.ordered('B', 'Y', 'C');
  d.equidistant('O', 'X', 'Q', 'Y');
  d.perpendicular('O', 'P', 'E', 'F');
});

check('igo-2016-a5', (d) => {
  // All eight choices of one vertex from each pair give triangles.
  for (const x of ['X_1', 'X_2']) {
    for (const y of ['Y_1', 'Y_2']) {
      for (const z of ['Z_1', 'Z_2']) {
        expect(Math.abs(d.side(x, y, z))).toBeGreaterThan(0);
      }
    }
  }
});
