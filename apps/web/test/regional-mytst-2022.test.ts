import { expect } from 'vitest';
import { check } from './regional-geometry';

check('mytst-2022-p1', (d) => {
  d.acute('A', 'B', 'C');
  expect(d.angle('B', "A'", "C'")).toBeGreaterThan(90);
  for (const suffix of ['', "'"]) {
    const a = 'A' + suffix,
      c = 'C' + suffix,
      x = 'X' + suffix,
      y = 'Y' + suffix,
      z = 'Z' + suffix;
    for (const p of [x, y, z]) {
      d.convex([a, 'B', c], p);
    }
    for (const [j, u, v] of [
      ['1', 'B', c],
      ['2', c, a],
      ['3', a, 'B'],
    ] as const) {
      for (const p of ['X', 'Y', 'Z']) {
        const q = p + '_' + j + suffix;
        d.ordered(u, q, v);
        d.perpendicular(p + suffix, q, u, v);
      }
      const xi = 'X_' + j + suffix;
      d.smaller(xi, 'Y_' + j + suffix, xi, 'Z_' + j + suffix);
    }
  }
  d.smaller('X', 'Y', 'X', 'Z');
  d.smaller("X'", "Z'", "X'", "Y'");
});

check('mytst-2022-p6', (d) => {
  d.convex(['A', 'B', 'C']);
  d.equal('A', 'B', 'A', 'C');
  d.equidistant('O', 'A', 'B', 'C');
  d.midpoint('D', 'A', 'C');
  d.midpoint('E', 'A', 'B');
  d.ordered('E', 'F', 'D');
  d.collinear('A', 'O', 'F');
  d.onCircle('ω', 'B', 'O', 'E', 'X', 'Y');
  d.collinear('B', 'D', 'X');
  d.collinear('A', 'X', 'Y');
  d.collinear('C', 'Y', 'Z');
  d.parallel('O', 'Z', 'A', 'B');
  d.collinear('F', 'X', 'T');
  d.collinear('B', 'Z', 'T');
  d.onCircle('ω', 'T');
});
