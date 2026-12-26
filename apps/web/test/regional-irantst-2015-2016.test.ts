import { expect } from 'vitest';
import { check } from './regional-geometry';

check('irantst-2015-p2', (d) => {
  d.onCircle('w', 'A', 'B', 'C', 'M', 'T');
  d.equal('M', 'B', 'M', 'C');
  expect(d.sameSide('B', 'C', 'A', 'M')).toBe(false);
  d.collinear('M', 'I_b', 'T');
  expect(d.sameSide('C', 'A', 'B', 'I_b')).toBe(false);
  const radius = d.segmentDistance('I_b', 'B', 'C');
  expect(d.segmentDistance('I_b', 'C', 'A')).toBeCloseTo(radius, 8);
  expect(d.segmentDistance('I_b', 'A', 'B')).toBeCloseTo(radius, 8);
  expect(d.length('T', 'B') * d.length('T', 'C')).toBeCloseTo(d.length('T', 'I_b') ** 2, 8);
});

check('irantst-2015-p6', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.cyclicOrder('w', 'A', 'B', 'C', 'D');
  d.equidistant('O', 'A', 'B', 'C', 'D', 'M');
  d.tangentSides(d.circle('i'), ['A', 'B', 'C', 'D']);
  d.collinear('A', 'D', 'E');
  d.collinear('B', 'C', 'E');
  d.collinear('A', 'B', 'F');
  d.collinear('C', 'D', 'F');
  d.ordered('A', 'S', 'C');
  d.ordered('B', 'S', 'D');
  d.ordered('A', "E'", 'B');
  d.ordered('A', "F'", 'D');
  d.equalAngles('B', 'E', "E'", 'A', 'E', "E'");
  d.equalAngles('A', 'F', "F'", 'D', 'F', "F'");
  d.collinear('O', "E'", 'X');
  d.collinear('O', "F'", 'Y');
  expect(d.length('X', 'A') / d.length('X', 'B')).toBeCloseTo(
    d.length('E', 'A') / d.length('E', 'B'),
    8,
  );
  expect(d.length('Y', 'A') / d.length('Y', 'D')).toBeCloseTo(
    d.length('F', 'A') / d.length('F', 'D'),
    8,
  );
  d.onCircle('w', 'M');
  d.equal('M', 'B', 'M', 'D');
  expect(d.sameSide('B', 'D', 'A', 'M')).toBe(true);
  d.onCircle('u', 'O', 'S');
  d.onCircle('v', 'O', 'A', 'M');
  d.onCircle('z', 'O', 'X', 'Y');
  expect(2 * d.circle('u').radius).toBeCloseTo(d.length('O', 'S'), 8);
  const p = d.circle('u').center,
    q = d.circle('v').center,
    r = d.circle('z').center;
  expect((q.x - p.x) * (r.y - p.y)).toBeCloseTo((r.x - p.x) * (q.y - p.y), 8);
});

check('irantst-2015-p8', (d) => {
  d.ordered('B', 'D', 'C');
  d.equalAngles('B', 'A', 'D', 'D', 'A', 'C');
  d.ordered('B', 'E', 'C');
  d.incenter('I', 'A', 'B', 'C');
  d.onCircle('i', 'E');
  d.perpendicular('I', 'E', 'B', 'C');
  d.tangentSides(d.circle('i'), ['A', 'B', 'C']);
  d.onCircle('w', 'A', 'B', 'C', 'A_1');
  d.parallel('A', 'A_1', 'B', 'C');
  d.collinear('E', 'A_1', 'T');
  d.onCircle('u', 'A', 'E', 'D', 'T');
  d.equal('I', 'T', 'I', 'A');
});

check('irantst-2015-p10', (d) => {
  d.acute('A', 'B', 'C');
  d.ordered('B', 'D', 'C');
  d.ordered('C', 'E', 'A');
  d.ordered('A', 'F', 'B');
  d.perpendicular('A', 'D', 'B', 'C');
  d.perpendicular('B', 'E', 'A', 'C');
  d.perpendicular('C', 'F', 'A', 'B');
  d.ordered('A', 'Z', 'D');
  d.ordered('B', 'E', 'X');
  d.ordered('C', 'F', 'Y');
  d.degrees('A', 'Y', 'B', 90);
  d.degrees('B', 'Z', 'C', 90);
  d.degrees('C', 'X', 'A', 90);
  d.onCircle('n', 'D', 'E', 'F', 'U', 'V', 'W');
  d.tangent('n', 'A', 'U');
  d.tangent('n', 'B', 'V');
  d.tangent('n', 'C', 'W');
  d.collinear('X', 'Y', 'Z');
  expect(d.length('A', 'U')).toBeCloseTo(d.length('B', 'V') + d.length('C', 'W'), 8);
});

check('irantst-2015-p13', (d) => {
  d.onCircle('w', 'S', 'T', 'R');
  d.tangent('w', 'A', 'S');
  d.tangent('w', 'A', 'T');
  expect(d.length('O', 'A')).toBeGreaterThan(d.circle('w').radius);
  d.midpoint('X', 'A', 'T');
  d.midpoint('Y', 'A', 'S');
  d.tangent('w', 'X', 'R');
  d.midpoint('P', 'X', 'T');
  d.midpoint('Q', 'X', 'R');
  d.collinear('X', 'Y', 'K');
  d.collinear('P', 'Q', 'K');
  d.collinear('S', 'X', 'L');
  d.collinear('T', 'K', 'L');
  d.onCircle('v', 'K', 'R', 'L', 'Q');
});

check('irantst-2015-p18', (d) => {
  d.collinear('B', 'H', 'C');
  d.perpendicular('A', 'H', 'B', 'C');
  d.midpoint('M', 'B', 'C');
  d.midpoint('M', 'H', "H'");
  d.onCircle('w', 'A', 'B', 'C');
  d.tangent('w', 'B', 'X');
  d.tangent('w', 'C', 'X');
  d.perpendicular('X', "H'", 'Y', 'Z');
  d.collinear('Y', 'Z', "H'");
  d.collinear('A', 'B', 'Y');
  d.collinear('A', 'C', 'Z');
  d.equalAngles('Y', 'X', 'B', 'Z', 'X', 'C');
});

check('irantst-2016-p3', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.ordered('A', 'P', 'B');
  d.ordered('B', 'Q', 'C');
  d.ordered('C', 'R', 'D');
  d.ordered('D', 'S', 'A');
  d.ordered('P', 'O', 'R');
  d.ordered('Q', 'O', 'S');
  for (const [name, boundary] of [
    ['u', 'APOS'],
    ['v', 'BQOP'],
    ['w', 'CROQ'],
    ['z', 'DSOR'],
  ] as const) {
    const vertices = Array.from(boundary);
    d.convex(vertices);
    d.tangentSides(d.circle(name), vertices);
  }
  d.collinear('A', 'C', 'T');
  d.collinear('P', 'Q', 'T');
  d.collinear('R', 'S', 'T');
});

check('irantst-2016-p5', (d) => {
  d.degrees('A', 'C', 'B', 90);
  d.ordered('A', 'H', 'B');
  d.perpendicular('C', 'H', 'A', 'B');
  d.convex(['C', 'B', 'H'], 'D');
  d.midpoint('M', 'A', 'D');
  d.collinear('C', 'H', 'M');
  d.collinear('B', 'D', 'P');
  d.collinear('C', 'H', 'P');
  d.onCircle('w', 'B', 'D', 'W', 'Q', 'X');
  expect(2 * d.circle('w').radius).toBeCloseTo(d.length('B', 'D'), 8);
  d.ordered('C', 'W', 'B');
  expect(d.sameSide('B', 'D', 'W', 'Q')).toBe(true);
  d.tangent('w', 'P', 'Q');
  d.collinear('C', 'Q', 'X');
  d.collinear('A', 'D', 'X');
  expect(d.sameSide('B', 'D', 'W', 'X')).toBe(true);
});

check('irantst-2016-p7', (d) => {
  d.acute('A', 'B', 'C');
  d.midpoint('M', 'A', 'C');
  d.onCircle('u', 'B', 'M', 'P', 'Q');
  d.ordered('A', 'P', 'B');
  d.ordered('B', 'Q', 'C');
  d.convex(['B', 'P', 'T', 'Q']);
  d.parallel('B', 'P', 'T', 'Q');
  d.parallel('B', 'Q', 'P', 'T');
  d.onCircle('w', 'A', 'B', 'C', 'T');
});

check('irantst-2016-p10', (d) => {
  expect(d.length('C', 'A')).not.toBeCloseTo(d.length('C', 'B'), 7);
  d.midpoint('D', 'A', 'B');
  d.midpoint('F', 'A', 'C');
  d.midpoint('G', 'B', 'C');
  d.onCircle('w', 'C', 'D', 'H', 'I', 'P');
  d.tangent('w', 'A', 'B');
  d.ordered('A', 'H', 'F');
  d.ordered('B', 'I', 'G');
  d.midpoint('F', 'H', "H'");
  d.midpoint('G', 'I', "I'");
  d.collinear("H'", "I'", 'Q');
  d.collinear("H'", "I'", 'M');
  d.collinear('C', 'D', 'Q');
  d.collinear('F', 'G', 'M');
  d.collinear('C', 'M', 'P');
  d.equal('C', 'Q', 'Q', 'P');
});

check('irantst-2016-p11', (d) => {
  for (const suffix of ['', "'"]) {
    const vertices = [1, 2, 3, 4, 5].map((n) => `P_${String(n)}${suffix}`);
    d.convex(vertices, 'A' + suffix);
    d.equidistant('O' + suffix, 'P_1' + suffix, ...vertices);
    for (const [index, v] of vertices.entries()) {
      const next = `P_${String(((index + 1) % 5) + 1)}${suffix}`;
      d.degrees(v, 'O' + suffix, next, 72);
      expect(d.length('A' + suffix, v)).toBeGreaterThan(0);
    }
  }
  d.smaller("P_1'", "P_2'", 'P_1', 'P_2');
});

check('irantst-2016-p14', (d) => {
  d.ordered('A', 'X', 'B');
  d.ordered('A', 'Y', 'C');
  d.equidistant('O', 'A', 'B', 'C');
  d.onCircle('u', 'A', 'X', 'Y');
  d.onCircle('v', 'B', 'O', 'C');
  d.reflection('E', 'B', 'X', 'Y');
  d.reflection('F', 'C', 'X', 'Y');
  d.onLine('l', 'E');
  d.onLine('l', 'F');
  d.tangent('u', 'E', 'F');
  d.contacts('u', 'v');
});

check('irantst-2016-p17', (d) => {
  d.collinear('B', 'D', 'C');
  d.collinear('A', 'F', 'C');
  d.collinear('A', 'E', 'B');
  d.perpendicular('A', 'D', 'B', 'C');
  d.perpendicular('B', 'F', 'A', 'C');
  d.perpendicular('C', 'E', 'A', 'B');
  d.ordered('P', 'E', 'F', 'Q');
  d.equal('E', 'P', 'D', 'F');
  d.equal('Q', 'F', 'D', 'E');
  d.collinear('A', 'B', 'X');
  d.collinear('A', 'C', 'Y');
  d.equal('X', 'D', 'X', 'Q');
  d.equal('Y', 'D', 'Y', 'P');
  d.midpoint('M', 'B', 'C');
  d.collinear('X', 'M', 'Y');
});
