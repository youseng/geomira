import { expect } from 'vitest';
import { check } from './regional-geometry';

check('mytst-2026-p2', (d) => {
  d.convex(['A', 'B', 'C']);
  d.incenter('I', 'A', 'B', 'C');
  expect(d.sameSide('B', 'C', 'A', 'J')).toBe(false);
  expect(d.sameSide('A', 'B', 'C', 'J')).toBe(true);
  expect(d.sameSide('A', 'C', 'B', 'J')).toBe(true);
  expect(d.segmentDistance('J', 'A', 'B')).toBeCloseTo(d.segmentDistance('J', 'B', 'C'), 8);
  expect(d.segmentDistance('J', 'A', 'C')).toBeCloseTo(d.segmentDistance('J', 'B', 'C'), 8);
  d.ordered('B', 'X', 'C');
  // Signed cotangents compare the directed angles modulo 180 degrees.
  const cot = (a: string, b: string, c: string) => {
    const u = d.vector(b, a),
      v = d.vector(b, c);
    return (u.x * v.x + u.y * v.y) / d.side(b, a, c);
  };
  expect(cot('P', 'A', 'X')).toBeCloseTo(cot('P', 'J', 'A'), 8);
  expect(cot('P', 'A', 'X')).toBeCloseTo(cot('X', 'J', 'Q'), 8);
  expect(cot('P', 'X', 'A')).toBeCloseTo(cot('P', 'J', 'X'), 8);
  expect(cot('P', 'X', 'A')).toBeCloseTo(cot('J', 'X', 'Q'), 8);
  d.onCircle('μ', 'P', 'I', 'J', 'U', 'V');
  d.onCircle('ν', 'Q', 'B', 'C', 'U', 'V');
  expect(d.length('U', 'V')).toBeGreaterThan(0.1);
  d.midpoint('M', 'A', 'B');
  d.midpoint('N', 'A', 'C');
  d.convex(['U', 'V', 'M', 'N']);
  d.cyclic('U', 'V', 'M', 'N');
  d.cyclicOrder('Γ', 'U', 'V', 'M', 'N');
});

check('mytst-2026-p7', (d) => {
  d.acute('A', 'B', 'C');
  d.smaller('B', 'C', 'A', 'C');
  d.smaller('A', 'C', 'A', 'B');
  d.equidistant('O', 'A', 'B', 'C');
  d.ordered('A', 'X', 'B');
  d.ordered('A', 'Y', 'C');
  expect(d.angle('O', 'X', 'A')).toBeCloseTo(90 + d.angle('B', 'A', 'C'), 8);
  d.equalAngles('O', 'X', 'A', 'O', 'Y', 'A');
  d.orthocenter('H', 'A', 'B', 'C');
  d.onLine('e', 'O');
  d.onLine('e', 'H');
  d.onLine('xy', 'X');
  d.onLine('xy', 'Y');
  d.perpendicular('X', 'Y', 'O', 'H');
});

check('mytst-2026-p12', (d) => {
  d.acute('A', 'B', 'C');
  d.onCircle('ω', 'A', 'B', 'C', 'W');
  d.equal('W', 'B', 'W', 'C');
  expect(d.sameSide('B', 'C', 'A', 'W')).toBe(false);
  d.onCircle('minor', 'B', 'W', 'C');
  expect(
    d.figure.scene.primitives
      .filter((p) => p.shape.kind === 'point')
      .map((p) => p.name)
      .sort(),
  ).toEqual(['A', 'B', 'C']);
});
