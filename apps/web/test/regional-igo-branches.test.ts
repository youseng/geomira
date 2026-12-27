/** ADR-0316. The side, contact and cyclicity hypotheses are separate from the goal. */
import { expect, it } from 'vitest';
import { currentClaims } from '../src/claim-current';
import { copies, trial } from './contest-cases';
import { registry } from './helpers';

const checks = (d: ReturnType<typeof trial>) =>
  [...currentClaims(d.figure.doc, registry).values()].map((c) => c.value);

it('allows an independent fourth area test before checking the parallels', () => {
  const id = 'igo-2015-e4--trial';
  for (const N of [0.33, 0.375, 0.42]) {
    const d = trial(id, { N });
    const area = d.length('B', 'M') * d.length('B', 'N');
    expect(d.length('C', 'N') * d.length('C', 'P')).toBeCloseTo(area, 8);
    expect(d.length('D', 'P') * d.length('D', 'Q')).toBeCloseTo(area, 8);
    expect(checks(d)).toEqual(Array<string>(3).fill(N === 0.375 ? 'true' : 'false'));
  }
});

it('preserves all twelve signed intercepts in non-equilateral trials', () => {
  const d = trial('igo-2015-a4--trial', { A: '(-0.1, 4.8)' });
  for (const [a, b, c] of [
    ['A', 'B', 'C'],
    ['B', 'C', 'A'],
    ['C', 'A', 'B'],
  ] as const) {
    d.ordered(a + '_2', a, a + '_1');
    d.ordered(a + '_4', a, a + '_3');
    d.collinear(a, c, a + '_1');
    d.collinear(a, b, a + '_3');
    d.equidistant(a, b, a + '_1', a + '_2');
    d.equidistant(a, c, a + '_3', a + '_4');
  }
});

it('retains both positions of K on the line AC', () => {
  for (const outside of [false, true]) {
    const d = trial(outside ? 'igo-2016-e4--exterior' : 'igo-2016-e4');
    if (outside) d.ordered('K', 'A', 'C');
    else d.ordered('A', 'K', 'C');
    d.degrees('A', 'B', 'C', outside ? 30 : 54);
    d.equidistant('K', 'B', 'C');
    d.equidistant('L', 'B', 'K');
    d.ordered('A', 'L', 'B');
    d.equalAngles('A', 'C', 'L', 'L', 'C', 'B');
  }
});

it('tests both circle contacts before and after moving a vertex', () => {
  const id = 'igo-2016-a3';
  const d = trial(id);
  expect(checks(d)).toEqual(['true', 'true']);
  d.contacts('u', 'v');
  const changed = trial(id, { C: '(1.4, 3.2)' });
  changed.convex(['A', 'B', 'C', 'D']);
  changed.collinear('P', 'A', 'D');
  changed.collinear('P', 'B', 'C');
  expect(checks(changed)).toEqual(['false', 'false']);
  const other = trial(id + '--contact');
  other.contacts('u', 'v');
  other.contacts('w', 'z');
});

it('lets the fourth contact move off the cyclic configuration', () => {
  const id = 'igo-2018-a4--trial';
  expect(checks(trial(id))).toEqual(['true', 'true']);
  const d = trial(id, { W: -28 });
  d.convex(['A', 'B', 'C', 'D']);
  d.tangentSides(d.circle('u'), ['A', 'B', 'C', 'D']);
  d.ordered('C', 'M', 'D');
  expect(checks(d)).toEqual(['false', 'false']);
});

it.each([...copies('igo-2019-a3'), 'igo-2019-a3--other'])(
  'uses a free common point and the selected tangent in %s',
  (id) => {
    for (const x of [0, -0.6, 1]) {
      const d = trial(id, { X: '(' + String(x) + ', 2.72)' });
      d.onCircle('ω_1', 'X', 'Y', 'A', 'N');
      d.onCircle('ω_2', 'X', 'Y', 'B', 'M');
      d.tangent('ω_1', 'A', 'B');
      d.tangent('ω_2', 'A', 'B');
      expect(d.sameSide('O_1', 'O_2', 'A', 'X')).toBe(id.endsWith('--other'));
      d.collinear('O_1', 'K', 'L');
      d.collinear('B', 'L', 'M');
      d.collinear('A', 'K', 'N');
      if (x === 0) d.equidistant('X', 'O_1', 'O_2');
    }
  },
);

it('permits LN to be the only diagonal parallel to a side', () => {
  const d = trial('igo-2021-e2--other', { M: 0.42 });
  d.parallel('L', 'N', 'A', 'B');
  expect(Math.abs(d.point('K').x - d.point('M').x)).toBeGreaterThan(0.5);
  const twiceArea = Math.abs(d.side('K', 'L', 'M') + d.side('K', 'M', 'N'));
  expect(twiceArea).toBeCloseTo(d.length('A', 'B') ** 2, 8);
});

it('tests cyclicity for both choices of upper semicircles', () => {
  for (const same of [false, true]) {
    const id = same ? 'igo-2021-e3--same' : 'igo-2021-e3--trial';
    const d = trial(id);
    d.convex(['X', 'Y', 'Z', 'T']);
    d.onCircle('g', 'T');
    d.ordered('P', 'B', "P'");
    d.ordered('Q', 'B', "Q'");
    d.onCircle('u', "P'");
    d.onCircle(same ? 'u' : 'v', "Q'");
    d.degrees('P', 'B', 'Q', same ? 60 : 120);
    expect(checks(trial(id, { Q: same ? 298 : 216 }))).toEqual(['false']);
  }
});

it('starts from cyclicity and recovers both area expressions independently', () => {
  for (const t of [-0.97, -0.5, 0, 0.5, 0.97]) {
    const d = trial('igo-2023-a2--cyclic', { t });
    d.onCircle('u', 'M', 'X', 'I', 'Y');
    d.onCircle('ω', 'M');
    expect(d.sameSide('B', 'C', 'M', 'A')).toBe(true);
    d.incenter('I', 'A', 'B', 'C');
    d.ordered('A', 'X', 'C');
    d.ordered('A', 'Y', 'B');
    const one = d.side('M', 'B', 'I') + d.side('M', 'I', 'C');
    const two = d.side('B', 'C', 'X') + d.side('B', 'X', 'I') + d.side('B', 'I', 'Y');
    expect(Math.abs(one)).toBeCloseTo(Math.abs(two), 8);
  }
});

it('also permits intersections beyond R and Q on the supporting lines', () => {
  const d = trial('igo-2025-a4--lines', { S: 1.2 });
  d.ordered('P', 'R', 'S');
  d.ordered('P', 'Q', 'T');
  d.perpendicular('A', 'P', 'S', 'T');
  expect(checks(d)).toEqual(['true']);
});

it('constructs both convex roots without squaring the length condition', () => {
  for (const [β, C] of [
    [20, '(7, 6.5)'],
    [14, '(5, 9)'],
  ] as const) {
    const near = trial('igo-2025-i4--near', { C, β });
    const far = trial('igo-2025-i4', { C, β });
    expect(near.length('B', 'D')).toBeLessThan(far.length('B', 'D'));
    for (const d of [near, far, trial('walk-igo-2025-i4', { C, β })]) {
      d.convex(['A', 'B', 'C', 'Y', 'X', 'D']);
      d.degrees('A', 'C', 'Y', 90);
      d.degrees('B', 'D', 'X', 90);
      d.degrees('A', 'B', 'D', 2 * β);
      d.degrees('D', 'B', 'X', β);
      d.degrees('B', 'A', 'C', 2 * d.angle('C', 'A', 'Y'));
      expect(d.length('X', 'Y')).toBeCloseTo(d.length('D', 'X') + d.length('C', 'Y'), 8);
    }
  }
});
