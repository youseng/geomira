import { expect } from 'vitest';
import { check } from './regional-geometry';

check('igo-2019-e1', (d) => {
  d.convex(['D', 'E', 'F', 'G']);
  d.perpendicular('D', 'E', 'E', 'F');
  d.parallel('E', 'F', 'G', 'D');
  d.parallel('D', 'E', 'G', 'F');
  d.ordered('D', 'A', 'G');
  d.ordered('G', 'B', 'F');
  d.ordered('E', 'C', 'F');
  d.lengthIs('D', 'E', 8);
  d.lengthIs('E', 'F', 5);
  d.lengthIs('D', 'A', 3);
  d.lengthIs('A', 'G', 2);
  d.lengthIs('G', 'B', 4);
  d.lengthIs('B', 'F', 4);
  d.lengthIs('E', 'C', 1);
  d.lengthIs('C', 'F', 4);
  d.degrees('G', 'A', 'U_1', 45);
  d.degrees('D', 'A', 'U_2', 45);
  d.degrees('G', 'B', 'U_3', 45);
  d.degrees('F', 'B', 'U_4', 45);
  d.degrees('F', 'C', 'U_5', 45);
  d.degrees('E', 'C', 'U_6', 45);
  for (const p of ['U_1', 'U_2', 'U_3', 'U_4', 'U_5', 'U_6']) d.convex(['D', 'E', 'F', 'G'], p);
});

check('igo-2019-e2', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.convex(['P', 'Q', 'R', 'D']);
  d.parallel('A', 'B', 'D', 'C');
  d.parallel('B', 'C', 'A', 'D');
  d.perpendicular('A', 'B', 'B', 'C');
  d.parallel('P', 'Q', 'D', 'R');
  d.parallel('Q', 'R', 'P', 'D');
  d.perpendicular('P', 'Q', 'Q', 'R');
  d.ordered('A', 'D', 'R');
  d.ordered('C', 'D', 'P');
  expect(d.length('A', 'B') * d.length('B', 'C')).toBeCloseTo(
    d.length('P', 'Q') * d.length('Q', 'R'),
    8,
  );
  d.midpoint('N', 'Q', 'R');
  d.midpoint('M', 'P', 'C');
  d.midpoint('T', 'A', 'B');
});

check('igo-2019-e4', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.degrees('D', 'A', 'C', 60);
  d.degrees('C', 'A', 'B', 60);
  expect(d.length('B', 'D') - d.length('A', 'C')).toBeCloseTo(d.length('A', 'B'), 8);
  d.collinear('A', 'B', 'E');
  d.collinear('C', 'D', 'E');
  expect(d.angle('A', 'D', 'B')).toBeCloseTo(2 * d.angle('B', 'E', 'C'), 8);
});

check('igo-2019-i1', (d) => {
  d.onCircle('ω_1', 'A', 'B', 'P');
  d.onCircle('ω_2', 'A', 'B', 'O_1', 'X', 'Y', 'C');
  d.equidistant('O_1', 'A', 'B', 'P');
  d.equidistant('O_2', 'A', 'B', 'O_1', 'X', 'Y', 'C');
  d.collinear('B', 'P', 'X');
  d.collinear('A', 'P', 'Y');
  d.midpoint('O_2', 'O_1', 'C');
  d.convex(['X', 'P', 'Y', 'C']);
});

check('igo-2019-i2', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.onLine('ac', 'A');
  d.onLine('ac', 'C');
  d.onLine('bd', 'B');
  d.onLine('bd', 'D');
});

check('igo-2019-i3', (d) => {
  d.onCircle('ω_1', 'P', 'P_21', 'P_31');
  d.onCircle('ω_2', 'P', 'P_12', 'P_32');
  d.onCircle('ω_3', 'P', 'P_13', 'P_23');
  d.tangent('ω_1', 'P', 'P_12');
  d.tangent('ω_2', 'P', 'P_21');
  d.tangent('ω_3', 'P', 'P_31');
  d.collinear('P', 'P_12', 'P_13');
  d.collinear('P', 'P_21', 'P_23');
  d.collinear('P', 'P_31', 'P_32');
  for (const [name, a, b] of [
    ['u', 'P_12', 'P_13'],
    ['v', 'P_21', 'P_23'],
    ['w', 'P_31', 'P_32'],
  ] as const) {
    const { p, d: normal } = d.line(name);
    const distance = (x: string) => Math.hypot(d.point(x).x - p.x, d.point(x).y - p.y);
    expect(distance(a)).toBeCloseTo(distance(b), 8);
    const ab = d.vector(a, b);
    expect(ab.x * normal.x + ab.y * normal.y).toBeCloseTo(0, 8);
  }
});

check('igo-2019-i4', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.parallel('A', 'B', 'D', 'C');
  d.parallel('B', 'C', 'A', 'D');
  d.collinear('A', 'D', 'K');
  d.equal('B', 'K', 'A', 'B');
  d.ordered('A', 'P', 'B');
  d.onCircle('u', 'A', 'P', 'D', 'X', 'Y');
  d.equal('X', 'P', 'X', 'C');
  d.equal('Y', 'P', 'Y', 'C');
  d.onCircle('v', 'A', 'B', 'K');
  d.orthocenter('H', 'A', 'X', 'Y');
});

check('igo-2019-i5', (d) => {
  d.degrees('B', 'A', 'C', 60);
  d.ordered('A', 'E', 'C');
  d.ordered('A', 'F', 'B');
  d.equalAngles('A', 'B', 'E', 'E', 'B', 'C');
  d.equalAngles('A', 'C', 'F', 'F', 'C', 'B');
  d.convex(['B', 'F', 'P', 'E']);
  d.parallel('B', 'F', 'E', 'P');
  d.parallel('B', 'E', 'F', 'P');
  d.convex(['C', 'E', 'Q', 'F']);
  d.parallel('C', 'E', 'F', 'Q');
  d.parallel('C', 'F', 'E', 'Q');
});

check('igo-2019-a1', (d) => {
  d.onCircle('ω_1', 'A', 'B', 'X', 'Z');
  d.onCircle('ω_2', 'A', 'B', 'P', 'Q');
  d.tangent('ω_1', 'A', 'C');
  d.degrees('A', 'B', 'C', 90);
  d.onLine('l', 'C');
  d.onLine('l', 'P');
  d.onLine('l', 'Q');
  d.onLine('l', 'Y');
  d.perpendicular('A', 'Y', 'P', 'Q');
  d.collinear('A', 'P', 'X');
  d.collinear('A', 'Q', 'Z');
});

check('igo-2019-a3', (d) => {
  d.onCircle('ω_1', 'A', 'X', 'Y', 'N');
  d.onCircle('ω_2', 'B', 'X', 'Y', 'M');
  d.equidistant('O_1', 'A', 'X', 'Y', 'N');
  d.equidistant('O_2', 'B', 'X', 'Y', 'M');
  d.tangent('ω_1', 'A', 'B');
  d.tangent('ω_2', 'A', 'B');
  d.tangent('ω_1', 'X', 'K');
  d.tangent('ω_2', 'X', 'L');
  d.collinear('O_1', 'O_2', 'K');
  d.collinear('O_1', 'O_2', 'L');
  d.collinear('B', 'L', 'M');
  d.collinear('A', 'K', 'N');
});

check('igo-2019-a4', (d) => {
  d.acute('A', 'B', 'C');
  d.smaller('A', 'B', 'A', 'C');
  expect(Math.abs(d.length('A', 'B') - d.length('B', 'C'))).toBeGreaterThan(1e-7);
  expect(Math.abs(d.length('A', 'C') - d.length('B', 'C'))).toBeGreaterThan(1e-7);
  d.onCircle('Γ', 'A', 'B', 'C', 'N', 'X', 'Y');
  d.midpoint('M', 'B', 'C');
  d.equal('N', 'B', 'N', 'C');
  expect(d.sameSide('B', 'C', 'A', 'N')).toBe(false);
  d.parallel('B', 'X', 'A', 'M');
  d.parallel('C', 'Y', 'A', 'M');
  d.ordered('B', 'Z', 'C');
  d.onCircle('u', 'X', 'Y', 'Z');
  d.tangent('u', 'B', 'C');
  d.onCircle('ω', 'Z', 'M', 'N', 'P', 'K');
  d.collinear('A', 'M', 'P');
  d.parallel('K', 'N', 'A', 'M');
  d.onCircle('ω_b', 'B', 'X');
  d.tangent('ω_b', 'B', 'C');
  d.onCircle('ω_c', 'C', 'Y');
  d.tangent('ω_c', 'B', 'C');
  d.onCircle('v', 'P');
  expect(d.circle('v').center).toMatchObject({ x: d.point('K').x, y: d.point('K').y });
});

check('igo-2019-a5', (d) => {
  const id = d.figure.doc.objects.find((o) => o.name === 'Δ')?.id;
  const k = id === undefined ? undefined : d.figure.evaluation.values.get(id);
  if (k?.kind !== 'conic') throw new Error('Missing parabola');
  expect(k.b * k.b - k.a * k.c).toBeCloseTo(0, 9);
  for (const q of ['A', 'B', 'C', 'V', 'L', 'R', 'S', 'T']) {
    const { x, y } = d.point(q);
    expect(
      k.a * x * x + 2 * k.b * x * y + k.c * y * y + 2 * k.d * x + 2 * k.e * y + k.f,
    ).toBeCloseTo(0, 8);
    const axis = d.vector('V', 'H'),
      ray = d.vector('V', q),
      f = d.length('V', 'H');
    // The directrix lies f behind V along the axis directed towards H.
    const fromDirectrix = f + (axis.x * ray.x + axis.y * ray.y) / f;
    expect(fromDirectrix).toBeCloseTo(d.length(q, 'H'), 8);
  }
  d.orthocenter('H', 'A', 'B', 'C');
  d.tangentSides(d.circle('w'), ['A', 'B', 'C']);
});

check('igo-2019-a2', (d) => {
  d.convex(['A', 'B', 'C', 'D', 'E', 'F', 'G']);
  // The optional fan includes a diagonal with both prescribed angles.
  for (const p of ['B', 'G']) {
    expect(d.angle(p, 'A', 'D')).toBeGreaterThan(0);
    expect(d.angle(p, 'A', 'D')).toBeLessThan(90);
  }
});
