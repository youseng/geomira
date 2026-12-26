import { expect } from 'vitest';
import { dragBase } from '@geomira/editor/drag';
import { check } from './regional-geometry';

check('imo-1959-p4', (d) => {
  expect(d.length('A', 'B')).toBeGreaterThan(0);
  expect(
    d.figure.scene.primitives.filter((p) => p.shape.kind !== 'point').map((p) => p.name),
  ).toEqual(['c']);
});

check('imo-1959-p5', (d) => {
  d.ordered('A', 'M', 'B');
  d.convex(['A', 'M', 'C', 'D']);
  d.convex(['M', 'B', 'E', 'F']);
  expect(d.sameSide('A', 'B', 'C', 'F')).toBe(true);
  for (const [a, b, c, e] of [
    ['A', 'M', 'C', 'D'],
    ['M', 'B', 'E', 'F'],
  ] as const) {
    d.equal(a, b, b, c);
    d.equal(b, c, c, e);
    d.equal(c, e, e, a);
    d.perpendicular(a, b, b, c);
  }
  d.midpoint('P', 'A', 'C');
  d.midpoint('P', 'M', 'D');
  d.midpoint('Q', 'M', 'E');
  d.midpoint('Q', 'B', 'F');
  d.onCircle('u', 'A', 'M', 'C', 'D', 'N');
  d.onCircle('v', 'M', 'B', 'E', 'F', 'N');
  expect(d.circle('u').center).toMatchObject({ x: d.point('P').x, y: d.point('P').y });
  expect(d.circle('v').center).toMatchObject({ x: d.point('Q').x, y: d.point('Q').y });
  expect(d.length('M', 'N')).toBeGreaterThan(0);
  d.collinear('A', 'F', "N'");
  d.collinear('B', 'C', "N'");
  d.lengthIs('N', "N'", 0);
  d.onLine('s', 'M');
  d.onLine('s', 'N');
  d.midpoint('R', 'P', 'Q');
});

check('imo-1960-p3', (d) => {
  d.degrees('B', 'A', 'C', 90);
  d.ordered('B', 'D', 'U', 'V', 'E', 'C');
  d.equal('B', 'D', 'D', 'U');
  d.equal('D', 'U', 'U', 'V');
  d.equal('U', 'V', 'V', 'E');
  d.equal('V', 'E', 'E', 'C');
  d.ordered('B', 'H', 'C');
  d.perpendicular('A', 'H', 'B', 'C');
  const a = d.length('B', 'C'),
    h = d.length('A', 'H'),
    alpha = d.angle('U', 'A', 'V'),
    n = 5;
  expect(alpha).toBeGreaterThan(0);
  expect(alpha).toBeLessThan(90);
  expect(Math.tan((alpha * Math.PI) / 180)).toBeCloseTo((4 * n * h) / ((n * n - 1) * a), 8);
});

check('imo-1960-p4', (d) => {
  const ha = d.length('A', 'D'),
    hb = d.length('B', 'E'),
    ma = d.length('C', 'F');
  expect(hb).toBeGreaterThan(0);
  expect(hb).toBeLessThan(2 * ha);
  expect(ma).toBeGreaterThan(ha);
  expect(
    d.figure.scene.primitives
      .filter((p) => p.shape.kind !== 'point')
      .map((p) => p.name)
      .sort(),
  ).toEqual(['h_a', 'h_b', 'm_a']);
});

check('imo-1960-p7', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.parallel('A', 'B', 'C', 'D');
  d.equal('A', 'D', 'B', 'C');
  d.smaller('C', 'D', 'A', 'B');
  d.midpoint('U', 'A', 'B');
  d.midpoint('V', 'C', 'D');
  d.perpendicular('U', 'V', 'A', 'B');
  d.onLine('g', 'U');
  d.onLine('g', 'V');
  d.reflection('B', 'A', 'U', 'V');
  d.reflection('C', 'D', 'U', 'V');
  expect(d.length('U', 'V') ** 2).toBeGreaterThan(d.length('A', 'B') * d.length('C', 'D'));
});

check('imo-1961-p2', (d) => {
  d.convex(['A', 'B', 'C']);
  const a = d.length('B', 'C'),
    b = d.length('C', 'A'),
    c = d.length('A', 'B');
  const area = Math.abs(d.side('A', 'B', 'C')) / 2;
  expect(area).toBeGreaterThan(0);
  expect(a * a + b * b + c * c).toBeGreaterThanOrEqual(4 * Math.sqrt(3) * area);
});

check('imo-1961-p4', (d) => {
  d.convex(['P_1', 'P_2', 'P_3'], 'P');
  d.ordered('P_2', 'Q_1', 'P_3');
  d.ordered('P_3', 'Q_2', 'P_1');
  d.ordered('P_1', 'Q_3', 'P_2');
  d.ordered('P_1', 'P', 'Q_1');
  d.ordered('P_2', 'P', 'Q_2');
  d.ordered('P_3', 'P', 'Q_3');
  const ratios = ['1', '2', '3'].map((i) => d.length('P_' + i, 'P') / d.length('P', 'Q_' + i));
  expect(Math.min(...ratios)).toBeLessThanOrEqual(2);
  expect(Math.max(...ratios)).toBeGreaterThanOrEqual(2);
});

check('imo-1961-p5', (d) => {
  const b = d.length('B', 'E'),
    c = d.length('C', 'F'),
    omega = d.angle('X', 'O', 'Y');
  expect(omega).toBeGreaterThan(0);
  expect(omega).toBeLessThan(90);
  expect(b * Math.tan((omega * Math.PI) / 360)).toBeLessThan(c);
  expect(c).toBeLessThan(b);
  expect(d.figure.scene.primitives.some((p) => p.shape.kind === 'polygon')).toBe(false);
  const y = d.figure.doc.objects.find((o) => o.name === 'Y');
  if (!y) throw new Error('Missing angle handle');
  expect(dragBase(d.figure.doc, y.id, d.figure.evaluation)).toBe(y.id);
});

check('imo-1962-p5', (d) => {
  d.onCircle('k', 'A', 'B', 'C');
  d.convex(['A', 'B', 'C']);
  expect(d.figure.scene.primitives.map((p) => p.name).sort()).toEqual(['A', 'B', 'C', 'k']);
});

check('imo-1962-p6', (d) => {
  d.convex(['A', 'B', 'C']);
  d.equal('A', 'B', 'A', 'C');
  d.onCircle('k', 'A', 'B', 'C');
  d.incenter('I', 'A', 'B', 'C');
  d.ordered('A', 'F', 'C');
  d.perpendicular('I', 'F', 'A', 'C');
  d.tangent('u', 'A', 'B');
  d.tangent('u', 'A', 'C');
  d.tangent('u', 'B', 'C');
  const R = d.length('O', 'B'),
    rho = d.length('I', 'F');
  expect(d.circle('k').radius).toBeCloseTo(R, 8);
  expect(d.circle('u').radius).toBeCloseTo(rho, 8);
  expect(d.circle('k').center).toMatchObject({ x: d.point('O').x, y: d.point('O').y });
  expect(d.circle('u').center).toMatchObject({ x: d.point('I').x, y: d.point('I').y });
  expect(d.length('O', 'I')).toBeCloseTo(Math.sqrt(R * (R - 2 * rho)), 8);
});
