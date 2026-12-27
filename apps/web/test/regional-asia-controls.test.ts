/** ADR-0316. Independent measurements away from the old local slider intervals. */
import { expect, it } from 'vitest';
import { trial } from './contest-cases';

it.each([
  [107, 84.90830040880188, 1.35],
  [23, -84.90830040880188, 1.35],
  [107, 180, 2],
  [107, (360 * Math.asin(0.01 / 2)) / Math.PI, 0.01],
])('China TST 2017 P28 keeps the chord length with A at %d and sweep %d', (A, X, length) => {
  const d = trial('chinatst-2017-p28', { A, X });
  d.cyclicOrder('ω', 'A', 'B', 'C', 'D');
  d.lengthIs('A', 'B', length);
  d.ordered('A', 'P', 'C');
  d.ordered('B', 'P', 'D');
  d.equidistant('U', 'A', 'B', 'P');
  d.equidistant('V', 'B', 'C', 'P');
});

it.each([0.0005, 9])('China TST 2018 P13 permits a ray parameter of %d', (U) => {
  const d = trial('chinatst-2018-p13', { U });
  expect(d.circle('ω_2').radius / d.circle('ω_1').radius).toBeCloseTo((1 + U) ** 2, 8);
  for (const circle of ['ω_1', 'ω_2']) {
    d.tangent(circle, 'A', 'B');
    d.tangent(circle, 'X', 'Y');
  }
  expect(d.angle('A', 'O_1', 'P') + d.angle('B', 'O_2', 'Q')).toBeCloseTo(180, 8);
});

it('China TST 2022 P13 keeps the inner radius variable even for concentric circles', () => {
  for (const X of [0.007, 0.24, 0.999]) {
    const d = trial('chinatst-2022-p13', { O_2: '(-1,0)', X });
    d.lengthIs('O_1', 'O_2', 0);
    expect(d.circle('Γ_2').radius / d.circle('Γ_1').radius).toBeCloseTo(X, 8);
    d.ordered('A', 'C', 'D', 'B');
    d.onCircle('Γ_1', 'A', 'B');
    d.onCircle('Γ_2', 'C', 'D');
  }
});

it.each([0.1, 0.5, 0.9])('China TST 2023 P16 keeps all six tangencies at %d', (A) => {
  const d = trial('chinatst-2023-p16', { A });
  d.ordered('A_1', 'A', 'A_2');
  expect(d.length('A_1', 'A') / d.length('A_1', 'A_2')).toBeCloseTo(A, 8);
  d.contacts('Γ_1', 'Γ');
  d.contacts('Γ_2', 'Γ');
  d.contacts('Γ_1', 'Γ_2');
  for (const name of ['Γ', 'Γ_1', 'Γ_2']) d.tangent(name, 'A_1', 'A_2');
  d.parallel('D_1', 'D_2', 'A_1', 'A_2');
});

it.each([-0.5, 0.7])('China TST 2024 P2 keeps the marked apexes for signed input %d', (C_1) => {
  const d = trial('chinatst-2024-p2', { C_1 });
  d.equidistant('C_1', 'A', 'B');
  d.equidistant('B_1', 'A', 'C');
  d.equalAngles('A', 'C_1', 'B', 'C', 'B_1', 'A');
  expect(d.side('A', 'C_1', 'B') * d.side('C', 'B_1', 'A')).toBeGreaterThan(0);
  expect(d.side('A', 'C_1', 'B') * C_1).toBeGreaterThan(0);
  d.collinear('B', 'B_1', 'T');
  d.collinear('C', 'C_1', 'T');
});

it.each([0.52, 0.89])('CMO 2016 P2 keeps both tangent triangles at XJ/XI = %d', (J) => {
  const d = trial('cmo-2016-p2', { J });
  d.convex(['A', 'B', 'C', 'D']);
  d.ordered('X', 'J', 'I');
  expect(d.length('X', 'J') / d.length('X', 'I')).toBeCloseTo(J, 8);
  d.tangentSides(d.circle('u'), ['A', 'E', 'F']);
  d.tangentSides(d.circle('v'), ['C', 'E', 'F']);
  d.onCircle('k', 'K', 'L', 'M', 'N');
  d.onCircle('w', 'S', 'T', 'U', 'V');
});

it('Iran TST 2016 P3 keeps all sixteen side contacts beyond the old upper bound', () => {
  const d = trial('irantst-2016-p3', { T_1: 0.45, T_3: 0.91 });
  d.convex(['A', 'B', 'C', 'D']);
  const cells = { u: 'APOS', v: 'BQOP', w: 'CROQ', z: 'DSOR' };
  for (const [circle, vertices] of Object.entries(cells)) {
    const boundary = Array.from(vertices);
    d.convex(boundary);
    d.tangentSides(d.circle(circle), boundary);
  }
  d.collinear('A', 'C', 'T');
  d.collinear('P', 'Q', 'T');
  d.collinear('R', 'S', 'T');
});

it.each([0.1, 1, 2])('Iran TST 2016 P14 retains both tangencies at ratio %d', (Y_1) => {
  const d = trial('irantst-2016-p14', { Y_1 });
  d.ordered('A', 'X', 'B');
  d.ordered('A', 'Y', 'C');
  d.touches('u', 'l');
  d.contacts('u', 'v');
});

it.each([0.1, 0.49, 0.51, 0.61])(
  'Iran TST 2022 P3 checks both circle cuts at sin(C/2) = %d',
  (x) => {
    const d = trial('irantst-2022-p3', { Y: (x * (1 + Math.sqrt(5))) / 2 });
    expect(Math.sin((d.angle('A', 'C', 'B') * Math.PI) / 360)).toBeCloseTo(x, 8);
    d.tangent('v', 'D', 'E');
    d.onCircle('v', 'Z');
    d.onCircle('w', 'E', 'D', 'K', 'T');
    d.onCircle('u', 'X', 'Z', 'E', 'K');
    expect(d.length('E', 'K')).toBeGreaterThan(0.1);
  },
);

it.each([0.75, 4])('Iran TST 2025 P7 lets the leg ratio reach %d', (C) => {
  const d = trial('irantst-2025-p7', { C });
  expect(d.length('A', 'C') / d.length('A', 'B')).toBeCloseTo(C, 8);
  d.perpendicular('A', 'B', 'A', 'C');
  d.ordered('A', 'P', 'M');
  d.onCircle('u', 'B', 'P', 'Q', 'F');
  d.equidistant('O', 'C', 'F', 'T');
  d.collinear('B', 'Q', 'O');
});

it.each([0, 1])('USA TSTST 2019 P5 allows closed side endpoints at %d', (E) => {
  const d = trial('tstst-2019-p5', { E });
  if (E === 0) d.lengthIs('E', 'B', 0);
  else d.lengthIs('F', 'C', 0);
  d.ordered('E', 'H', 'F');
  d.equidistant('K', 'A', 'E', 'F');
  d.onCircle('Γ', 'A', 'D', 'T');
});

it.each([0.1, 0.99])('USA TSTST 2022 P2 rotates all three pairs by the same fraction %d', (X) => {
  const d = trial('tstst-2022-p2', { A: '(-0.5,-4.5)', X });
  const theta = 22.5 * X;
  for (const [a, b, c] of [
    ['A', 'B', 'C'],
    ['B', 'C', 'A'],
    ['C', 'A', 'B'],
  ] as const) {
    const s = 'S_' + a,
      t = 'T_' + a,
      p = 'P_' + a,
      q = 'Q_' + a;
    d.ordered(b, s, t, c);
    d.degrees(b, a, s, theta);
    d.degrees(t, a, c, theta);
    d.perpendicular(b, p, a, s);
    d.perpendicular(c, q, a, t);
    d.equidistant('K', p, q);
  }
});

it.each([0.1, 0.93])('Vietnam TST 2022 P3 covers both angle ranges at fraction %d', (X) => {
  const d = trial('vntst-2022-p3', { D: '(-11,-13.5)', X });
  d.convex(['I', 'A', 'B'], 'G');
  const alpha = d.angle('I', 'A', 'G');
  d.degrees('I', 'B', 'G', alpha);
  const exclusion = 45 - d.angle('A', 'I', 'B') / 4;
  expect(Math.sign(alpha - exclusion)).toBe(X < 0.5 ? -1 : 1);
  d.collinear('I', 'H', 'L');
  d.collinear('E', 'M', 'T');
  d.collinear('F', 'N', 'T');
  d.collinear('P', 'Q', 'T');
});
