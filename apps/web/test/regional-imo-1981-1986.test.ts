import { expect } from 'vitest';
import { check } from './regional-geometry';

check('imo-1981-p1', (d) => {
  d.convex(['A', 'B', 'C'], 'P');
  d.collinear('B', 'D', 'C');
  d.collinear('C', 'E', 'A');
  d.collinear('A', 'F', 'B');
  d.perpendicular('P', 'D', 'B', 'C');
  d.perpendicular('P', 'E', 'C', 'A');
  d.perpendicular('P', 'F', 'A', 'B');
});

check('imo-1981-p5', (d) => {
  d.convex(['A', 'B', 'C'], 'O');
  d.incenter('I', 'A', 'B', 'C');
  d.equidistant('K', 'A', 'B', 'C');
  const radius = d.circle('u').radius;
  for (const [circle, point, a, b, c] of [
    ['u', 'U', 'A', 'B', 'C'],
    ['v', 'V', 'B', 'C', 'A'],
    ['w', 'W', 'C', 'A', 'B'],
  ] as const) {
    const disk = d.circle(circle);
    expect(disk.radius).toBeCloseTo(radius, 8);
    d.onCircle(circle, 'O');
    d.convex(['A', 'B', 'C'], point);
    expect(disk.center.x).toBeCloseTo(d.point(point).x, 8);
    expect(disk.center.y).toBeCloseTo(d.point(point).y, 8);
    d.tangent(circle, a, b);
    d.tangent(circle, a, c);
    expect(d.segmentDistance(point, b, c)).toBeGreaterThan(radius);
  }
});

check('imo-1982-p2', (d) => {
  d.smaller('A_1', 'A_2', 'A_1', 'A_3');
  d.smaller('A_1', 'A_3', 'A_2', 'A_3');
  d.incenter('I', 'A_1', 'A_2', 'A_3');
  d.tangentSides(d.circle('w'), ['A_1', 'A_2', 'A_3']);
  for (const [i, j, k] of [
    [1, 2, 3],
    [2, 3, 1],
    [3, 1, 2],
  ] as const) {
    const a = 'A_' + String(i),
      b = 'A_' + String(j),
      c = 'A_' + String(k),
      m = 'M_' + String(i),
      s = 'S_' + String(i),
      t = 'T_' + String(i);
    d.midpoint(m, b, c);
    d.ordered(b, t, c);
    d.onCircle('w', t);
    d.perpendicular('I', t, b, c);
    d.reflection(s, t, a, 'I');
    d.onLine('l_' + String(i), m);
    d.onLine('l_' + String(i), s);
  }
});

check('imo-1982-p5', (d) => {
  d.convex(['A', 'B', 'C', 'D', 'E', 'F']);
  d.equidistant('O', 'A', 'B', 'C', 'D', 'E', 'F');
  d.equal('A', 'B', 'B', 'C');
  d.equal('A', 'B', 'C', 'D');
  d.equal('A', 'B', 'D', 'E');
  d.equal('A', 'B', 'E', 'F');
  d.equal('A', 'B', 'F', 'A');
  d.ordered('A', 'M', 'C');
  d.ordered('C', 'N', 'E');
  d.collinear('B', 'M', 'N');
  expect(d.length('A', 'M') / d.length('A', 'C')).toBeCloseTo(
    d.length('C', 'N') / d.length('C', 'E'),
    8,
  );
});

check('imo-1983-p2', (d) => {
  d.onCircle('C_1', 'A', 'P_1', 'Q_1');
  d.onCircle('C_2', 'A', 'P_2', 'Q_2');
  d.equidistant('O_1', 'A', 'P_1', 'Q_1');
  d.equidistant('O_2', 'A', 'P_2', 'Q_2');
  d.smaller('O_2', 'A', 'O_1', 'A');
  expect(d.length('O_1', 'O_2')).toBeLessThan(d.length('O_1', 'A') + d.length('O_2', 'A'));
  expect(d.length('O_1', 'O_2')).toBeGreaterThan(d.length('O_1', 'A') - d.length('O_2', 'A'));
  d.tangent('C_1', 'P_1', 'P_2');
  d.tangent('C_2', 'P_1', 'P_2');
  d.tangent('C_1', 'Q_1', 'Q_2');
  d.tangent('C_2', 'Q_1', 'Q_2');
  d.midpoint('M_1', 'P_1', 'Q_1');
  d.midpoint('M_2', 'P_2', 'Q_2');
});

check('imo-1984-p4', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.midpoint('M', 'A', 'B');
  d.midpoint('N', 'C', 'D');
  d.onCircle('u', 'A', 'B', 'T');
  d.onCircle('v', 'C', 'D');
  d.equidistant('M', 'A', 'B', 'T');
  d.collinear('C', 'T', 'D');
  d.tangent('u', 'C', 'D');
  expect(2 * d.circle('v').radius).toBeCloseTo(d.length('C', 'D'), 8);
  // The initial position illustrates both conditions of the equivalence.
  d.tangent('v', 'A', 'B');
  d.parallel('B', 'C', 'A', 'D');
});

check('imo-1984-p5', (d) => {
  d.convex(['A', 'B', 'C', 'D', 'E', 'F']);
  // All nine diagonals of the representative hexagon.
  for (const [a, b] of [
    ['A', 'C'],
    ['A', 'D'],
    ['A', 'E'],
    ['B', 'D'],
    ['B', 'E'],
    ['B', 'F'],
    ['C', 'E'],
    ['C', 'F'],
    ['D', 'F'],
  ] as const) {
    const name = (a + b).toLowerCase();
    d.onLine(name, a);
    d.onLine(name, b);
  }
});

check('imo-1985-p1', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.cyclicOrder('g', 'A', 'B', 'C', 'D');
  d.ordered('A', 'O', 'B');
  d.ordered('A', 'U', 'D');
  d.ordered('B', 'V', 'C');
  d.ordered('C', 'W', 'D');
  d.onCircle('u', 'U', 'V', 'W');
  d.equidistant('O', 'U', 'V', 'W');
  d.tangent('u', 'A', 'D');
  d.tangent('u', 'B', 'C');
  d.tangent('u', 'C', 'D');
});

check('imo-1985-p5', (d) => {
  d.ordered('A', 'K', 'B');
  d.ordered('B', 'N', 'C');
  d.onCircle('w', 'A', 'C', 'K', 'N');
  d.equidistant('O', 'A', 'C', 'K', 'N');
  d.onCircle('u', 'A', 'B', 'C', 'M');
  d.onCircle('v', 'K', 'B', 'N', 'M');
});

check('imo-1986-p2', (d) => {
  const start = d.point('P_0');
  const centers = ['A_1', 'A_2', 'A_3'];
  const step = (x: number, y: number, index: number) => {
    const o = d.point(centers[index % 3] ?? '');
    const dx = x - o.x,
      dy = y - o.y;
    return { x: o.x - dx / 2 + (Math.sqrt(3) * dy) / 2, y: o.y - dy / 2 - (Math.sqrt(3) * dx) / 2 };
  };
  const orbit = Array.from({ length: 1986 }).reduce<{ x: number; y: number }>((p, _, i) => {
    const q = step(p.x, p.y, i);
    if (i < 3) {
      expect(q.x).toBeCloseTo(d.point('P_' + String(i + 1)).x, 8);
      expect(q.y).toBeCloseTo(d.point('P_' + String(i + 1)).y, 8);
    }
    return q;
  }, start);
  expect(orbit.x).toBeCloseTo(start.x, 8);
  expect(orbit.y).toBeCloseTo(start.y, 8);
  expect(d.point('P_1986').x).toBeCloseTo(start.x, 8);
  expect(d.point('P_1986').y).toBeCloseTo(start.y, 8);
});

check('imo-1986-p4', (d) => {
  d.convex(['A', 'B', 'C', 'D', 'E'], 'O');
  d.convex(['A', 'B', 'C', 'D', 'E'], 'X');
  d.equidistant('O', 'A', 'B', 'C', 'D', 'E');
  d.equal('A', 'B', 'B', 'C');
  d.equal('A', 'B', 'C', 'D');
  d.equal('A', 'B', 'D', 'E');
  d.equal('A', 'B', 'E', 'A');
  d.ordered('A', 'Y', 'B');
  d.ordered('B', 'Z', 'C');
  d.equal('X', 'Y', 'O', 'A');
  d.equal('X', 'Z', 'O', 'B');
  d.equal('Y', 'Z', 'A', 'B');
  expect(d.side('O', 'A', 'B') * d.side('X', 'Y', 'Z')).toBeGreaterThan(0);
});
