import { expect } from 'vitest';
import { check } from './regional-geometry';

check('cmo-2015-p2', (d) => {
  d.cyclicOrder('γ', 'A', 'B', 'D', 'E', 'F', 'C');
  d.equal('A', 'B', 'A', 'C');
  d.ordered('A', 'P', 'D');
  d.ordered('B', 'P', 'E');
  d.ordered('A', 'R', 'F');
  d.ordered('C', 'R', 'E');
  d.ordered('B', 'Q', 'F');
  d.ordered('C', 'Q', 'D');
  d.ordered('A', 'S', 'D');
  d.ordered('B', 'S', 'F');
  d.ordered('A', 'T', 'F');
  d.ordered('C', 'T', 'D');
  d.ordered('S', 'K', 'T');
  d.equalAngles('S', 'K', 'Q', 'A', 'C', 'E');
  expect(d.length('S', 'K') / d.length('K', 'T')).toBeCloseTo(
    d.length('P', 'Q') / d.length('Q', 'R'),
    8,
  );
});

check('cmo-2016-p2', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.ordered('A', 'K', 'B');
  d.ordered('B', 'L', 'C');
  d.ordered('C', 'M', 'D');
  d.ordered('D', 'N', 'A');
  for (const [p, q, r, m, next] of [
    ['A', 'B', 'K', 'D', 'C'],
    ['B', 'C', 'L', 'A', 'D'],
    ['C', 'D', 'M', 'B', 'A'],
    ['D', 'A', 'N', 'C', 'B'],
  ] as const) {
    expect(d.length(p, r) / d.length(r, q)).toBeCloseTo(d.length(p, m) / d.length(q, next), 8);
  }
  d.ordered('A', 'B', 'E');
  d.ordered('D', 'C', 'E');
  d.ordered('A', 'D', 'F');
  d.ordered('B', 'C', 'F');
  d.incenter('I', 'A', 'E', 'F');
  d.incenter('J', 'C', 'E', 'F');
  d.ordered('A', 'S', 'E');
  d.ordered('A', 'T', 'F');
  d.ordered('C', 'U', 'E');
  d.ordered('C', 'V', 'F');
  d.perpendicular('I', 'S', 'A', 'E');
  d.perpendicular('I', 'T', 'A', 'F');
  d.perpendicular('J', 'U', 'C', 'E');
  d.perpendicular('J', 'V', 'C', 'F');
  d.onCircle('u', 'S', 'T');
  d.tangent('u', 'E', 'F');
  d.tangent('u', 'A', 'E');
  d.tangent('u', 'A', 'F');
  d.onCircle('v', 'U', 'V');
  d.tangent('v', 'E', 'F');
  d.tangent('v', 'C', 'E');
  d.tangent('v', 'C', 'F');
  d.cyclic('K', 'L', 'M', 'N');
  d.cyclic('S', 'T', 'U', 'V');
});

check('cmo-2016-p5', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  expect(d.figure.scene.primitives.filter((p) => p.shape.kind === 'polygon')).toHaveLength(1);
});

check('cmo-2017-p2', (d) => {
  d.acute('A', 'B', 'C');
  d.smaller('A', 'C', 'A', 'B');
  d.onCircle('ω', 'A', 'B', 'C', 'P', 'Q');
  d.equidistant('O', 'A', 'B', 'C', 'P', 'Q');
  d.incenter('I', 'A', 'B', 'C');
  d.tangent('u', 'A', 'B');
  d.tangent('u', 'B', 'C');
  d.tangent('u', 'A', 'C');
  d.ordered('B', 'D', 'C');
  d.onCircle('u', 'D');
  d.perpendicular('I', 'D', 'B', 'C');
  d.collinear('A', 'O', 'X');
  d.ordered('B', 'X', 'C');
  d.ordered('B', 'Y', 'C');
  d.perpendicular('A', 'Y', 'B', 'C');
  d.perpendicular('O', 'B', 'B', 'L');
  d.perpendicular('O', 'C', 'C', 'L');
  d.midpoint('O', 'P', 'Q');
  d.ordered('P', 'I', 'Q');
  d.collinear('A', 'D', 'L');
  d.cyclic('P', 'X', 'Y', 'Q');
});

check('cmo-2018-p4', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.cyclic('A', 'B', 'C', 'D');
  d.ordered('A', 'P', 'C');
  d.ordered('B', 'P', 'D');
  d.onCircle('γ', 'A', 'B', 'C', 'D');
  d.onCircle('u', 'A', 'P', 'D', 'E');
  d.onCircle('v', 'B', 'P', 'C', 'F');
  d.ordered('A', 'E', 'B');
  d.ordered('A', 'F', 'B');
  d.incenter('I', 'A', 'D', 'E');
  d.incenter('J', 'B', 'C', 'F');
  d.ordered('I', 'K', 'J');
  d.ordered('A', 'K', 'C');
  d.cyclic('A', 'I', 'K', 'E');
});

check('cmo-2019-p3', (d) => {
  d.convex(['A', 'B', 'C']);
  d.smaller('A', 'B', 'A', 'C');
  d.onCircle('ω', 'A', 'B', 'C', 'Q');
  d.equidistant('O', 'A', 'B', 'C', 'Q');
  d.equalAngles('B', 'A', 'D', 'D', 'A', 'C');
  d.ordered('B', 'E', 'C');
  d.parallel('O', 'E', 'A', 'D');
  d.perpendicular('D', 'E', 'B', 'C');
  d.ordered('E', 'B', 'K');
  d.equal('E', 'K', 'E', 'A');
  d.ordered('B', 'C', 'P');
  d.onCircle('u', 'A', 'D', 'K', 'P', 'Q');
  expect(d.length('A', 'Q')).toBeGreaterThan(0);
  d.perpendicular('P', 'Q', 'O', 'Q');
});

check('cmo-2019-p4', (d) => {
  const o = d.figure.doc.objects.find((v) => v.name === 'k');
  const k = o && d.figure.evaluation.values.get(o.id);
  if (!k || k.kind !== 'conic') throw new Error('Missing ellipse');
  expect(k.a * k.c - k.b ** 2).toBeGreaterThan(0);
  expect((k.a - k.c) ** 2 + 4 * k.b ** 2).toBeGreaterThan(0);
  const { x, y } = d.point('P');
  expect(k.a * x * x + 2 * k.b * x * y + k.c * y * y + 2 * k.d * x + 2 * k.e * y + k.f).toBeCloseTo(
    0,
    8,
  );
  expect(d.figure.scene.primitives.some((p) => p.shape.kind === 'polygon')).toBe(false);
});
