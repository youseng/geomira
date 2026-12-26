import { expect } from 'vitest';
import { check } from './regional-geometry';

check('tstst-2020-p2', (d) => {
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
  d.ordered('E', 'P', 'F');
  d.perpendicular('D', 'P', 'E', 'F');
  d.midpoint('M', 'B', 'C');
  d.onCircle('u', 'A', 'B', 'C', 'G', 'Q');
  d.ordered('A', 'P', 'G');
  d.ordered('I', 'P', 'Q');
  d.incenter('D', 'G', 'Q', 'M');
});

check('tstst-2020-p6', (d) => {
  for (const [a, b, c, o] of [
    ['A', 'B', 'C', 'H'],
    ['B', 'C', 'D', 'P'],
    ['C', 'A', 'D', 'Q'],
    ['A', 'B', 'D', 'R'],
  ] as const) {
    expect(Math.abs(d.side(a, b, c))).toBeGreaterThan(1e-7);
    d.orthocenter(o, a, b, c);
  }
  expect(d.length('D', 'H')).toBeGreaterThan(1e-7);
  d.collinear('A', 'P', 'T');
  d.collinear('B', 'Q', 'T');
  d.collinear('C', 'R', 'T');
  for (const [x, y] of [
    ['A', 'B'],
    ['B', 'C'],
    ['C', 'A'],
  ] as const) {
    expect(Math.abs(d.side(x, y, 'T'))).toBeGreaterThan(1e-7);
  }
  d.cyclic('A', 'B', 'C', 'D');
});

check('tstst-2021-p1', (d) => {
  d.cyclicOrder('w', 'A', 'B', 'C', 'D');
  d.equidistant('O', 'A', 'B', 'C', 'D');
  d.ordered('A', 'X', 'B');
  d.ordered('C', 'Y', 'D');
  d.onCircle('u', 'A', 'D', 'X', 'P');
  d.onCircle('v', 'B', 'C', 'Y', 'Q');
  d.collinear('X', 'Y', 'P');
  d.collinear('X', 'Y', 'Q');
  d.equal('O', 'P', 'O', 'Q');
});

check('tstst-2021-p6', (d) => {
  d.cyclicOrder('Ω', 'A', 'F', 'B', 'D', 'C', 'E');
  d.tangentSides(d.circle('ω'), ['A', 'B', 'C']);
  d.tangentSides(d.circle('ω'), ['D', 'E', 'F']);
  d.ordered('A', 'L', 'M', 'B');
  d.ordered('B', 'N', 'R', 'C');
  d.ordered('C', 'S', 'T', 'A');
  d.collinear('F', 'L', 'E');
  d.collinear('F', 'M', 'D');
  d.collinear('F', 'N', 'D');
  d.collinear('D', 'R', 'E');
  d.collinear('D', 'S', 'E');
  d.collinear('F', 'T', 'E');
  for (const [a, b, c] of [
    ['A', 'L', 'T'],
    ['B', 'M', 'N'],
    ['C', 'R', 'S'],
    ['D', 'N', 'R'],
    ['E', 'S', 'T'],
    ['F', 'L', 'M'],
  ] as const) {
    d.tangentSides(d.circle('ω_' + a), [a, b, c]);
    d.onCircle('Ω_' + a, a, b, c);
  }
  for (const [a, b] of [
    ['A', 'D'],
    ['B', 'E'],
    ['C', 'F'],
  ] as const) {
    for (const [u, v, x, y] of [
      ['Ω_' + a, 'Ω_' + b, 'l_' + a, 'm_' + a],
      ['ω_' + a, 'ω_' + b, 'n_' + a, 'p_' + a],
    ] as const) {
      for (const g of [x, y]) {
        d.onLine(g, 'T_' + a);
        d.touches(u, g);
        d.touches(v, g);
        const { p, d: w } = d.line(g);
        const sign = (name: string) => {
          const { center } = d.circle(name);
          return w.x * (center.y - p.y) - w.y * (center.x - p.x);
        };
        expect(sign(u) * sign(v)).toBeGreaterThan(0);
      }
      const l = d.line(x).d,
        m = d.line(y).d;
      expect(Math.abs(l.x * m.y - l.y * m.x)).toBeGreaterThan(1e-7);
    }
  }
  d.collinear('T_A', 'T_B', 'T_C');
});

check('tstst-2021-p8', (d) => {
  for (const [x, y, z] of [
    ['A', 'B', 'C'],
    ['B', 'C', 'A'],
    ['C', 'A', 'B'],
  ] as const) {
    expect(Math.abs(d.length(x, y) - d.length(y, z))).toBeGreaterThan(1e-7);
  }
  for (const [a, b, c] of [
    ['A', 'B', 'C'],
    ['B', 'C', 'A'],
    ['C', 'A', 'B'],
  ] as const) {
    const x = a + '_1',
      y = b + '_1',
      z = c + '_1',
      p = a + '_2';
    d.ordered(b, x, c);
    d.equalAngles(y, x, z, b, a, c);
    d.collinear(y, z, p);
    d.equal(a, p, x, p);
    d.equalAngles(b + '_2', p, c + '_2', b, a, c);
    const u = d.vector(a, x),
      v = d.vector(y, z);
    expect(Math.abs(u.x * v.x + u.y * v.y)).toBeGreaterThan(1e-7);
  }
});

check('tstst-2022-p2', (d) => {
  const theta = d.angle('B', 'A', 'S_A');
  expect(theta).toBeGreaterThan(0);
  for (const [a, b, c] of [
    ['A', 'B', 'C'],
    ['B', 'C', 'A'],
    ['C', 'A', 'B'],
  ] as const) {
    const s = 'S_' + a,
      t = 'T_' + a,
      p = 'P_' + a,
      q = 'Q_' + a;
    expect(2 * theta).toBeLessThan(d.angle(b, a, c));
    d.ordered(b, s, t, c);
    d.degrees(b, a, s, theta);
    d.degrees(t, a, c, theta);
    d.collinear(a, s, p);
    d.collinear(a, t, q);
    d.perpendicular(b, p, a, s);
    d.perpendicular(c, q, a, t);
    d.midpoint('M_' + a, p, q);
    d.onLine('l_' + a, 'M_' + a);
    d.onLine('l_' + a, 'K');
    d.equal('K', p, 'K', q);
  }
});

check('tstst-2022-p6', (d) => {
  for (const [x, y, z] of [
    ['A', 'B', 'C'],
    ['B', 'C', 'A'],
    ['C', 'A', 'B'],
  ] as const) {
    expect(Math.abs(d.length(x, y) - d.length(y, z))).toBeGreaterThan(1e-7);
  }
  d.acute('A', 'B', 'C');
  d.orthocenter('H', 'A', 'B', 'C');
  d.equidistant('O', 'A', 'B', 'C');
  for (const [a, b, c] of [
    ['A', 'B', 'C'],
    ['B', 'C', 'A'],
    ['C', 'A', 'B'],
  ] as const) {
    const x = 'X_' + a,
      y = 'Y_' + a,
      k = 'K_' + a;
    d.ordered(a, x, b);
    d.ordered(a, y, c);
    d.equal(x, a, x, 'H');
    d.equal(y, a, y, 'H');
    d.onCircle('u_' + a, 'O', x, y, k);
    d.onCircle('v_' + a, b, 'O', c, k);
    expect(d.length('O', k)).toBeGreaterThan(1e-7);
  }
  d.cyclic('K_A', 'K_B', 'K_C', 'O');
});

check('tstst-2022-p7', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.parallel('A', 'B', 'C', 'D');
  d.parallel('B', 'C', 'A', 'D');
  d.ordered('C', 'E', 'D');
  d.ordered('B', 'F', 'C');
  expect(2 * d.angle('A', 'E', 'B')).toBeCloseTo(
    d.angle('A', 'D', 'B') + d.angle('A', 'C', 'B'),
    7,
  );
  expect(2 * d.angle('D', 'F', 'A')).toBeCloseTo(
    d.angle('D', 'C', 'A') + d.angle('D', 'B', 'A'),
    7,
  );
  d.equidistant('K', 'A', 'B', 'D');
  d.equal('K', 'E', 'K', 'F');
});
