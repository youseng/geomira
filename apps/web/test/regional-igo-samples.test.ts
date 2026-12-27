/** ADR-0316. Check more than one sample of a quantified or existence question. */
import { expect, it } from 'vitest';
import { trial } from './contest-cases';

function scalar(d: ReturnType<typeof trial>, name: string) {
  const object = d.figure.doc.objects.find((o) => o.name === name);
  const value = object && d.figure.evaluation.values.get(object.id);
  if (value?.kind !== 'number') throw new Error('Missing number ' + name);
  return value.v;
}

it('compares the three sorted sides of all eight choices after a change of base', () => {
  const d = trial('igo-2016-a5--comparison', { Y_2: '(-3, -2)', Z_2: '(3, 1)' });
  let sample: number[] | undefined;
  for (const x of ['X_1', 'X_2']) {
    for (const y of ['Y_1', 'Y_2']) {
      for (const z of ['Z_1', 'Z_2']) {
        const sides = [d.length(x, y), d.length(y, z), d.length(x, z)].sort((a, b) => a - b);
        const scale = Math.max(...sides);
        expect(Math.abs(d.side(x, y, z))).toBeGreaterThan(0.1);
        sample ??= sides.map((v) => v / scale);
        for (const [i, length] of sides.entries()) {
          expect(length / scale).toBeCloseTo(sample[i] ?? 0, 9);
        }
      }
    }
  }
});

it('keeps the free quadrilateral available alongside a variable comparison family', () => {
  const d = trial('igo-2019-i2--comparison', { C: 0.63 });
  d.convex(['A', 'B', 'C', 'D']);
  d.perpendicular('A', 'B', 'B', 'C');
  d.equal('A', 'B', 'D', 'C');
  d.equal('B', 'C', 'A', 'D');
  d.equal('A', 'C', 'B', 'D');
  const free = trial('igo-2019-i2', { C: '(3, -2.2)' });
  expect(Math.abs(free.length('A', 'C') - free.length('B', 'D'))).toBeGreaterThan(0.1);
});

it.each([
  ['igo-2019-a2--four', 'ABCD'],
  ['igo-2019-a2', 'ABCDEFG'],
  ['igo-2019-a2--nine', 'ABCDEFGHI'],
] as const)(
  'compares each diagonal with both adjacent sides at every vertex in %s',
  (id, cycle) => {
    const d = trial(id);
    d.convex(Array.from(cycle));
    const vertex = (i: number) => cycle.charAt((i + cycle.length) % cycle.length);
    let count = 0;
    for (const [i, a] of Array.from(cycle).entries()) {
      for (let j = 2; j < cycle.length - 1; j++) {
        const b = vertex(i + j);
        const left = d.angle(vertex(i - 1), a, b);
        const right = d.angle(vertex(i + 1), a, b);
        expect(scalar(d, 'left_' + a + b)).toBeCloseTo(left, 8);
        expect(scalar(d, 'right_' + a + b)).toBeCloseTo(right, 8);
        if (left < 90 && right < 90) count++;
      }
    }
    expect(count).toBeGreaterThan(0);
  },
);

it('counts only exposed circumference, including isolated, nested and coincident disks', () => {
  const id = 'igo-2023-a3--free';
  const independent = trial(id, { r_1: 0.2, r_2: 0.25, r_3: 0.3, r_4: 0.1 });
  expect(scalar(independent, 'boundaryLength')).toBeCloseTo(2 * Math.PI * 0.85, 8);
  const coincident = trial(id, {
    A_1: 0,
    A_2: 0,
    A_3: 0,
    A_4: 0,
    r_1: 1,
    r_2: 0.4,
    r_3: 1,
    r_4: 0.9,
  });
  expect(scalar(coincident, 'boundaryLength')).toBeCloseTo(2 * Math.PI, 8);
  const nested = trial(id, {
    A_1: 0,
    A_2: 0.01,
    A_3: 0.02,
    A_4: 0.03,
    r_1: 1,
    r_2: 0.3,
    r_3: 0.25,
    r_4: 0.1,
  });
  expect(scalar(nested, 'boundaryLength')).toBeCloseTo(2 * Math.PI, 8);
  const touching = trial(id, {
    A_1: 0,
    A_2: 1 / 3,
    A_3: 0.16,
    A_4: 1,
    r_1: 1,
    r_2: 1,
    r_3: 0,
    r_4: 0.5,
  });
  expect(scalar(touching, 'boundaryLength')).toBeCloseTo(5 * Math.PI, 8);
  const chain = trial(id, { r_1: 1, r_2: 1, r_3: 1, r_4: 1 });
  const cuts = ['A_1', 'A_2', 'A_3'].map((p, i) => {
    const gap = chain.length(p, 'A_' + String(i + 2));
    expect(gap).toBeLessThan(2);
    return Math.acos(gap / 2);
  });
  const length = 8 * Math.PI - 4 * cuts.reduce((a, b) => a + b);
  expect(scalar(chain, 'boundaryLength')).toBeCloseTo(length, 8);
  const reversed = trial(id, {
    Y: '(-3, 6)',
    A_1: 7 / 8,
    A_2: 5 / 8,
    A_3: 3 / 8,
    A_4: 1 / 8,
    r_1: 1,
    r_2: 1,
    r_3: 1,
    r_4: 1,
  });
  expect(scalar(reversed, 'boundaryLength')).toBeCloseTo(length, 8);
});

it.each([
  ['mapmo-2025-p5--four', 2],
  ['mapmo-2025-p5', 3],
  ['mapmo-2025-p5--six', 3],
  ['mapmo-2025-p5--eight', 4],
] as const)('checks all opposite-edge pairs at one X in %s', (id, n) => {
  const d = trial(id, { X: '(0.45, 0.7)' });
  const name = (i: number) => 'P_' + String((i % (2 * n)) + 1);
  const vertices = Array.from({ length: 2 * n }, (_, i) => name(i));
  d.convex(vertices, 'X');
  d.cyclicOrder('w', ...vertices);
  const angle = (i: number) => d.angle(name(i), 'X', name(i + 1));
  const sums = Array.from({ length: n }, (_, i) => angle(i) + angle(i + n));
  for (const [i, sum] of sums.entries())
    expect(scalar(d, 'sum_' + String(i + 1))).toBeCloseTo(sum, 8);
  expect(scalar(d, 'bestAtX')).toBeCloseTo(Math.max(...sums), 8);
});

it('distinguishes the printed modulo n from opposing edges on the 2n-cycle', () => {
  const d = trial('mapmo-2025-p5--literal');
  for (let i = 0; i < 3; i++) {
    const a = 'P_' + String(i + 1);
    const b = 'P_' + String(((i + 1) % 3) + 1);
    expect(scalar(d, 'sum_' + String(i + 1))).toBeCloseTo(2 * d.angle(a, 'X', b), 8);
  }
});
