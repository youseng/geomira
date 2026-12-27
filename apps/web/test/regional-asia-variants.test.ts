/** ADR-0316. Check alternative orders and distinguish free trials from hypotheses. */
import { expect, it } from 'vitest';
import { trial } from './contest-cases';

function reading(d: ReturnType<typeof trial>, name: string) {
  const object = d.figure.doc.objects.find((o) => o.name === name);
  const value = object && d.figure.evaluation.values.get(object.id);
  if (value?.kind !== 'number') throw new Error('Missing reading ' + name);
  return value.v;
}

it('USA TSTST 2018 P3 keeps the angle condition while O moves', () => {
  const d = trial('tstst-2018-p3--angle-locus', { O: 0.15 });
  d.acute('A', 'B', 'C');
  d.convex(['A', 'B', 'C'], 'Q');
  d.equalAngles('A', 'Q', 'M', 'A', 'C', 'B');
  d.onCircle('Γ', 'A', 'B', 'C', 'T');
  for (const [l, w] of [
    ['a', 'γ'],
    ['d', 'γ'],
    ['x', 'ω'],
    ['y', 'ω'],
  ] as const) {
    d.touches(w, l);
    d.onLine(l, 'T');
  }
});

it('USA TSTST 2020 P6 keeps the three lines concurrent for changed inputs', () => {
  const d = trial('tstst-2020-p6--concurrent-family', { A: '(-2.4,4)' });
  d.convex(['A', 'B', 'C', 'D']);
  d.orthocenter('P', 'B', 'C', 'D');
  d.orthocenter('Q', 'C', 'A', 'D');
  d.orthocenter('R', 'A', 'B', 'D');
  for (const [a, b] of [
    ['A', 'P'],
    ['B', 'Q'],
    ['C', 'R'],
  ] as const)
    d.collinear(a, b, 'T');
  d.cyclic('A', 'B', 'C', 'D');
});

it('USA TSTST 2020 P6 lets D leave the concurrent family in the trial', () => {
  const name = 'tstst-2020-p6--free-point';
  expect(reading(trial(name), 'gap')).toBeCloseTo(0, 8);
  const d = trial(name, { D: '(3.2,3.5)' });
  expect(reading(d, 'gap')).toBeGreaterThan(0.001);
  expect(Math.abs(reading(d, 'p'))).toBeGreaterThan(0.1);
});

it('Vietnam TST 2018 P1 moves the interior point in (b) independently of (a)', () => {
  const d = trial('vntst-2018-p1--independent-parts', { P_2: '(-1,3.5)' });
  d.equidistant('P', 'O', "O'");
  d.cyclic("A'", "B'", "C'", 'O');
  d.convex(['D', 'E', 'F'], 'P_2');
  expect(Math.abs(d.length('P_2', 'O') - d.length('P_2', "O'"))).toBeGreaterThan(0.01);
  d.collinear('M', 'N', 'K');
});

it('China TST 2020 P2 releases D and K separately in the trial', () => {
  const name = 'chinatst-2020-p2--symmetry-trial';
  expect(reading(trial(name), 'gap')).toBeCloseTo(0, 7);
  for (const slider of ['p_1', 'p_2']) {
    const d = trial(name, { [slider]: 0.02 });
    d.ordered('B', 'D', 'A');
    d.ordered('M', 'K', 'D');
    d.equal('E', 'F', 'D', 'M');
    expect(reading(d, 'gap')).toBeGreaterThan(0.01);
  }
});

it('China TST 2024 P8 varies the angle before testing the length relation', () => {
  const id = 'chinatst-2024-p8--length-trial';
  expect(reading(trial(id), 'gap')).toBeCloseTo(0, 7);
  const d = trial(id, { O: 0.52 });
  expect(Math.abs(d.angle('A', 'C', 'B') - 45)).toBeGreaterThan(0.1);
  expect(Math.abs(reading(d, 'gap'))).toBeGreaterThan(0.001);
});

it('China TST 2021 P7 admits the opposite D with the same side sums', () => {
  const d = trial('chinatst-2021-p7--other-cut', { B: 346 });
  expect(d.sameSide('O', 'U', 'D', 'A')).toBe(false);
  expect(d.length('A', 'B') + d.length('B', 'C')).toBeCloseTo(
    d.length('A', 'D') + d.length('D', 'C'),
    8,
  );
  d.equidistant('E', 'B', 'D');
  d.onCircle('Γ', 'A', 'B', 'C', 'D', 'E', 'T');
});

it('China TST 2024 P2 distinguishes the choice of isosceles apexes', () => {
  const d = trial('chinatst-2024-p2--apex-choices', { A: '(0,0)', B: '(1,0)', C: '(16/55,72/55)' });
  d.equidistant('B', 'C_2', 'A');
  d.equidistant('A', 'B_2', 'C');
  d.equalAngles('A', 'B', 'C_2', 'C', 'A', 'B_2');
  d.collinear('C', 'C_2', 'T_2');
  d.collinear('B', 'B_2', 'T_2');
  d.degrees('A', 'T_2', 'C', 90);
});

it('CMO 2026 P2 records both independent hypotheses as P changes', () => {
  const id = 'cmo-2026-p2--trial';
  const d = trial(id, { P: '(1.22,0.05)' });
  d.ordered('B', 'K', 'C');
  d.convex(['A', 'B', 'C', 'D']);
  d.collinear('B', 'A', 'P');
  d.collinear('C', 'D', 'P');
  for (const k of ['g_1', 'g_2']) {
    expect(reading(trial(id), k)).toBeCloseTo(0, 7);
    expect(Math.abs(reading(d, k))).toBeGreaterThan(0.001);
  }
});

it('CMO 2027 P4 tests the product after changing the parallel base length', () => {
  const id = 'cmo-2027-p4--product-trial';
  expect(reading(trial(id), 'gap')).toBeCloseTo(0, 7);
  const d = trial(id, { D: 0.42 });
  d.parallel('A', 'D', 'B', 'C');
  expect(Math.abs(reading(d, 'gap'))).toBeGreaterThan(0.01);
});

it('CMO 2027 P10 keeps the same incircle for both candidate triples', () => {
  const d = trial('cmo-2027-p10--candidate-points', { B: 213 });
  d.tangentSides(d.circle('u'), ["A'", "B'", "C'"]);
  d.tangentSides(d.circle('u'), ['X', 'Y', 'Z']);
  d.smaller('O', 'P', 'O', 'Q');
  d.onCircle('ω', 'X', 'Y', 'Z');
  d.collinear('A', 'Q', 'X');
  d.collinear('B', 'Q', 'Y');
  d.collinear('C', 'Q', 'Z');
});

it('USA TSTST 2023 P8 keeps concurrence independently of equal perimeters', () => {
  const id = 'tstst-2023-p8--perimeter-trial';
  const d = trial(id, { K: '(0.5,0.3)' });
  const p = trial(id);
  for (const [a, b, c] of [
    ['A', 'B', 'C'],
    ['B', 'C', 'A'],
    ['C', 'A', 'B'],
  ] as const) {
    d.ordered(b, a + '_1', a + '_2', c);
    d.collinear(a + '_1', 'K', b + '_2');
    expect(reading(p, 'p_' + a)).toBeCloseTo(reading(p, 'p_' + b), 8);
    expect(Math.abs(reading(d, 'p_' + a) - reading(d, 'p_' + b))).toBeGreaterThan(0.01);
  }
});

it('Iran TST 2017 P16 checks each candidate power against every quartet', () => {
  const id = 'irantst-2017-p16--quartet-trial';
  expect(reading(trial(id), 'gap')).toBeCloseTo(0, 7);
  const d = trial(id, { A: '(-4.2,3)' });
  expect(reading(d, 'gap')).toBeCloseTo(7.620504, 5);
  for (const a of 'ABCD') expect(reading(d, 'g_' + a)).toBeGreaterThan(0);
});

it('Iran TST 2019 P4 displays both rotations without assuming ordinary angles select the same rays', () => {
  const d = trial('irantst-2019-p4--signed-turns', { A: '(1,2)', B: '(-3,0)', C: '(3,0)' });
  d.equalAngles('E_2', 'H', 'M', 'B', 'C', 'A');
  d.equalAngles('F', 'H', 'M', 'C', 'B', 'A');
  d.cyclic('D', 'E', 'F', 'K');
  expect(reading(d, 'r_21')).toBeCloseTo(85 / 8, 8);
});

it('Iran TST 2016 P7 can move the circle center before testing T', () => {
  const id = 'irantst-2016-p7--free-center';
  expect(reading(trial(id), 'gap')).toBeCloseTo(0, 7);
  const d = trial(id, { J: 0.22 });
  d.ordered('B', 'P', 'A');
  d.ordered('B', 'Q', 'C');
  d.onCircle('u', 'M', 'B', 'P', 'Q');
  expect(Math.abs(reading(d, 'gap'))).toBeGreaterThan(0.01);
});

it('Iran TST 2021 P11 reaches the second interval for the cosine', () => {
  const d = trial('irantst-2021-p11--other-angle', { t: 0.6, x: -0.4 });
  d.convex(['A', 'B', 'C', 'D'], 'X');
  d.perpendicular('B', 'K', 'C', 'X');
  d.perpendicular('C', 'L', 'B', 'X');
  d.collinear('K', 'L', 'O');
  d.perpendicular('K', 'L', 'A', 'D');
});

it('Iran TST 2023 P2 includes tangency on the external bisector', () => {
  const d = trial('irantst-2023-p2--other-bisector', { A: 121 });
  d.tangent('u', 'B', 'D');
  d.tangent('u', 'A', 'C');
  d.midpoint('U', 'Q', 'P');
  d.orthocenter('F', 'Q', 'E', 'P');
  d.collinear('E', 'O', 'U');
});
