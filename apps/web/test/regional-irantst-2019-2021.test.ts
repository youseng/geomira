import { expect } from 'vitest';
import { check } from './regional-geometry';

check('irantst-2019-p3', (d) => {
  d.convex(['A', 'B', 'C', 'D'], 'P');
  d.parallel('A', 'B', 'C', 'D');
  d.parallel('A', 'D', 'B', 'C');
  d.convex(['X', 'Y', 'Z', 'T']);
  d.ordered('X', 'A', 'Y');
  d.ordered('Y', 'B', 'Z');
  d.ordered('Z', 'C', 'T');
  d.ordered('T', 'D', 'X');
  d.perpendicular('P', 'A', 'X', 'Y');
  d.perpendicular('P', 'B', 'Y', 'Z');
  d.perpendicular('P', 'C', 'Z', 'T');
  d.perpendicular('P', 'D', 'T', 'X');
  const doubleArea = Math.abs(d.side('X', 'Y', 'Z') + d.side('X', 'Z', 'T'));
  expect(doubleArea).toBeGreaterThanOrEqual(4 * Math.abs(d.side('A', 'B', 'C')));
});

check('irantst-2019-p4', (d) => {
  d.orthocenter('H', 'A', 'B', 'C');
  d.midpoint('M', 'B', 'C');
  d.midpoint('N', 'A', 'H');
  d.collinear('M', 'H', 'D');
  d.parallel('A', 'D', 'B', 'C');
  d.collinear('A', 'H', 'K');
  d.onCircle('u', 'D', 'N', 'M', 'K');
  d.collinear('A', 'C', 'E');
  d.collinear('A', 'B', 'F');
  d.equalAngles('E', 'H', 'M', 'B', 'C', 'A');
  d.equalAngles('F', 'H', 'M', 'C', 'B', 'A');
  d.onCircle('v', 'D', 'E', 'F', 'K');
});

check('irantst-2019-p8', (d) => {
  d.degrees('B', 'A', 'C', 60);
  d.equal('A', 'B', 'B', 'K');
  d.equal('A', 'B', 'A', 'K');
  d.equal('A', 'C', 'C', 'L');
  d.equal('A', 'C', 'A', 'L');
  expect(d.sameSide('A', 'B', 'K', 'C')).toBe(false);
  expect(d.sameSide('A', 'C', 'L', 'B')).toBe(false);
  d.collinear('B', 'L', 'T');
  d.collinear('C', 'K', 'T');
  d.collinear('A', 'B', 'S');
  d.collinear('C', 'K', 'S');
  d.collinear('A', 'C', 'R');
  d.collinear('B', 'L', 'R');
  d.onCircle('u', 'K', 'S', 'B');
  d.onCircle('v', 'B', 'T', 'C');
  d.onCircle('w', 'L', 'R', 'C');
  d.midpoint('M', 'B', 'C');
  const p = d.point('P');
  const power = (name: string) => {
    const { center, radius } = d.circle(name);
    return (p.x - center.x) ** 2 + (p.y - center.y) ** 2 - radius ** 2;
  };
  expect(power('u')).toBeCloseTo(power('v'), 7);
  expect(power('w')).toBeCloseTo(power('v'), 7);
  d.collinear('A', 'M', 'P');
});

check('irantst-2019-p15', (d) => {
  d.midpoint('M', 'B', 'C');
  d.midpoint('N', 'A', 'C');
  d.midpoint('P', 'A', 'B');
  d.ordered('N', 'K', 'P');
  d.equalAngles('B', 'K', 'A', 'A', 'K', 'C');
  d.collinear('B', 'K', 'E');
  d.collinear('M', 'N', 'E');
  d.collinear('C', 'K', 'F');
  d.collinear('M', 'P', 'F');
  d.collinear('B', 'H', 'C');
  d.perpendicular('A', 'H', 'B', 'C');
  d.onCircle('u', 'A', 'K', 'H', 'L');
  d.onCircle('v', 'E', 'F', 'H', 'L');
  d.collinear('E', 'F', 'T');
  d.collinear('M', 'K', 'T');
  d.collinear('H', 'L', 'T');
});

check('irantst-2019-p16', (d) => {
  d.acute('A', 'B', 'C');
  d.orthocenter('H', 'A', 'B', 'C');
  d.onCircle('w', 'A', 'B', 'C', 'X', 'Y');
  expect(d.length('X', 'Y')).toBeGreaterThan(1e-6);
  d.midpoint('D', 'B', 'C');
  d.midpoint('E', 'A', 'C');
  d.midpoint('F', 'A', 'B');
  d.onCircle('u', 'D', 'E', 'F');
  d.onCircle('v', 'X', 'Y');
  d.reflection('R', 'N', 'A', 'H');
  d.equidistant('N', 'D', 'E', 'F');
  d.equidistant('R', 'X', 'Y');
  expect(d.circle('u').radius).toBeCloseTo(d.circle('v').radius, 8);
  expect(d.sameSide('A', 'H', 'X', 'Y')).toBe(true);
  expect(d.angle('X', 'H', 'A') + d.angle('A', 'H', 'Y')).toBeCloseTo(180, 7);
});

check('irantst-2020-p2', (d) => {
  d.equidistant('O', 'A', 'B', 'C');
  d.ordered('A', 'D', 'C');
  d.ordered('A', 'E', 'B');
  expect(d.sameSide('A', 'B', 'P', 'C')).toBe(false);
  expect(d.sameSide('A', 'B', 'R', 'C')).toBe(false);
  expect(d.sameSide('A', 'C', 'Q', 'B')).toBe(false);
  expect(d.sameSide('A', 'C', 'S', 'B')).toBe(false);
  d.onCircle('u', 'D', 'A', 'P', 'R');
  d.onCircle('v', 'E', 'A', 'Q', 'S');
  d.equalAngles('C', 'B', 'E', 'D', 'A', 'Q');
  d.equalAngles('B', 'C', 'E', 'A', 'D', 'Q');
  d.equalAngles('B', 'C', 'D', 'E', 'A', 'P');
  d.equalAngles('C', 'B', 'D', 'A', 'E', 'P');
  d.equalAngles('A', 'R', 'E', 'B', 'A', 'C');
  d.equalAngles('A', 'S', 'D', 'B', 'A', 'C');
  d.parallel('R', 'S', 'P', 'Q');
  d.collinear('R', 'E', 'T');
  d.collinear('D', 'S', 'T');
  d.collinear('A', 'O', 'T');
});

check('irantst-2020-p9', (d) => {
  d.onCircle('w', 'A', 'B', 'C', 'T', 'S', 'X');
  d.ordered('A', 'E', 'C');
  d.ordered('A', 'F', 'B');
  d.equalAngles('A', 'B', 'E', 'E', 'B', 'C');
  d.equalAngles('A', 'C', 'F', 'F', 'C', 'B');
  d.incenter('I', 'A', 'B', 'C');
  d.collinear('A', 'I', 'K');
  d.collinear('E', 'F', 'K');
  expect(d.sameSide('B', 'C', 'A', 'T')).toBe(true);
  d.equal('T', 'B', 'T', 'C');
  d.midpoint('M', 'B', 'C');
  d.collinear('A', 'M', 'X');
  d.onCircle('u', 'A', 'E', 'F', 'S');
  d.reflection("S'", 'S', 'A', 'I');
  d.onCircle('v', 'A', "S'", 'K', 'J');
  d.collinear('A', 'X', 'J');
  d.onCircle('z', 'T', 'J', 'I', 'X');
});

check('irantst-2020-p10', (d) => {
  d.equal('A', 'B', 'A', 'C');
  d.incenter('I', 'A', 'B', 'C');
  d.onCircle('u', 'C', 'I', 'Q', 'D');
  d.tangent('u', 'A', 'I');
  d.collinear('A', 'C', 'Q');
  d.onCircle('w', 'A', 'B', 'C', 'D');
  d.midpoint('M', 'A', 'B');
  d.midpoint('N', 'C', 'Q');
  d.collinear('A', 'D', 'T');
  d.collinear('M', 'N', 'T');
  d.collinear('B', 'C', 'T');
});

check('irantst-2021-p1', (d) => {
  d.acute('A', 'B', 'C');
  expect(d.length('A', 'B')).not.toBeCloseTo(d.length('A', 'C'), 7);
  expect(d.length('B', 'C')).not.toBeCloseTo(d.length('A', 'B'), 7);
  expect(d.length('B', 'C')).not.toBeCloseTo(d.length('A', 'C'), 7);
  d.onCircle('w', 'A', 'B', 'C');
  d.collinear('B', 'C', 'X');
  expect(d.angle('B', 'A', 'X') + d.angle('C', 'A', 'X')).toBeCloseTo(180, 7);
  d.tangent('w', 'B', 'Y');
  d.tangent('w', 'C', 'Z');
  d.ordered('X', 'Y', 'Z');
  d.onCircle('u', 'A', 'Y', 'B', 'N');
  d.onCircle('v', 'A', 'Z', 'C', 'N');
  d.collinear('B', 'Y', 'D');
  d.collinear('C', 'Z', 'D');
  d.ordered('D', 'N', 'H');
  d.equalAngles('Y', 'N', 'H', 'H', 'N', 'Z');
  d.degrees('Y', 'N', 'Z', 2 * d.angle('Y', 'N', 'H'));
});

check('irantst-2021-p6', (d) => {
  d.equidistant('O', 'A', 'B', 'C');
  d.orthocenter('H', 'A', 'B', 'C');
  d.collinear('O', 'H', 'D');
  d.convex(['A', 'B', 'C'], 'D');
  d.collinear('B', 'D', 'E');
  d.collinear('A', 'C', 'E');
  d.collinear('C', 'D', 'F');
  d.collinear('A', 'B', 'F');
  d.collinear('A', 'D', 'X');
  expect(d.angle('E', 'X', 'F') + d.angle('B', 'A', 'C')).toBeCloseTo(180, 7);
  expect(d.sameSide('E', 'F', 'A', 'X')).toBe(true);
  d.onCircle('u', 'C', 'X', 'F', 'P');
  d.onCircle('v', 'B', 'X', 'E', 'P');
  d.collinear('X', 'P', 'T');
  d.collinear('E', 'F', 'T');
  d.perpendicular('A', 'T', 'B', 'C');
});

check('irantst-2021-p11', (d) => {
  d.convex(['A', 'B', 'C', 'D'], 'X');
  expect(Math.abs(d.side('A', 'B', 'D') - d.side('A', 'B', 'C'))).toBeGreaterThan(1e-6);
  expect(Math.abs(d.side('B', 'C', 'A') - d.side('B', 'C', 'D'))).toBeGreaterThan(1e-6);
  expect(d.angle('A', 'X', 'D') + d.angle('B', 'X', 'C')).toBeCloseTo(180, 7);
  d.equalAngles('A', 'B', 'K', 'K', 'B', 'X');
  d.equalAngles('D', 'C', 'L', 'L', 'C', 'X');
  d.perpendicular('D', 'K', 'A', 'X');
  d.perpendicular('A', 'L', 'D', 'X');
  d.perpendicular('B', 'K', 'C', 'X');
  d.perpendicular('C', 'L', 'B', 'X');
  d.equidistant('O', 'A', 'D', 'X');
  d.collinear('K', 'L', 'O');
  d.perpendicular('K', 'L', 'A', 'D');
});
