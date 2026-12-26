import { expect } from 'vitest';
import { check } from './regional-geometry';

check('imo-2005-p1', (d) => {
  d.equal('A', 'B', 'B', 'C');
  d.equal('B', 'C', 'C', 'A');
  d.ordered('B', 'A_1', 'A_2', 'C');
  d.ordered('C', 'B_1', 'B_2', 'A');
  d.ordered('A', 'C_1', 'C_2', 'B');
  d.convex(['A_1', 'A_2', 'B_1', 'B_2', 'C_1', 'C_2']);
  d.equal('A_1', 'A_2', 'A_2', 'B_1');
  d.equal('A_2', 'B_1', 'B_1', 'B_2');
  d.equal('B_1', 'B_2', 'B_2', 'C_1');
  d.equal('B_2', 'C_1', 'C_1', 'C_2');
  d.equal('C_1', 'C_2', 'C_2', 'A_1');
});

check('imo-2005-p5', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.equal('B', 'C', 'D', 'A');
  expect(Math.abs(d.side('B', 'C', 'D') - d.side('B', 'C', 'A'))).toBeGreaterThan(0);
  d.ordered('B', 'E', 'C');
  d.ordered('D', 'F', 'A');
  d.equal('B', 'E', 'D', 'F');
  d.ordered('A', 'P', 'C');
  d.ordered('B', 'P', 'D');
  d.collinear('B', 'D', 'Q');
  d.collinear('E', 'F', 'Q');
  d.collinear('E', 'F', 'R');
  d.collinear('A', 'C', 'R');
  d.onCircle('ω', 'P', 'Q', 'R');
});

check('imo-2006-p1', (d) => {
  d.convex(['A', 'B', 'C'], 'P');
  d.incenter('I', 'A', 'B', 'C');
  expect(d.angle('P', 'B', 'A') + d.angle('P', 'C', 'A')).toBeCloseTo(
    d.angle('P', 'B', 'C') + d.angle('P', 'C', 'B'),
    8,
  );
  expect(d.length('A', 'P')).toBeGreaterThan(d.length('A', 'I'));
});

check('imo-2006-p6', (d) => {
  const vertices = ['A', 'B', 'C', 'D', 'E'];
  d.convex(vertices);
  const triangles = [
    ['A', 'B', 'D'],
    ['B', 'C', 'E'],
    ['C', 'D', 'A'],
    ['D', 'E', 'B'],
    ['E', 'A', 'C'],
  ] as const;
  for (const [a, b, c] of triangles) {
    const areas = vertices.map((p) => Math.abs(d.side(a, b, p)));
    expect(Math.abs(d.side(a, b, c))).toBeCloseTo(Math.max(...areas), 8);
  }
  const total = triangles.reduce((sum, [a, b, c]) => sum + Math.abs(d.side(a, b, c)), 0);
  const polygon = d.side('A', 'B', 'C') + d.side('A', 'C', 'D') + d.side('A', 'D', 'E');
  expect(total).toBeGreaterThanOrEqual(2 * Math.abs(polygon));
});

check('imo-2007-p2', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.parallel('A', 'B', 'C', 'D');
  d.parallel('B', 'C', 'D', 'A');
  d.cyclicOrder('w', 'B', 'C', 'E', 'D');
  d.ordered('D', 'F', 'C');
  d.collinear('B', 'C', 'G');
  d.collinear('A', 'F', 'G');
  d.onLine('l', 'A');
  d.onLine('l', 'F');
  d.onLine('l', 'G');
  d.equidistant('E', 'F', 'G', 'C');
  d.equalAngles('D', 'A', 'F', 'F', 'A', 'B');
});

check('imo-2007-p4', (d) => {
  d.onCircle('w', 'A', 'B', 'C', 'R');
  d.equalAngles('B', 'C', 'R', 'R', 'C', 'A');
  d.equidistant('P', 'B', 'C');
  d.equidistant('Q', 'C', 'A');
  d.collinear('C', 'R', 'P');
  d.collinear('C', 'R', 'Q');
  d.midpoint('K', 'B', 'C');
  d.midpoint('L', 'A', 'C');
  expect(Math.abs(d.side('R', 'P', 'K'))).toBeCloseTo(Math.abs(d.side('R', 'Q', 'L')), 8);
});

check('imo-2008-p1', (d) => {
  d.acute('A', 'B', 'C');
  d.orthocenter('H', 'A', 'B', 'C');
  for (const [circle, o, a, b, x, y] of [
    ['ω_a', 'A_0', 'B', 'C', 'A_1', 'A_2'],
    ['ω_b', 'B_0', 'C', 'A', 'B_1', 'B_2'],
    ['ω_c', 'C_0', 'A', 'B', 'C_1', 'C_2'],
  ] as const) {
    d.midpoint(o, a, b);
    d.onCircle(circle, 'H', x, y);
    d.equidistant(o, 'H', x, y);
    d.collinear(a, b, x);
    d.collinear(a, b, y);
  }
  d.cyclic('A_1', 'A_2', 'B_1', 'B_2');
  d.cyclic('A_1', 'A_2', 'B_1', 'C_1');
  d.cyclic('A_1', 'A_2', 'B_1', 'C_2');
});

check('imo-2008-p6', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  expect(Math.abs(d.length('A', 'B') - d.length('B', 'C'))).toBeGreaterThan(0);
  d.tangentSides(d.circle('ω_1'), ['A', 'B', 'C']);
  d.tangentSides(d.circle('ω_2'), ['A', 'D', 'C']);
  d.tangent('ω', 'A', 'D');
  d.tangent('ω', 'C', 'D');
  for (const vertex of ['A', 'C']) {
    d.tangent('ω', 'B', vertex);
    const p = d.point('B');
    const v = d.vector('B', vertex);
    const { center } = d.circle('ω');
    expect((center.x - p.x) * v.x + (center.y - p.y) * v.y).toBeGreaterThan(
      d.length('B', vertex) ** 2,
    );
  }
  for (const name of ['l', 'm']) {
    d.touches('ω_1', name);
    d.touches('ω_2', name);
    d.onLine(name, 'X');
    const { p, d: v } = d.line(name);
    const side = (id: string) => {
      const { center } = d.circle(id);
      return (center.x - p.x) * v.y - (center.y - p.y) * v.x;
    };
    expect(side('ω_1') * side('ω_2')).toBeGreaterThan(0);
  }
  d.onCircle('ω', 'X');
});

check('imo-2009-p2', (d) => {
  d.equidistant('O', 'A', 'B', 'C');
  d.ordered('C', 'P', 'A');
  d.ordered('A', 'Q', 'B');
  d.midpoint('K', 'B', 'P');
  d.midpoint('L', 'C', 'Q');
  d.midpoint('M', 'P', 'Q');
  d.onCircle('Γ', 'K', 'L', 'M');
  d.tangent('Γ', 'P', 'Q');
  d.equal('O', 'P', 'O', 'Q');
});

check('imo-2009-p4', (d) => {
  d.equal('A', 'B', 'A', 'C');
  d.ordered('B', 'D', 'C');
  d.ordered('C', 'E', 'A');
  d.equalAngles('B', 'A', 'D', 'D', 'A', 'C');
  d.equalAngles('A', 'B', 'E', 'E', 'B', 'C');
  d.incenter('K', 'A', 'D', 'C');
  d.degrees('B', 'E', 'K', 45);
});
