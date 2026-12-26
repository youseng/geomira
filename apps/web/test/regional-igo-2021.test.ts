import { expect } from 'vitest';
import { check } from './regional-geometry';

check('igo-2021-e2', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.parallel('A', 'B', 'C', 'D');
  d.parallel('B', 'C', 'A', 'D');
  d.perpendicular('A', 'B', 'B', 'C');
  d.equal('A', 'B', 'B', 'C');
  d.ordered('A', 'K', 'B');
  d.ordered('B', 'L', 'C');
  d.ordered('C', 'M', 'D');
  d.ordered('D', 'N', 'A');
  d.convex(['K', 'L', 'M', 'N']);
  const twiceArea = d.side('K', 'L', 'M') + d.side('K', 'M', 'N');
  expect(Math.abs(twiceArea)).toBeCloseTo(d.length('A', 'B') ** 2, 8);
  d.onLine('km', 'K');
  d.onLine('km', 'M');
  d.onLine('ln', 'L');
  d.onLine('ln', 'N');
});

check('igo-2021-e3', (d) => {
  d.midpoint('B', 'A', 'C');
  d.midpoint('D', 'A', 'B');
  d.midpoint('E', 'B', 'C');
  d.onCircle('u', 'A', 'B', "P'");
  d.onCircle('v', 'B', 'C', "Q'");
  d.onCircle('ω', 'A', 'C', 'P', 'Q');
  d.equidistant('B', 'A', 'C', 'P', 'Q');
  d.equidistant('D', 'A', 'B', "P'");
  d.equidistant('E', 'B', 'C', "Q'");
  expect(d.sameSide('A', 'C', 'P', 'Q')).toBe(true);
  expect(d.sameSide('A', 'C', "P'", "Q'")).toBe(true);
  expect(d.sameSide('A', 'C', 'P', "P'")).toBe(false);
  for (const [name, start, end] of [
    ['u', 'B', 'A'],
    ['v', 'C', 'B'],
    ['ω', 'A', 'C'],
  ] as const) {
    const obj = d.figure.doc.objects.find((o) => o.name === name);
    const value = obj && d.figure.evaluation.values.get(obj.id);
    if (value?.kind !== 'circle' || !value.arc) throw new Error('Missing semicircle ' + name);
    expect(value.arc.from.x).toBeCloseTo(d.point(start).x, 8);
    expect(value.arc.from.y).toBeCloseTo(d.point(start).y, 8);
    expect(value.arc.to.x).toBeCloseTo(d.point(end).x, 8);
    expect(value.arc.to.y).toBeCloseTo(d.point(end).y, 8);
  }
  // The two small semicircles together have the length of the lower one.
  // From C to P and from A to P' the remaining arc lengths must match, likewise for Q.
  const lower = d.circle('ω').radius;
  expect(lower * d.angle('C', 'B', 'P')).toBeCloseTo(
    d.circle('u').radius * d.angle('A', 'D', "P'"),
    8,
  );
  expect(lower * d.angle('A', 'B', 'Q')).toBeCloseTo(
    d.circle('v').radius * d.angle('C', 'E', "Q'"),
    8,
  );
  d.ordered('X', "P'", 'Y');
  d.ordered('Y', 'Q', 'Z');
  d.ordered('Z', 'P', 'T');
  d.ordered('T', "Q'", 'X');
  d.tangent('u', 'X', 'Y');
  d.tangent('ω', 'Y', 'Z');
  d.tangent('ω', 'Z', 'T');
  d.tangent('v', 'T', 'X');
  d.convex(['X', 'Y', 'Z', 'T']);
  d.cyclicOrder('g', 'X', 'Y', 'Z', 'T');
  d.onLine('p', 'P');
  d.onLine('p', "P'");
  d.onLine('q', 'Q');
  d.onLine('q', "Q'");
});

check('igo-2021-e4', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.parallel('A', 'B', 'C', 'D');
  d.equal('A', 'D', 'B', 'C');
  d.ordered('D', 'E', 'F', 'C');
  d.equal('D', 'E', 'C', 'F');
  d.reflection('X', 'E', 'A', 'D');
  d.reflection('Y', 'C', 'A', 'F');
  d.onCircle('u', 'A', 'D', 'F');
  d.onCircle('v', 'B', 'X', 'Y');
  d.equidistant('O', 'A', 'D', 'F');
  d.equidistant('O', 'B', 'X', 'Y');
});

check('igo-2021-i1', (d) => {
  d.equal('A', 'B', 'A', 'C');
  d.orthocenter('H', 'A', 'B', 'C');
  d.midpoint('E', 'A', 'C');
  d.ordered('B', 'D', 'C');
  expect(3 * d.length('C', 'D')).toBeCloseTo(d.length('B', 'C'), 8);
  d.onLine('be', 'B');
  d.onLine('be', 'E');
  d.onLine('hd', 'H');
  d.onLine('hd', 'D');
});

check('igo-2021-i2', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.parallel('A', 'B', 'C', 'D');
  d.parallel('B', 'C', 'A', 'D');
  d.ordered('A', 'E', 'B');
  d.ordered('C', 'F', 'D');
  d.equalAngles('E', 'D', 'C', 'F', 'B', 'C');
  d.equalAngles('E', 'C', 'D', 'F', 'A', 'D');
});

check('igo-2021-i3', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.equal('A', 'B', 'B', 'C');
  d.degrees('A', 'B', 'D', 90);
  d.degrees('B', 'C', 'D', 90);
  d.ordered('A', 'E', 'C');
  d.ordered('B', 'E', 'D');
  d.ordered('A', 'F', 'D');
  expect(d.length('A', 'F') / d.length('F', 'D')).toBeCloseTo(
    d.length('C', 'E') / d.length('E', 'A'),
    8,
  );
  d.onCircle('ω', 'D', 'F', 'K', 'L');
  expect(2 * d.circle('ω').radius).toBeCloseTo(d.length('D', 'F'), 8);
  d.onCircle('u', 'A', 'B', 'F', 'K');
  d.collinear('E', 'F', 'L');
  d.midpoint('M', 'C', 'E');
  d.onLine('kl', 'K');
  d.onLine('kl', 'L');
});

check('igo-2021-i4', (d) => {
  d.acute('A', 'B', 'C');
  d.smaller('A', 'B', 'A', 'C');
  d.smaller('A', 'C', 'B', 'C');
  d.incenter('I', 'A', 'B', 'C');
  d.onCircle('Γ', 'A', 'B', 'C', 'M', 'T');
  d.ordered('A', 'I', 'M');
  d.midpoint('N', 'B', 'C');
  d.perpendicular('I', 'N', 'M', 'T');
  d.collinear('T', 'B', 'P');
  d.collinear('T', 'C', 'Q');
  d.collinear('P', 'I', 'Q');
  d.perpendicular('A', 'I', 'P', 'Q');
});

check('igo-2021-i5', (d) => {
  d.convex(['A', 'B', 'C', 'D', 'E']);
  d.ordered('C', 'X', 'D');
  d.ordered('A', 'K', 'X');
  d.ordered('A', 'L', 'X');
  d.equal('A', 'B', 'B', 'K');
  d.equal('A', 'E', 'E', 'L');
  d.onCircle('u', 'C', 'X', 'K', 'Y');
  d.onCircle('v', 'D', 'X', 'L', 'Y');
  d.onLine('xy', 'X');
  d.onLine('xy', 'Y');
});

check('igo-2021-a1', (d) => {
  d.acute('A', 'B', 'C');
  d.onCircle('ω', 'A', 'B', 'C', 'H');
  d.midpoint('D', 'A', 'C');
  d.ordered('B', 'E', 'C');
  d.perpendicular('A', 'E', 'B', 'C');
  d.collinear('A', 'B', 'F');
  d.collinear('D', 'E', 'F');
  expect(d.sameSide('B', 'C', 'A', 'H')).toBe(false);
  d.equalAngles('B', 'H', 'E', 'A', 'B', 'C');
});

check('igo-2021-a2', (d) => {
  d.onCircle('Γ_1', 'A', 'B', 'C', 'E');
  d.onCircle('Γ_2', 'A', 'B', 'D', 'F');
  d.ordered('C', 'A', 'D');
  d.tangent('Γ_2', 'A', 'E');
  expect(d.sameSide('B', 'D', 'F', 'A')).toBe(false);
  expect(2 * d.angle('A', 'F', 'C')).toBeCloseTo(d.angle('A', 'B', 'C'), 8);
  d.touches('Γ_2', 't');
  d.onLine('t', 'F');
  d.onLine('bd', 'B');
  d.onLine('bd', 'D');
  d.onLine('ce', 'C');
  d.onLine('ce', 'E');
});

check('igo-2021-a3', (d) => {
  d.collinear('B', 'D', 'C');
  d.collinear('A', 'E', 'C');
  d.collinear('A', 'F', 'B');
  d.perpendicular('A', 'D', 'B', 'C');
  d.perpendicular('B', 'E', 'A', 'C');
  d.perpendicular('C', 'F', 'A', 'B');
  d.orthocenter('H', 'A', 'B', 'C');
  d.collinear('E', 'F', 'P');
  d.perpendicular('H', 'P', 'E', 'F');
  d.collinear('H', 'P', 'T');
  d.collinear('H', 'P', 'L');
  d.collinear('A', 'B', 'T');
  d.collinear('A', 'C', 'L');
  d.ordered('B', 'K', 'C');
  d.equal('B', 'D', 'K', 'C');
  d.onCircle('ω', 'H', 'P');
  d.tangent('ω', 'A', 'H');
  d.onCircle('u', 'A', 'T', 'L');
  d.onCircle('u', 'W');
  d.onCircle('ω', 'W');
  d.onLine('kh', 'K');
  d.onLine('kh', 'H');
});

check('igo-2021-a5', (d) => {
  d.incenter('I', 'A', 'B', 'C');
  d.tangentSides(d.circle('w'), ['A', 'B', 'C']);
  d.onCircle('w', 'D');
  d.ordered('B', 'D', 'C');
  d.perpendicular('I', 'D', 'B', 'C');
  d.ordered('B', 'P', 'C');
  d.ordered('B', 'Q', 'C');
  d.equalAngles('P', 'A', 'B', 'B', 'C', 'A');
  d.equalAngles('Q', 'A', 'C', 'A', 'B', 'C');
  d.incenter('K', 'A', 'B', 'P');
  d.incenter('L', 'A', 'C', 'Q');
  d.equidistant('O', 'I', 'K', 'L');
  d.orthocenter('H', 'I', 'K', 'L');
  d.onLine('ad', 'A');
  d.onLine('ad', 'D');
});
