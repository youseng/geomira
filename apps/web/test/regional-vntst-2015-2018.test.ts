import { expect } from 'vitest';
import { check } from './regional-geometry';

check('vntst-2015-p2', (d) => {
  d.onCircle('w', 'A', 'B', 'C', 'K', 'M');
  d.equidistant('O', 'A', 'B', 'C', 'K', 'M');
  d.acute('A', 'B', 'C');
  d.smaller('A', 'B', 'A', 'C');
  expect(d.length('O', 'B') * 2).toBeGreaterThan(d.length('B', 'C'));
  expect(d.sameSide('B', 'C', 'A', 'O')).toBe(true);
  d.midpoint('I', 'B', 'C');
  d.orthocenter('H', 'A', 'B', 'C');
  d.ordered('I', 'H', 'K');
  d.collinear('A', 'H', 'D');
  d.ordered('B', 'D', 'C');
  d.collinear('K', 'D', 'M');
  d.perpendicular('M', 'N', 'B', 'C');
  d.collinear('A', 'I', 'N');
  d.onCircle('v', 'A', 'N', 'P', 'Q');
  d.tangent('v', 'A', 'K');
  d.collinear('A', 'B', 'P');
  d.collinear('A', 'C', 'Q');
  d.midpoint('J', 'P', 'Q');
  d.onLine('aj', 'A');
  d.onLine('aj', 'J');
});

check('vntst-2015-p5', (d) => {
  d.acute('A', 'B', 'C');
  d.convex(['A', 'B', 'C'], 'P');
  d.equalAngles('A', 'P', 'B', 'A', 'P', 'C');
  expect(d.angle('A', 'P', 'B')).toBeGreaterThan(180 - d.angle('B', 'A', 'C'));
  d.onCircle('u', 'A', 'P', 'B', 'E');
  d.onCircle('v', 'A', 'P', 'C', 'F');
  d.collinear('A', 'C', 'E');
  d.collinear('A', 'B', 'F');
  d.convex(['A', 'E', 'F'], 'Q');
  d.equalAngles('A', 'Q', 'E', 'A', 'P', 'B');
  d.equalAngles('A', 'Q', 'F', 'A', 'P', 'B');
  d.reflection('D', 'Q', 'E', 'F');
  d.equalAngles('E', 'D', 'T', 'T', 'D', 'F');
  d.collinear('A', 'P', 'T');
  d.collinear('P', 'A', 'M');
  d.collinear('P', 'A', 'N');
  d.collinear('D', 'E', 'M');
  d.collinear('D', 'F', 'N');
  d.incenter('I', 'P', 'E', 'M');
  d.incenter('J', 'P', 'F', 'N');
  d.equidistant('K', 'D', 'I', 'J', 'H');
  d.onCircle('w', 'D', 'I', 'J', 'H');
  d.collinear('D', 'T', 'H');
  d.incenter('U', 'D', 'M', 'N');
  d.collinear('H', 'K', 'U');
  d.equalAngles('D', 'E', 'T', 'A', 'B', 'C');
  d.equalAngles('D', 'F', 'T', 'A', 'C', 'B');
});

check('vntst-2016-p3', (d) => {
  d.onCircle('w', 'A', 'B', 'C', 'G', 'M', 'N', 'L', 'K');
  d.equidistant('O', 'A', 'B', 'C', 'G', 'M', 'N', 'L', 'K');
  d.incenter('I', 'A', 'B', 'C');
  d.ordered('A', 'I', 'D');
  d.ordered('B', 'I', 'E');
  d.ordered('C', 'I', 'F');
  d.ordered('B', 'D', 'C');
  d.ordered('C', 'E', 'A');
  d.ordered('A', 'F', 'B');
  d.onCircle('v', 'A', 'D', 'G');
  d.tangent('v', 'O', 'A');
  d.collinear('G', 'E', 'M');
  d.collinear('G', 'F', 'N');
  d.collinear('B', 'M', 'H');
  d.collinear('C', 'N', 'H');
  d.collinear('B', 'E', 'K');
  d.collinear('C', 'F', 'L');
  d.collinear('A', 'H', 'P');
  d.collinear('K', 'L', 'P');
  d.collinear('E', 'F', 'Q');
  d.equal('Q', 'P', 'Q', 'I');
  d.onCircle('u', 'I', 'B', 'C', 'J');
  d.perpendicular('I', 'J', 'I', 'Q');
  d.midpoint('S', 'I', 'J');
});

check('vntst-2016-p4', (d) => {
  d.acute('A', 'B', 'C');
  const c = d.angle('A', 'C', 'B'),
    b = d.angle('A', 'B', 'C'),
    a = d.angle('B', 'A', 'C');
  expect(c).toBeLessThan(b);
  expect(b).toBeLessThan(c + a / 2);
  d.ordered('B', 'D', 'C');
  expect(d.angle('A', 'D', 'C')).toBeCloseTo(c + a / 2, 8);
  d.onCircle('w', 'A', 'B', 'C');
  d.tangent('w', 'A', 'E');
  d.collinear('B', 'C', 'E');
  d.equalAngles('A', 'E', 'G', 'G', 'E', 'B');
  d.collinear('A', 'D', 'G');
  d.collinear('E', 'G', 'F');
  d.onCircle('v', 'A', 'D', 'E', 'F');
  d.collinear('D', 'F', 'H');
  d.collinear('A', 'E', 'H');
  for (const [circle, u, v] of [
    ['c_1', 'A', 'E'],
    ['c_2', 'D', 'F'],
    ['c_3', 'G', 'H'],
  ] as const) {
    d.onCircle(circle, u, v);
    expect(d.length(u, v)).toBeCloseTo(2 * d.circle(circle).radius, 8);
  }
  d.collinear('K', 'A', 'L');
  expect(d.angle('K', 'A', 'M') + d.angle('K', 'A', 'N')).toBeCloseTo(180, 7);
  expect(d.angle('K', 'A', 'M')).toBeCloseTo(90 + a / 2, 7);
  d.collinear('A', 'C', 'M');
  d.collinear('A', 'B', 'N');
  d.equidistant('K', 'B', 'D', 'M');
  d.equidistant('L', 'C', 'D', 'N');
  d.midpoint('I', 'B', 'C');
  d.onCircle('s', 'M', 'N', 'I', 'P');
  d.collinear('B', 'C', 'P');
  d.onCircle('c_1', 'X');
  d.onCircle('c_2', 'X');
  d.onCircle('c_3', 'X');
  d.collinear('B', 'M', 'Y');
  d.collinear('C', 'N', 'Y');
  d.collinear('A', 'P', 'Y');
});

check('vntst-2017-p3', (d) => {
  d.incenter('I', 'A', 'B', 'C');
  d.ordered('A', 'F', 'B');
  d.ordered('B', 'D', 'C');
  d.ordered('A', 'E', 'C');
  d.onCircle('w', 'F', 'D', 'E');
  d.equidistant('I', 'F', 'D', 'E');
  d.perpendicular('I', 'F', 'A', 'B');
  d.perpendicular('I', 'D', 'B', 'C');
  d.perpendicular('I', 'E', 'A', 'C');
  for (const [p, u, v, z] of [
    ['I_b', 'B', 'C', 'A'],
    ['I_c', 'C', 'A', 'B'],
  ] as const) {
    const r = d.segmentDistance(p, u, v);
    expect(d.segmentDistance(p, v, z)).toBeCloseTo(r, 8);
    expect(d.segmentDistance(p, z, u)).toBeCloseTo(r, 8);
    expect(d.sameSide(v, z, u, p)).toBe(false);
    d.collinear(p, u, 'I');
  }
  d.midpoint('P', 'I_b', 'E');
  d.midpoint('Q', 'I_c', 'F');
  d.onCircle('u', 'P', 'A', 'C', 'R', 'X');
  d.onCircle('v', 'Q', 'A', 'B', 'S', 'Y');
  d.collinear('A', 'B', 'R');
  d.collinear('A', 'C', 'S');
  d.collinear('D', 'E', 'K');
  d.collinear('D', 'F', 'J');
  d.collinear('I_b', 'I_c', 'K');
  d.collinear('I_b', 'I_c', 'J');
  d.collinear('E', 'J', 'M');
  d.collinear('F', 'K', 'M');
  d.collinear('P', 'E', 'X');
  d.collinear('Q', 'F', 'Y');
  d.collinear('P', 'R', 'T');
  d.collinear('Q', 'S', 'T');
  d.collinear('A', 'I', 'T');
  d.collinear('B', 'Y', 'U');
  d.collinear('C', 'X', 'U');
  d.collinear('A', 'M', 'U');
});

check('vntst-2017-p4', (d) => {
  d.onCircle('w', 'A', 'B', 'C', 'R', 'Q');
  d.equidistant('O', 'A', 'B', 'C', 'R', 'Q');
  d.smaller('B', 'C', 'A', 'B');
  d.midpoint('M', 'A', 'C');
  d.onCircle('u', 'B', 'M', 'R');
  d.onCircle('v', 'B', 'P', 'K', 'S');
  d.onCircle('s', 'A', 'N');
  for (const [name, a, b] of [
    ['u', 'B', 'M'],
    ['v', 'B', 'P'],
    ['s', 'A', 'N'],
  ] as const)
    expect(d.length(a, b)).toBeCloseTo(2 * d.circle(name).radius, 8);
  d.collinear('R', 'M', 'Q');
  d.collinear('R', 'M', 'P');
  d.collinear('B', 'C', 'P');
  d.collinear('A', 'B', 'K');
  d.collinear('B', 'O', 'S');
  d.midpoint('T', 'K', 'P');
  d.midpoint('N', 'B', 'C');
  d.collinear('S', 'R', 'E');
  const power = (a: string, b: string) => {
    const u = d.vector('E', a),
      v = d.vector('E', b);
    return u.x * v.x + u.y * v.y;
  };
  expect(power('A', 'N')).toBeCloseTo(power('B', 'M'), 8);
  d.onLine('me', 'M');
  d.onLine('me', 'E');
});

check('vntst-2018-p1', (d) => {
  d.acute('A', 'B', 'C');
  expect(new Set([d.length('A', 'B'), d.length('B', 'C'), d.length('C', 'A')]).size).toBe(3);
  d.midpoint('D', 'B', 'C');
  d.midpoint('E', 'C', 'A');
  d.midpoint('F', 'A', 'B');
  d.onCircle('w', 'A', 'B', 'C');
  d.equidistant('O', 'A', 'B', 'C');
  d.onCircle('n', 'D', 'E', 'F', "D'", "E'", "F'");
  d.equidistant("O'", 'D', 'E', 'F', "D'", "E'", "F'");
  d.convex(['D', 'E', 'F'], 'P');
  d.ordered('D', 'P', "D'");
  d.ordered('E', 'P', "E'");
  d.ordered('F', 'P', "F'");
  d.midpoint("D'", 'A', "A'");
  d.midpoint("E'", 'B', "B'");
  d.midpoint("F'", 'C', "C'");
  d.equal('P', 'O', 'P', "O'");
  d.onCircle('u', "A'", "B'", "C'", 'O');
  d.reflection('X', "A'", 'O', 'D');
  d.reflection('Y', "B'", 'O', 'E');
  d.reflection('Z', "C'", 'O', 'F');
  d.orthocenter('H', 'A', 'B', 'C');
  d.collinear('X', 'H', 'M');
  d.collinear('Y', 'H', 'N');
  d.collinear('Z', 'H', 'K');
  d.collinear('B', 'C', 'M');
  d.collinear('C', 'A', 'N');
  d.collinear('A', 'B', 'K');
  d.collinear('M', 'N', 'K');
});

check('vntst-2018-p6', (d) => {
  d.acute('A', 'B', 'C');
  d.onCircle('w', 'A', 'B', 'C', 'S');
  d.equidistant('O', 'A', 'B', 'C', 'S');
  d.onCircle('j', 'D', 'E', 'F');
  d.equidistant('J', 'D', 'E', 'F');
  expect(d.sameSide('B', 'C', 'A', 'J')).toBe(false);
  d.collinear('A', 'B', 'F');
  d.ordered('B', 'D', 'C');
  d.collinear('A', 'C', 'E');
  d.perpendicular('J', 'F', 'A', 'B');
  d.perpendicular('J', 'D', 'B', 'C');
  d.perpendicular('J', 'E', 'A', 'C');
  d.midpoint('L', 'B', 'C');
  d.onCircle('u', 'L', 'J', 'D', 'K', 'H');
  expect(2 * d.circle('u').radius).toBeCloseTo(d.length('L', 'J'), 8);
  d.collinear('D', 'E', 'K');
  d.collinear('D', 'F', 'H');
  d.onCircle('v', 'B', 'D', 'K', 'W');
  d.onCircle('z', 'C', 'D', 'H', 'W');
  d.onCircle('j', 'W');
  d.collinear('S', 'I', 'R');
  d.collinear('A', 'T', 'R');
  d.onCircle('w', 'R');
  d.collinear('E', 'F', 'G');
  d.collinear('B', 'C', 'G');
  d.collinear('G', 'J', 'M');
  d.collinear('G', 'J', 'N');
  d.collinear('A', 'B', 'M');
  d.collinear('A', 'C', 'N');
  d.collinear('J', 'B', 'P');
  d.collinear('J', 'C', 'Q');
  d.perpendicular('A', 'P', 'A', 'B');
  d.perpendicular('A', 'Q', 'A', 'C');
  d.collinear('P', 'M', 'T');
  d.collinear('Q', 'N', 'T');
  d.equal('S', 'B', 'S', 'C');
  expect(d.sameSide('B', 'C', 'A', 'S')).toBe(true);
  d.incenter('I', 'A', 'B', 'C');
  d.tangentSides(d.circle('i'), ['A', 'B', 'C']);
});
