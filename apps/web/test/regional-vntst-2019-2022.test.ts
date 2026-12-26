import { expect } from 'vitest';
import { check } from './regional-geometry';

check('vntst-2019-p3', (d) => {
  expect(new Set([d.length('A', 'B'), d.length('B', 'C'), d.length('C', 'A')]).size).toBe(3);
  d.acute('A', 'B', 'C');
  d.onCircle('w', 'A', 'B', 'C');
  d.equidistant('O', 'A', 'B', 'C');
  d.orthocenter('H', 'A', 'B', 'C');
  d.midpoint('M', 'B', 'C');
  d.ordered('A', 'H', 'D');
  d.equal('D', 'M', 'B', 'M');
  d.reflection("D'", 'D', 'B', 'C');
  d.collinear('A', 'O', 'X');
  d.collinear('M', 'D', 'X');
  d.midpoint('J', "D'", 'X');
  d.collinear('A', 'M', 'J');
  d.midpoint('N', 'C', 'A');
  d.ordered('B', 'H', 'E');
  d.equal('E', 'N', 'C', 'N');
  d.collinear('B', 'O', 'Y');
  d.collinear('N', 'E', 'Y');
  d.midpoint('P', 'A', 'B');
  d.ordered('C', 'H', 'F');
  d.equal('F', 'P', 'A', 'P');
  d.collinear('C', 'O', 'Z');
  d.collinear('P', 'F', 'Z');
  d.tangent('w', 'B', 'S');
  d.tangent('w', 'C', 'S');
  d.midpoint('T', 'A', 'S');
  d.perpendicular('T', 'G', 'A', 'O');
  d.collinear('A', 'O', 'G');
  d.onCircle('u', 'B', 'E', 'Y');
  d.onCircle('v', 'C', 'F', 'Z');
  d.onCircle('s', 'S', 'G', 'O');
});

check('vntst-2019-p5', (d) => {
  expect(new Set([d.length('A', 'B'), d.length('B', 'C'), d.length('C', 'A')]).size).toBe(3);
  d.onCircle('w', 'A', 'B', 'C', 'M', 'N', 'P', 'Q');
  d.equidistant('O', 'A', 'B', 'C', 'M', 'N', 'P', 'Q');
  d.incenter('I', 'A', 'B', 'C');
  d.tangentSides(d.circle('i'), ['A', 'B', 'C']);
  d.ordered('B', 'I', 'E');
  d.ordered('C', 'I', 'F');
  d.ordered('C', 'E', 'A');
  d.ordered('A', 'F', 'B');
  d.onCircle('u', 'E', 'B', 'M');
  d.tangent('u', 'O', 'B');
  d.onCircle('v', 'F', 'C', 'N');
  d.tangent('v', 'O', 'C');
  d.collinear('M', 'E', 'P');
  d.collinear('N', 'F', 'Q');
  d.collinear('E', 'F', 'K');
  d.collinear('B', 'C', 'K');
  d.collinear('P', 'Q', 'G');
  d.collinear('B', 'C', 'G');
  d.collinear('P', 'Q', 'H');
  d.collinear('E', 'F', 'H');
  d.midpoint('J', 'H', 'K');
  d.perpendicular('G', 'J', 'I', 'O');
});

check('vntst-2020-p2', (d) => {
  d.acute('A', 'B', 'C');
  d.onCircle('w', 'A', 'B', 'C', 'T', 'P', 'Q');
  d.equidistant('O', 'A', 'B', 'C', 'T', 'P', 'Q');
  d.incenter('I', 'A', 'B', 'C');
  d.onCircle('u', 'D', 'E', 'F');
  d.equidistant('I', 'D', 'E', 'F');
  d.ordered('B', 'D', 'C');
  d.ordered('C', 'E', 'A');
  d.ordered('A', 'F', 'B');
  d.perpendicular('I', 'D', 'B', 'C');
  d.perpendicular('I', 'E', 'C', 'A');
  d.perpendicular('I', 'F', 'A', 'B');
  d.midpoint('K', 'B', 'C');
  d.midpoint('M', 'C', 'A');
  d.midpoint('N', 'A', 'B');
  d.parallel('D', 'X', 'I', 'K');
  d.parallel('E', 'X', 'I', 'M');
  d.parallel('F', 'X', 'I', 'N');
  d.equal('T', 'B', 'T', 'C');
  expect(d.sameSide('B', 'C', 'A', 'T')).toBe(true);
  d.equal('P', 'C', 'P', 'A');
  expect(d.sameSide('C', 'A', 'B', 'P')).toBe(true);
  d.equal('Q', 'A', 'Q', 'B');
  expect(d.sameSide('A', 'B', 'C', 'Q')).toBe(true);
  d.parallel('D', 'Y', 'I', 'T');
  d.parallel('E', 'Y', 'I', 'P');
  d.parallel('F', 'Y', 'I', 'Q');
  for (const [line, pt, hit] of [
    ['d', 'D', 'X'],
    ['e', 'E', 'X'],
    ['f', 'F', 'X'],
    ["d'", 'D', 'Y'],
    ["e'", 'E', 'Y'],
    ["f'", 'F', 'Y'],
  ] as const) {
    d.onLine(line, pt);
    d.onLine(line, hit);
  }
});

check('vntst-2020-p6', (d) => {
  expect(new Set([d.length('A', 'B'), d.length('B', 'C'), d.length('C', 'A')]).size).toBe(3);
  d.ordered('B', 'D', 'C');
  d.ordered('C', 'E', 'A');
  d.ordered('A', 'F', 'B');
  d.perpendicular('A', 'D', 'B', 'C');
  d.perpendicular('B', 'E', 'C', 'A');
  d.perpendicular('C', 'F', 'A', 'B');
  d.acute('A', 'B', 'C');
  d.onCircle('w', 'A', 'B', 'C');
  d.equidistant('O', 'A', 'B', 'C');
  d.orthocenter('H', 'A', 'B', 'C');
  d.reflection('G', 'O', 'B', 'C');
  d.onCircle('u', 'G', 'H', 'E', 'K');
  d.onCircle('v', 'G', 'H', 'F', 'L');
  expect(d.length('E', 'K')).toBeCloseTo(2 * d.circle('u').radius, 8);
  expect(d.length('F', 'L')).toBeCloseTo(2 * d.circle('v').radius, 8);
  d.collinear('A', 'K', 'U');
  d.collinear('D', 'E', 'U');
  d.collinear('A', 'L', 'V');
  d.collinear('D', 'F', 'V');
  d.parallel('U', 'V', 'E', 'F');
  d.tangent('w', 'B', 'S');
  d.tangent('w', 'C', 'S');
  d.collinear('D', 'S', 'T');
  d.collinear('H', 'G', 'T');
  d.collinear('T', 'E', 'M');
  d.collinear('T', 'F', 'N');
  d.perpendicular('H', 'M', 'T', 'E');
  d.perpendicular('H', 'N', 'T', 'F');
  d.onCircle('s', 'M', 'N', 'E', 'F');
});

check('vntst-2021-p3', (d) => {
  d.orthocenter('N', 'A', 'B', 'C');
  d.equidistant('O', 'A', 'B', 'C');
  d.midpoint("N'", 'O', 'N');
  for (const suffix of ['', "'"]) {
    const n = 'N' + suffix;
    for (const [a, b, c] of [
      ['a', 'B', 'C'],
      ['b', 'C', 'A'],
      ['c', 'A', 'B'],
    ] as const) {
      const u = b + '_' + c.toLowerCase() + suffix,
        v = c + '_' + b.toLowerCase() + suffix;
      d.reflection(u, b, n, c);
      d.reflection(v, c, n, b);
      const line = 'm_' + a + suffix;
      d.onLine(line, n);
      const direction = d.line(line).d,
        axis = d.vector(u, v);
      expect(direction.x * axis.x + direction.y * axis.y).toBeCloseTo(0, 8);
      const image = 'r_' + a + suffix;
      d.onLine(image, suffix ? 'X' : 'N');
      if (!suffix) d.onLine(image, 'Y');
      const nb = d.vector(n, b),
        nc = d.vector(n, c);
      const axisDirection = suffix
        ? d.vector(b, c)
        : {
            x: nb.x / d.length(n, b) + nc.x / d.length(n, c),
            y: nb.y / d.length(n, b) + nc.y / d.length(n, c),
          };
      const { x, y } = axisDirection;
      const projection = (2 * (direction.x * x + direction.y * y)) / (x * x + y * y);
      const reflected = d.line(image).d;
      expect(
        (projection * x - direction.x) * reflected.y - (projection * y - direction.y) * reflected.x,
      ).toBeCloseTo(0, 7);
    }
  }
});

check('vntst-2021-p5', (d) => {
  expect(new Set([d.length('A', 'B'), d.length('B', 'C'), d.length('C', 'A')]).size).toBe(3);
  d.ordered('B', 'D', 'C');
  d.ordered('C', 'E', 'A');
  d.ordered('A', 'F', 'B');
  d.perpendicular('A', 'D', 'B', 'C');
  d.perpendicular('B', 'E', 'C', 'A');
  d.perpendicular('C', 'F', 'A', 'B');
  d.acute('A', 'B', 'C');
  d.onCircle('w', 'A', 'B', 'C', 'K');
  d.equidistant('O', 'A', 'B', 'C', 'K');
  d.midpoint('I', 'B', 'C');
  d.collinear('F', 'A', 'M');
  d.collinear('E', 'A', 'N');
  d.equal('F', 'M', 'C', 'E');
  d.equal('E', 'N', 'B', 'F');
  expect(d.sameSide('C', 'F', 'A', 'M')).toBe(true);
  expect(d.sameSide('B', 'E', 'A', 'N')).toBe(true);
  d.collinear('M', 'N', 'L');
  d.collinear('E', 'F', 'L');
  d.onCircle('u', 'L', 'E', 'N', 'G');
  d.onCircle('v', 'L', 'F', 'M', 'G');
  d.onCircle('s', 'M', 'N', 'G');
  d.ordered('A', 'D', 'K');
  d.onCircle('z', 'D', 'K', 'I');
  d.tangent('z', 'D', 'P');
  d.collinear('D', 'P', 'Q');
  d.parallel('G', 'P', 'A', 'B');
  d.parallel('G', 'Q', 'A', 'C');
  d.onCircle('t', 'G', 'P', 'Q');
  d.equidistant('T', 'G', 'P', 'Q');
  d.onLine('gt', 'G');
  d.onLine('gt', 'T');
});

check('vntst-2022-p3', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.parallel('A', 'B', 'C', 'D');
  d.parallel('A', 'D', 'B', 'C');
  d.midpoint('I', 'A', 'C');
  d.midpoint('I', 'B', 'D');
  d.convex(['I', 'A', 'B'], 'G');
  d.equalAngles('I', 'A', 'G', 'I', 'B', 'G');
  expect(d.angle('I', 'A', 'G')).not.toBeCloseTo(45 - d.angle('A', 'I', 'B') / 4, 7);
  d.collinear('A', 'G', 'E');
  d.collinear('B', 'G', 'F');
  d.perpendicular('C', 'E', 'A', 'G');
  d.perpendicular('D', 'F', 'B', 'G');
  d.midpoint('U', 'B', 'F');
  d.midpoint('V', 'A', 'E');
  d.collinear('E', 'U', 'H');
  d.collinear('F', 'V', 'H');
  d.collinear('A', 'F', 'L');
  d.collinear('B', 'E', 'L');
  d.collinear('I', 'H', 'L');
  d.collinear('C', 'E', 'K');
  d.collinear('D', 'F', 'K');
  d.equidistant('J', 'L', 'A', 'B');
  d.equidistant('M', 'E', 'I', 'J');
  d.equidistant('N', 'F', 'I', 'J');
  d.equidistant('P', 'G', 'A', 'B');
  d.equidistant('Q', 'K', 'C', 'D');
  d.collinear('E', 'M', 'T');
  d.collinear('F', 'N', 'T');
  d.collinear('P', 'Q', 'T');
});

check('vntst-2022-p4', (d) => {
  expect(new Set([d.length('A', 'B'), d.length('B', 'C'), d.length('C', 'A')]).size).toBe(3);
  d.acute('A', 'B', 'C');
  d.onCircle('w', 'A', 'B', 'C', 'D');
  d.equidistant('O', 'A', 'B', 'C', 'D');
  d.midpoint('I', 'B', 'C');
  d.collinear('O', 'I', 'E');
  d.collinear('O', 'I', 'F');
  d.collinear('A', 'B', 'E');
  d.collinear('A', 'C', 'F');
  d.midpoint('O', 'A', 'D');
  d.midpoint('U', 'A', 'G');
  d.midpoint('V', 'O', 'K');
  d.equidistant('U', 'A', 'E', 'F');
  d.equidistant('V', 'O', 'B', 'C');
  d.collinear('D', 'G', 'K');
  d.onCircle('u', 'A', 'E', 'F', 'G');
  d.onCircle('v', 'O', 'B', 'C', 'K');
  d.collinear('K', 'B', 'M');
  d.collinear('K', 'C', 'N');
  d.perpendicular('I', 'M', 'A', 'C');
  d.perpendicular('I', 'N', 'A', 'B');
  d.equal('H', 'I', 'H', 'K');
  d.collinear('M', 'N', 'H');
  d.collinear('I', 'H', 'P');
  d.collinear('I', 'H', 'Q');
  d.collinear('A', 'B', 'P');
  d.collinear('A', 'C', 'Q');
  d.onCircle('s', 'A', 'P', 'Q', 'L');
  d.onCircle('w', 'L');
  d.collinear('A', 'I', 'L');
});
