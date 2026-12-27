import { expect } from 'vitest';
import { check } from './regional-geometry';

check('igo-2020-e2', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.parallel('A', 'B', 'D', 'C');
  d.parallel('B', 'C', 'A', 'D');
  d.smaller('A', 'B', 'B', 'C');
  d.collinear('C', 'D', 'E');
  d.collinear('C', 'D', 'G');
  d.equalAngles('E', 'A', 'C', 'C', 'A', 'D');
  d.equalAngles('B', 'A', 'C', 'C', 'A', 'G');
  expect(d.angle('E', 'A', 'D')).toBeCloseTo(2 * d.angle('E', 'A', 'C'), 8);
  expect(d.angle('B', 'A', 'G')).toBeCloseTo(2 * d.angle('B', 'A', 'C'), 8);
  d.collinear('B', 'C', 'F');
  d.collinear('B', 'C', 'H');
  d.collinear('A', 'E', 'F');
  d.collinear('A', 'G', 'H');
  d.onLine('fg', 'F');
  d.onLine('fg', 'G');
  d.midpoint('M', 'H', 'E');
});

check('igo-2020-e3', (d) => {
  d.equidistant('O', 'A', "A'");
  d.equal('O', 'A', 'A', "A'");
  d.equidistant('O', 'B', "B'");
  d.equal('O', 'B', 'B', "B'");
  d.equidistant('O', 'C', "C'");
  d.equal('O', 'C', 'C', "C'");
  d.onLine('a', 'A');
  d.onLine('a', "A'");
  d.onLine('b', 'B');
  d.onLine('b', "B'");
  d.onLine('c', 'C');
  d.onLine('c', "C'");
  d.onLine('x', "B'");
  d.onLine('x', 'C');
  // ADR-0316. The booklet places y between a and b, and z between a and c.
  d.onLine('z', "C'");
  d.onLine('z', 'A');
  d.onLine('y', "A'");
  d.onLine('y', 'B');
  // Consecutive rays wind once about O, with a positive gap between the sectors.
  const tips = ['A', "A'", 'B', "B'", 'C', "C'", 'A'];
  const turns = tips.slice(1).map((p, i) => {
    const prev = tips[i] ?? '';
    expect(d.side('O', prev, p)).toBeGreaterThan(0);
    return d.angle(prev, 'O', p);
  });
  expect(turns.reduce((a, b) => a + b, 0)).toBeCloseTo(360, 8);
});

check('igo-2020-e4', (d) => {
  d.convex(['A', 'B', 'C'], 'P');
  d.ordered('B', 'P', 'E');
  d.ordered('C', 'P', 'F');
  d.ordered('A', 'E', 'C');
  d.ordered('A', 'F', 'B');
  d.midpoint('K', 'B', 'F');
  d.midpoint('L', 'C', 'E');
  d.collinear('B', 'C', 'S');
  d.collinear('B', 'C', 'T');
  d.parallel('L', 'S', 'C', 'F');
  d.parallel('K', 'T', 'B', 'E');
  d.midpoint('L', 'S', 'M');
  d.midpoint('K', 'T', 'N');
  d.onLine('mn', 'M');
  d.onLine('mn', 'N');
});

check('igo-2020-i1', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.parallel('A', 'B', 'C', 'D');
  d.midpoint('M', 'A', 'B');
  d.ordered('D', 'N', 'C');
  expect(2 * d.angle('A', 'D', 'N')).toBeCloseTo(d.angle('M', 'N', 'C'), 8);
  expect(2 * d.angle('B', 'C', 'N')).toBeCloseTo(d.angle('M', 'N', 'D'), 8);
});

check('igo-2020-i2', (d) => {
  d.equal('A', 'B', 'A', 'C');
  d.equidistant('O', 'A', 'B', 'C');
  d.midpoint('N', 'B', 'C');
  d.reflection('M', 'N', 'A', 'C');
  d.convex(['A', 'N', 'B', 'T']);
  d.parallel('A', 'N', 'B', 'T');
  d.parallel('N', 'B', 'A', 'T');
  d.perpendicular('A', 'N', 'N', 'B');
  expect(2 * d.angle('O', 'M', 'T')).toBeCloseTo(d.angle('B', 'A', 'C'), 8);
});

check('igo-2020-i3', (d) => {
  d.acute('A', 'B', 'C');
  d.smaller('A', 'B', 'A', 'C');
  d.orthocenter('H', 'A', 'B', 'C');
  d.midpoint('M', 'B', 'C');
  d.ordered('A', 'M', 'X');
  d.onCircle('u', 'A', 'B', 'C', 'X', 'F');
  d.equidistant('E', 'B', 'C');
  d.collinear('C', 'H', 'E');
  d.collinear('C', 'H', 'F');
  d.onCircle('ω', 'X', 'E', 'F', 'J');
  d.convex(['B', 'C', 'H', 'J']);
  d.parallel('C', 'B', 'H', 'J');
  d.collinear('J', 'B', 'T');
  d.collinear('E', 'M', 'T');
});

check('igo-2020-i4', (d) => {
  d.onCircle('ω', 'B', 'C', 'E', 'F');
  d.equidistant('J', 'B', 'C', 'E', 'F');
  d.ordered('A', 'E', 'C');
  d.ordered('A', 'F', 'B');
  d.equalAngles('X', 'F', 'B', 'J', 'E', 'C');
  d.equalAngles('F', 'X', 'B', 'E', 'J', 'C');
  expect(d.sameSide('A', 'B', 'X', 'C')).toBe(true);
  d.equalAngles('Y', 'E', 'C', 'J', 'F', 'B');
  d.equalAngles('E', 'Y', 'C', 'F', 'J', 'B');
  expect(d.sameSide('A', 'C', 'Y', 'B')).toBe(true);
  d.orthocenter('H', 'A', 'B', 'C');
  d.onLine('xy', 'X');
  d.onLine('xy', 'Y');
});

check('igo-2020-a1', (d) => {
  d.midpoint('M', 'B', 'C');
  d.midpoint('N', 'A', 'C');
  d.midpoint('P', 'A', 'B');
  d.ordered('B', 'E', 'C');
  d.ordered('B', 'F', 'C');
  expect(2 * d.angle('N', 'E', 'C')).toBeCloseTo(d.angle('A', 'M', 'B'), 8);
  expect(2 * d.angle('P', 'F', 'B')).toBeCloseTo(d.angle('A', 'M', 'C'), 8);
});

check('igo-2020-a2', (d) => {
  d.acute('A', 'B', 'C');
  d.incenter('I', 'A', 'B', 'C');
  d.onCircle('Γ', 'A', 'B', 'C', 'N');
  d.equidistant('N', 'B', 'C');
  expect(d.sameSide('B', 'C', 'A', 'N')).toBe(true);
  d.convex(['A', 'B', 'P', 'C']);
  d.parallel('A', 'B', 'P', 'C');
  d.parallel('B', 'P', 'A', 'C');
  d.midpoint('N', 'A', 'Q');
  d.collinear('Q', 'I', 'R');
  d.perpendicular('A', 'R', 'Q', 'I');
  d.onCircle('w', 'P', 'Q', 'R');
  d.onLine('ai', 'A');
  d.onLine('ai', 'I');
});

check('igo-2020-a3', (d) => {
  for (const [left, right, third] of [
    ['u', 'v', 'w'],
    ['v', 'w', 'u'],
    ['w', 'u', 'v'],
  ] as const) {
    const { center: a, radius: p } = d.circle(left),
      { center: b, radius: q } = d.circle(right),
      { center: c, radius: r } = d.circle(third);
    const dist = Math.hypot(b.x - a.x, b.y - a.y);
    expect(dist).toBeGreaterThan(p + q);
    // In coordinates along AB, a separating unit normal has first component > (p+q)/AB.
    // Bound its second component and the offset of the line from the midpoint.
    const dx = (b.x - a.x) / dist,
      dy = (b.y - a.y) / dist;
    const x = c.x - (a.x + b.x) / 2,
      y = c.y - (a.y + b.y) / 2;
    const along = Math.abs(x * dx + y * dy),
      across = Math.abs(x * dy - y * dx);
    const offset = dist / 2 - Math.min(p, q);
    const normalBound = Math.sqrt(1 - ((p + q) / dist) ** 2);
    expect(along + across * normalBound + offset).toBeLessThan(r);
  }
  d.ordered('A', 'D', 'B');
  d.onLine('l', 'D');
  d.onLine('l', 'E');
  for (const [name, p] of [
    ['u', 'A'],
    ['v', 'B'],
    ['w', 'C'],
  ] as const) {
    expect(d.circle(name).center).toMatchObject({ x: d.point(p).x, y: d.point(p).y });
  }
  expect(d.lineDistance('l', 'A')).toBeGreaterThan(d.circle('u').radius);
  expect(d.lineDistance('l', 'B')).toBeGreaterThan(d.circle('v').radius);
  expect(d.lineDistance('l', 'C')).toBeLessThan(d.circle('w').radius);
});

check('igo-2020-a4', (d) => {
  d.convex(['A', 'B', 'C', 'D'], 'I');
  d.tangentSides(d.circle('w'), ['A', 'B', 'C', 'D']);
  d.onCircle('w', 'K', 'L', 'M', 'N');
  d.equidistant('I', 'K', 'L', 'M', 'N');
  d.ordered('A', 'K', 'D');
  d.ordered('D', 'L', 'C');
  d.ordered('C', 'M', 'B');
  d.ordered('B', 'N', 'A');
  d.collinear('A', 'D', 'E');
  d.collinear('B', 'C', 'E');
  d.collinear('A', 'B', 'F');
  d.collinear('C', 'D', 'F');
  d.collinear('K', 'M', 'X');
  d.collinear('K', 'M', 'Y');
  d.collinear('A', 'B', 'X');
  d.collinear('C', 'D', 'Y');
  d.collinear('L', 'N', 'Z');
  d.collinear('L', 'N', 'T');
  d.collinear('A', 'D', 'Z');
  d.collinear('B', 'C', 'T');
  d.onCircle('u', 'X', 'F', 'Y');
  d.onCircle('v', 'T', 'E', 'Z');
  d.onCircle('g', 'E', 'I');
  d.onCircle('h', 'F', 'I');
  expect(2 * d.circle('g').radius).toBeCloseTo(d.length('E', 'I'), 8);
  expect(2 * d.circle('h').radius).toBeCloseTo(d.length('F', 'I'), 8);
  // The initial quadrilateral illustrates the case with both tangencies.
  d.contacts('u', 'g');
  d.contacts('v', 'h');
});

check('igo-2020-a5', (d) => {
  d.acute('A', 'B', 'C');
  d.smaller('A', 'B', 'A', 'C');
  d.orthocenter('H', 'A', 'B', 'C');
  d.onCircle('Γ', 'A', 'B', 'C', 'X');
  d.midpoint('M', 'B', 'C');
  d.midpoint('P', 'A', 'H');
  d.ordered('A', 'M', 'X');
  d.collinear('B', 'C', 'N');
  d.tangent('Γ', 'N', 'X');
  d.onCircle('u', 'M', 'P', 'J', 'K');
  d.perpendicular('M', 'J', 'P', 'J');
  d.perpendicular('M', 'K', 'P', 'K');
  d.equalAngles('A', 'J', 'P', 'H', 'N', 'M');
  expect(d.sameSide('A', 'H', 'B', 'J')).toBe(true);
  d.onCircle('ω_1', 'K', 'H', 'J');
  d.onCircle('ω_2', 'K', 'M', 'N');
  d.contacts('ω_1', 'ω_2');
  d.touches('ω_1', 't_1');
  d.touches('ω_2', 't_1');
  d.touches('ω_1', 't_2');
  d.touches('ω_2', 't_2');
  for (const name of ['t_1', 't_2']) {
    const { p, d: v } = d.line(name);
    const signed = (c: string) => {
      const o = d.circle(c).center;
      return v.x * (o.y - p.y) - v.y * (o.x - p.x);
    };
    expect(signed('ω_1') * signed('ω_2')).toBeGreaterThan(0);
  }
  d.onLine('nh', 'H');
  d.onLine('nh', 'N');
  d.onLine('t_1', 'T');
  d.onLine('t_2', 'T');
  d.onLine('nh', 'T');
});
