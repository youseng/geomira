import { expect, it } from 'vitest';
import { figureOf } from '../src/figure';
import { moved } from './contest-branches';
import { registry } from './helpers';

// Each pair straddles a former distance tie. The old jump exceeded 0.9 units,
// even for the tiny change to C in CMO 2019. A symmetric goal can stay true
// while the two labels trade places, so check the named points directly.
const crossings = [
  ['chinatst-2017-p14', 'U', 'B', -1.43, 0, -1.41, 0],
  ['cmo-2019-p3', 'K', 'C', -1.882, 0.436, -1.88, 0.436],
  ['egmo-2018-p5', 'P', 'C', -0.45, 2.58, -0.43, 2.58],
  ['egmo-2020-p5', 'D', 'A', -1.23, 1.56, -1.21, 1.56],
  ['igo-2023-a5', 'R', 'B', -1.45, 3.54, -1.45, 3.56],
  ['igo-2026-a2', 'X', 'A', -2.24, 6.23, -2.22, 6.23],
  ['igo-2026-a5', 'X', 'C', 4, 0, 4.02, 0],
  ['imo-1989-p4', 'W', 'J', -3.507, 2.506, -3.505, 2.506],
  ['imo-1999-p5', 'A', 'U', -2.33, -1.32, -2.31, -1.32],
  ['imo-2002-p2', 'E', 'A', -5, 0.002, -5, -0.002],
  ['imo-2002-p2', 'F', 'A', -5, 0.002, -5, -0.002],
  ['isl-2010-g1', 'P', 'B', -2.51, 0.62, -2.49, 0.62],
  ['isl-2017-g4', 'P', 'B', 0.89, 0, 0.91, 0],
  ['isl-2019-g6', 'P', 'C', 1.38, 2.61, 1.4, 2.61],
  ['tstst-2018-p3', 'X', 'A', -3.49, -0.88, -3.49, -0.86],
  ['tstst-2018-p5', 'P', 'C', -3.998, 0, -4.002, 0],
  ['tstst-2018-p5', 'Q', 'C', -3.998, 0, -4.002, 0],
  ['tstst-2026-p6', 'X', 'T', -1.94, 2.75, -1.92, 2.75],
  ['usamo-2017-p3', 'L_1', 'B', 2.78, 2.81, 2.8, 2.81],
  ['vntst-2023-p5', 'H', 'A', -4.01, -7.8, -3.99, -7.8],
] as const;

for (const [id, name, input, x, y, u, v] of crossings) {
  it(id + ' keeps ' + name + ' on the same branch across the old distance tie', () => {
    const a = moved(id, [input, x, y]).d.point(name);
    const b = moved(id, [input, u, v]).d.point(name);
    expect(Math.hypot(a.x - b.x, a.y - b.y)).toBeLessThan(0.05);
  });
}

it('ISL 2006 G2 clips C before the trapezoid can reverse and swap the end of KL', () => {
  const id = 'isl-2006-g2';
  expect(moved(id, ['C', -4.2, 11]).goals).toEqual(['undefined']);
  const { d, goals } = moved(id, ['C', -4.2, 11], ['C', -3.9, 11]);
  expect(d.point('C').x).toBeGreaterThan(d.point('D').x);
  expect(goals).toEqual(['true']);
});

it('RMM 2021 P1 keeps all eight labels in order when L moves along its own line', () => {
  const first = moved('rmm-2021-p1').d;
  const next = moved('rmm-2021-p1', ['L', 3.5, -1.49]).d;
  next.ordered('P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W');
  for (const name of ['P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W']) {
    expect(next.point(name).x).toBeCloseTo(first.point(name).x, 8);
    expect(next.point(name).y).toBeCloseTo(first.point(name).y, 8);
  }
});

it('China TST 2022 P13 keeps A, C, D, B in order when the inner circle moves within the outer one', () => {
  const { d } = moved('chinatst-2022-p13', ['O_2', 1.5, 0.8]);
  expect(d.length('O_1', 'O_2') + d.circle('Γ_2').radius).toBeLessThan(d.circle('Γ_1').radius);
  d.ordered('A', 'C', 'D', 'B');
});

it('IGO 2017 A4 keeps both intersections even when both are closer to the same endpoint', () => {
  const { d, goals } = moved('igo-2017-a4', ['B', 3.5, 0]);
  d.ordered('A', 'B', 'C');
  expect(d.length('X', 'Y')).toBeGreaterThan(1);
  d.onCircle('ω_2', 'X', 'Y');
  expect(goals).toEqual(['true', 'true']);
});

function kind(id: string, target: string, drag: readonly [string, number, number]) {
  const { doc } = moved(id, drag);
  const obj = doc.objects.find((o) => o.name === target);
  if (!obj) throw new Error(target);
  return figureOf(doc, registry).evaluation.values.get(obj.id)?.kind;
}

it('a clipped root cannot silently take the name of its missing partner', () => {
  for (const id of ['imo-2015-p4', 'isl-2015-g2']) {
    expect(kind(id, 'D', ['A', -2.2, 2.75])).toBe('point');
    expect(kind(id, 'D', ['A', -2.3, 2.75])).toBe('undefined');
  }
  expect(kind('igo-2021-e3', 'Q', ['P', 2, 0])).toBe('point');
  expect(kind('igo-2021-e3', 'Q', ['P', -2, 0])).toBe('undefined');
});

it('IGO 2023 A5 retains the internal bisector and the second ratio point on both sides', () => {
  for (const drag of [
    ['A', -1.7, 7.6],
    ['A', 2, 8],
    ['C', 5, 1],
  ] as const) {
    const { d, goals } = moved('igo-2023-a5', drag);
    d.ordered('B', 'D', 'C');
    d.ordered('P', 'D', 'K');
    expect(d.angle('B', 'P', 'K')).toBeCloseTo(d.angle('K', 'P', 'C'), 7);
    d.onCircle('w', 'A', 'R', 'T');
    d.onCircle('z', 'P', 'E', 'F');
    expect(d.length('P', 'D')).toBeGreaterThan(1);
    expect(goals).toEqual(['true']);
  }
});
