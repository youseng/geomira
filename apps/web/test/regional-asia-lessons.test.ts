/** ADR-0316. The guided views must retain genuine controls, orders and hypotheses. */
import { expect, it } from 'vitest';
import { copies, trial } from './contest-cases';

const lessons: [string, Record<string, number>][] = [
  ['chinatst-2018-p21', { A: 1.53, D: 0.23 }],
  ['chinatst-2018-p3', { D: 0.55 }],
  ['chinatst-2020-p2', { A: 1.5 }],
  ['chinatst-2022-p20', { P: 0.41 }],
  ['chinatst-2024-p2', { C_1: 0.6 }],
  ['chinatst-2024-p22', { A: 1.21, D: 1.16 }],
  ['chinatst-2024-p6', { A: 13, P: 65, X: 33 }],
  ['chinatst-2025-p16', { B: 0.51, C: 64, E: 0.69 }],
  ['chinatst-2025-p21', { B: 1.68 }],
  ['chinatst-2026-p2', { C: 224 }],
  ['irantst-2017-p16', { D: 265, E: 210, F: 116 }],
  ['irantst-2017-p3', { O: 0.15 }],
  ['irantst-2017-p5', { P: 0.44 }],
  ['irantst-2017-p7', { C: 0.93 }],
  ['irantst-2018-p18', { E: 0.64 }],
  ['irantst-2019-p8', { C: 0.77 }],
  ['irantst-2025-p12', { X: 0.68 }],
  ['irantst-2026-p5', { P: 0.36 }],
  ['cmo-2016-p2', { J: 0.45 }],
  ['cmo-2016-p5', { X_1: -0.51, X_5: -0.4 }],
  ['vntst-2015-p5', { X_1: 0.02, X_2: 0.02, X_3: 0.02 }],
  ['vntst-2021-p3', { X_1: -0.47, X_2: 0.14, X_0: 1.8 }],
];
it.each(lessons)('walk-%s keeps its independent inputs available', (id, inputs) => {
  const d = trial('walk-' + id, inputs);
  expect(d.figure.scene.unavailable).toEqual([]);
});

it('China TST 2017 P28 rotates both chord sweeps as a unit', () => {
  const d = trial('walk-chinatst-2017-p28', { D: -8, tMove: 44 });
  d.cyclicOrder('ω', 'A', 'B', 'C', 'D');
  d.cyclicOrder('ω', 'A_2', 'B_2', 'C', 'D');
  d.equal('A', 'B', 'A_2', 'B_2');
  d.lengthIs('O', 'C', 1);
  d.perpendicular('O', 'C', 'O', 'D');
});

it.each(copies('irantst-2018-p11'))(
  '%s keeps the height independent of Q while preserving AB = AC',
  (id) => {
    const d = trial(id, { A: 0.64, Q: 0.38 });
    d.equidistant('A', 'B', 'C');
    d.ordered('B', 'Q', 'C');
    d.equidistant('A', 'P', 'Q');
    d.onCircle('w', 'P', 'T');
  },
);

it.each(copies('irantst-2020-p10'))('%s keeps AB = AC as A moves', (id) => {
  const d = trial(id, { A: 0.97 });
  d.equidistant('A', 'B', 'C');
  d.onCircle('u', 'Q', 'C', 'D', 'I');
});

it.each(['(-6,5)', '(-1,-4)'])('China TST 2019 P17 preserves the signed order at A = %s', (A) => {
  const d = trial('walk-chinatst-2019-p17', { A });
  d.midpoint('B', 'E', 'F');
  d.onCircle('ω', 'P', 'Q');
  d.equal('P', 'B', 'Q', 'C');
  d.equal('P', 'C', 'Q', 'B');
});

it('China TST 2021 P12 keeps the chosen triple on the same circle during rotation', () => {
  const d = trial('walk-chinatst-2021-p12', { C: 105 });
  d.onCircle('ω', 'A', 'B', 'C');
  d.degrees('C', 'A', 'B', 80);
  d.degrees('C', 'B', 'A', 80);
});

it('CMO 2019 P4 reconstructs the axes from the ellipse after a shape change', () => {
  const d = trial('walk-cmo-2019-p4', { X: 0.33 });
  d.midpoint('O_1', 'A', 'C');
  d.midpoint('O_1', 'B', 'D');
  d.lengthIs('O', 'O_1', 0);
  d.perpendicular('A', 'C', 'B', 'D');
  d.smaller('O', 'B', 'O', 'A');
});

it('CMO 2027 P10 keeps the exceptional tangent example exact', () => {
  const d = trial('walk-cmo-2027-p10');
  d.lengthIs('A_2', 'B_2', 9 / 4);
  d.lengthIs('B_2', 'C_2', 15 / 4);
  d.lengthIs('C_2', 'A_2', 18 / 4);
  d.collinear('S', 'B_2', 'C_2');
  d.perpendicular('O_2', 'A_2', 'A_2', 'S');
  d.lengthIs('S', 'Q_2', 0);
  d.tangentSides(d.circle('u'), ['X', 'Y', 'Z']);
});
