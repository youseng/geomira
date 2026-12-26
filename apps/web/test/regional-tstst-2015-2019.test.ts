import { expect } from 'vitest';
import { check } from './regional-geometry';

check('tstst-2015-p2', (d) => {
  for (const [x, y, z] of [
    ['A', 'B', 'C'],
    ['B', 'C', 'A'],
    ['C', 'A', 'B'],
  ] as const) {
    expect(Math.abs(d.length(x, y) - d.length(y, z))).toBeGreaterThan(1e-7);
  }
  for (const [a, b, c, s] of [
    ['A', 'B', 'C', 'a'],
    ['B', 'C', 'A', 'b'],
    ['C', 'A', 'B', 'c'],
  ] as const) {
    const k = 'K_' + s,
      l = 'L_' + s,
      m = 'M_' + s,
      x = 'X_' + s;
    d.ordered(b, k, c);
    d.equalAngles(b, a, k, k, a, c);
    d.collinear(b, l, c);
    d.perpendicular(a, l, a, k);
    d.midpoint(m, b, c);
    d.onCircle('w_' + s, a, k, l, x);
    d.collinear(a, m, x);
    expect(d.length(a, x)).toBeGreaterThan(1e-6);
  }
  d.equidistant('O', 'A', 'B', 'C');
  d.orthocenter('H', 'A', 'B', 'C');
  d.equidistant('U', 'X_a', 'X_b', 'X_c');
  d.collinear('O', 'H', 'U');
});

check('tstst-2016-p2', (d) => {
  for (const [x, y, z] of [
    ['A', 'B', 'C'],
    ['B', 'C', 'A'],
    ['C', 'A', 'B'],
  ] as const) {
    expect(Math.abs(d.length(x, y) - d.length(y, z))).toBeGreaterThan(1e-7);
  }
  d.orthocenter('H', 'A', 'B', 'C');
  d.equidistant('O', 'A', 'B', 'C');
  d.midpoint('M', 'A', 'H');
  d.midpoint('N', 'B', 'C');
  d.onCircle('γ', 'A', 'H', 'G', 'Q');
  d.equidistant('M', 'A', 'H', 'G', 'Q');
  d.onCircle('w', 'A', 'B', 'C', 'G');
  d.collinear('A', 'N', 'Q');
  d.collinear('O', 'M', 'P');
  d.tangent('γ', 'G', 'P');
  d.onCircle('u', 'G', 'N', 'Q', 'T');
  d.onCircle('v', 'M', 'B', 'C', 'T');
  d.ordered('P', 'T', 'N');
});

check('tstst-2016-p6', (d) => {
  d.incenter('I', 'A', 'B', 'C');
  d.ordered('B', 'D', 'C');
  d.ordered('C', 'E', 'A');
  d.ordered('A', 'F', 'B');
  d.perpendicular('I', 'D', 'B', 'C');
  d.perpendicular('I', 'E', 'C', 'A');
  d.perpendicular('I', 'F', 'A', 'B');
  d.ordered('E', 'K', 'F');
  d.perpendicular('D', 'K', 'E', 'F');
  d.onCircle('w', 'D', 'E', 'F', 'C_1', 'C_2', 'B_1', 'B_2');
  d.onCircle('u', 'A', 'I', 'B', 'C_1', 'C_2');
  d.onCircle('v', 'A', 'I', 'C', 'B_1', 'B_2');
  d.onCircle('r', 'B', 'B_1', 'B_2');
  d.onCircle('s', 'C', 'C_1', 'C_2');
  d.midpoint('M', 'D', 'K');
  d.onLine('m', 'M');
  const power = (name: string) => {
    const { center, radius } = d.circle(name);
    const p = d.point('M');
    return (center.x - p.x) ** 2 + (center.y - p.y) ** 2 - radius ** 2;
  };
  expect(power('r')).toBeCloseTo(power('s'), 7);
});

check('tstst-2017-p1', (d) => {
  expect(Math.abs(d.length('A', 'B') - d.length('A', 'C'))).toBeGreaterThan(1e-7);
  expect(Math.abs(d.angle('B', 'A', 'C') - 90)).toBeGreaterThan(1e-7);
  d.onCircle('Γ', 'A', 'B', 'C', 'Q');
  d.equidistant('O', 'A', 'B', 'C');
  d.orthocenter('H', 'A', 'B', 'C');
  d.midpoint('M', 'A', 'B');
  d.midpoint('N', 'A', 'C');
  d.collinear('A', 'E', 'C');
  d.collinear('A', 'F', 'B');
  d.perpendicular('B', 'E', 'A', 'C');
  d.perpendicular('C', 'F', 'A', 'B');
  d.collinear('M', 'N', 'P');
  d.tangent('Γ', 'A', 'P');
  d.onCircle('w', 'A', 'E', 'F', 'Q');
  d.collinear('A', 'Q', 'R');
  d.collinear('E', 'F', 'R');
  d.perpendicular('P', 'R', 'O', 'H');
});

check('tstst-2017-p5', (d) => {
  d.incenter('I', 'A', 'B', 'C');
  d.ordered('B', 'D', 'C');
  d.incenter('J', 'A', 'B', 'D');
  d.incenter('K', 'A', 'C', 'D');
  d.tangentSides(d.circle('ω_B'), ['A', 'B', 'D']);
  d.tangentSides(d.circle('ω_C'), ['A', 'C', 'D']);
  d.tangentSides(d.circle('w'), ['A', 'B', 'C']);
  d.ordered('B', 'E', 'D', 'F', 'C');
  d.onCircle('ω_B', 'E');
  d.onCircle('ω_C', 'F');
  d.ordered('A', 'P', 'D');
  d.collinear('J', 'K', 'P');
  d.collinear('B', 'I', 'X');
  d.collinear('C', 'P', 'X');
  d.collinear('C', 'I', 'Y');
  d.collinear('B', 'P', 'Y');
  d.collinear('E', 'X', 'T');
  d.collinear('F', 'Y', 'T');
  d.onCircle('w', 'T');
});

check('tstst-2018-p3', (d) => {
  d.acute('A', 'B', 'C');
  d.incenter('I', 'A', 'B', 'C');
  d.equidistant('O', 'A', 'B', 'C');
  d.onCircle('Γ', 'A', 'B', 'C', 'T');
  d.midpoint('M', 'A', 'B');
  d.ordered('A', 'I', 'D');
  d.ordered('B', 'D', 'C');
  d.onCircle('ω', 'B', 'I', 'C', 'X', 'Y', 'Q');
  d.onCircle('γ', 'B', 'A', 'D');
  d.collinear('M', 'O', 'X');
  d.collinear('M', 'O', 'Y');
  d.collinear('C', 'O', 'Q');
  d.convex(['A', 'B', 'C'], 'Q');
  d.equalAngles('A', 'Q', 'M', 'A', 'C', 'B');
  expect(Math.abs(d.angle('B', 'A', 'C') - 60)).toBeGreaterThan(1e-7);
  d.tangent('ω', 'X', 'T');
  d.tangent('ω', 'Y', 'T');
  d.tangent('γ', 'A', 'T');
  d.tangent('γ', 'D', 'T');
});

check('tstst-2018-p5', (d) => {
  d.acute('A', 'B', 'C');
  d.onCircle('ω', 'A', 'B', 'C', 'P', 'Q');
  d.ordered('B', 'H', 'C');
  d.perpendicular('A', 'H', 'B', 'C');
  d.equal('P', 'A', 'P', 'H');
  d.equal('Q', 'A', 'Q', 'H');
  d.collinear('A', 'C', 'E_1');
  d.collinear('A', 'B', 'F_1');
  d.collinear('A', 'C', 'E_2');
  d.collinear('A', 'B', 'F_2');
  d.collinear('E_1', 'P', 'F_1');
  d.collinear('E_2', 'Q', 'F_2');
  d.tangent('ω', 'E_1', 'F_1');
  d.tangent('ω', 'E_2', 'F_2');
  d.onCircle('u', 'A', 'E_1', 'F_1');
  d.onCircle('v', 'A', 'E_2', 'F_2');
  d.equidistant('U', 'A', 'E_1', 'F_1');
  d.equidistant('V', 'A', 'E_2', 'F_2');
  d.equal('U', 'A', 'V', 'A');
  d.equidistant('O', 'A', 'B', 'C');
  d.perpendicular('A', 'O', 'U', 'V');
});

check('tstst-2018-p9', (d) => {
  const names = ['A', 'B', 'C', 'D', 'E', 'F'];
  d.convex(names);
  const p = d.point('A'),
    q = d.point("A'");
  expect(Math.hypot(p.x - q.x, p.y - q.y)).toBeCloseTo(0.01, 9);
  for (const name of names) {
    const move = d.vector(name, name + "'");
    expect(move.x).toBeCloseTo(q.x - p.x, 9);
    expect(move.y).toBeCloseTo(q.y - p.y, 9);
  }
  const twice =
    d.side('A', 'B', 'C') + d.side('A', 'C', 'D') + d.side('A', 'D', 'E') + d.side('A', 'E', 'F');
  expect(Math.abs(twice)).toBeCloseTo(2, 8);
});

check('tstst-2019-p2', (d) => {
  d.acute('A', 'B', 'C');
  d.onCircle('Ω', 'A', 'B', 'C', 'P', 'Q');
  d.orthocenter('H', 'A', 'B', 'C');
  d.ordered('A', 'D', 'B');
  d.ordered('A', 'E', 'C');
  d.equal('A', 'D', 'A', 'E');
  d.parallel('B', 'P', 'D', 'E');
  d.parallel('C', 'Q', 'D', 'E');
  d.onCircle('ω', 'A', 'D', 'E', 'H', 'X', 'Y');
  d.collinear('P', 'E', 'X');
  d.collinear('Q', 'D', 'X');
  d.collinear('P', 'D', 'Y');
  d.collinear('Q', 'E', 'Y');
});

check('tstst-2019-p5', (d) => {
  d.acute('A', 'B', 'C');
  d.orthocenter('H', 'A', 'B', 'C');
  d.onCircle('Γ', 'A', 'B', 'C', 'D', 'T');
  d.ordered('A', 'E', 'B');
  d.ordered('A', 'F', 'C');
  d.collinear('E', 'H', 'F');
  d.equidistant('K', 'A', 'E', 'F');
  d.collinear('A', 'K', 'D');
  d.collinear('H', 'K', 'T');
  d.perpendicular('D', 'T', 'B', 'C');
});

check('tstst-2019-p9', (d) => {
  d.incenter('I', 'A', 'B', 'C');
  d.ordered('B', 'K', 'L', 'C');
  for (const [circle, vertex, base, touch] of [
    ['u', 'B', 'K', 'P'],
    ['v', 'B', 'L', 'P'],
    ['w', 'C', 'K', 'Q'],
    ['r', 'C', 'L', 'Q'],
  ] as const) {
    d.tangentSides(d.circle(circle), ['A', vertex, base]);
    d.onCircle(circle, touch);
  }
  d.contacts('u', 'v');
  d.contacts('w', 'r');
  d.equal('I', 'P', 'I', 'Q');
});
