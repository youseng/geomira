/** Independent measurements on the editable, generated constructions (ADR-0316). */
import { expect, it } from 'vitest';
import { trial } from './contest-cases';

function measure(d: ReturnType<typeof trial>, name: string) {
  const object = d.figure.doc.objects.find((o) => o.name === name);
  const value = object && d.figure.evaluation.values.get(object.id);
  if (value?.kind !== 'number') throw new Error('Missing ' + name);
  return value.v;
}

it.each([4, 5, 12, 32])('checks both angles and wrap-around diagonals of a %i-gon', (n) => {
  const id = 'igo-2019-a2--size-' + String(n);
  const vertex = (i: number) => 'A_' + String(((i + n) % n) + 1);
  const positions = n <= 5 ? Array.from({ length: n }, (_, i) => i) : [0, n / 2, n - 1];
  const gaps = n === 4 ? [2] : [2, n - 2];
  for (const i of positions) {
    for (const gap of gaps) {
      const start = i + 1;
      const d = trial(id, n === 4 ? { start } : { start, gap });
      const j = (i + gap) % n;
      expect(measure(d, 'i')).toBe(i + 1);
      expect(measure(d, 'j')).toBe(j + 1);
      d.onLine('d', vertex(i));
      d.onLine('d', vertex(j));
      expect(d.length('base', vertex(i))).toBeCloseTo(0, 9);
      expect(d.length('tip', vertex(j))).toBeCloseTo(0, 9);
      const a = d.angle(vertex(i - 1), vertex(i), vertex(j));
      const b = d.angle(vertex(i + 1), vertex(i), vertex(j));
      expect(measure(d, 'left')).toBeCloseTo(a, 7);
      expect(measure(d, 'right')).toBeCloseTo(b, 7);
    }
  }
});

it('rounds fractional controls to a diagonal and recomputes both angles after a vertex edit', () => {
  const d = trial('igo-2019-a2--size-8', { start: 7.6, gap: 3.5, A_4: '(-3.5, 2.5)' });
  d.convex(Array.from({ length: 8 }, (_, i) => 'A_' + String(i + 1)));
  expect(measure(d, 'i')).toBeCloseTo(8, 9);
  expect(measure(d, 'j')).toBeCloseTo(4, 9);
  expect(measure(d, 'left')).toBeCloseTo(d.angle('A_7', 'A_8', 'A_4'), 7);
  expect(measure(d, 'right')).toBeCloseTo(d.angle('A_1', 'A_8', 'A_4'), 7);
});

it.each([4, 6, 10, 24])('compares both index conventions on %i cyclic vertices', (count) => {
  const d = trial('mapmo-2025-p5--size-' + String(count), { X: '(-0.4, 0.1)' });
  const n = count / 2;
  const vertex = (i: number) => 'P_' + String((i % count) + 1);
  const vertices = Array.from({ length: count }, (_, i) => vertex(i));
  d.cyclicOrder('w', ...vertices);
  d.convex(vertices, 'X');
  const angle = (i: number) => d.angle(vertex(i), 'X', vertex(i + 1));
  const opposite = [];
  const literal = [];
  for (let i = 0; i < n; i++) {
    const sum = angle(i) + angle(i + n);
    const repeated = 2 * d.angle(vertex(i), 'X', vertex((i + 1) % n));
    expect(measure(d, 'sum_' + String(i + 1))).toBeCloseTo(sum, 7);
    expect(measure(d, 'printed_' + String(i + 1))).toBeCloseTo(repeated, 7);
    opposite.push(sum);
    literal.push(repeated);
  }
  expect(measure(d, 'bestAtX')).toBeCloseTo(Math.max(...opposite), 7);
  expect(measure(d, 'printedAtX')).toBeCloseTo(Math.max(...literal), 7);
});

it.each([1, 2, 5, 12])('measures all neighbor overlaps in a chain of %i disks', (n) => {
  const d = trial('igo-2023-a3--size-' + String(n));
  const center = (i: number) => 'A_' + String(i);
  const radius = (i: number) => measure(d, 'r_' + String(i));
  let length = 0;
  for (let i = 1; i <= n; i++) {
    const r = radius(i);
    expect(r).toBeGreaterThan(0);
    expect(r).toBeLessThanOrEqual(1);
    d.ordered('X', center(i), 'Y');
    expect(d.circle('outline_' + String(i)).radius).toBeCloseTo(r, 9);
    length += 2 * Math.PI * r;
    if (i > 1) {
      const s = radius(i - 1);
      const gap = d.length(center(i - 1), center(i));
      expect(gap).toBeLessThan(r + s);
      expect(gap).toBeGreaterThan(Math.abs(r - s));
      const cut = (x: number, y: number) =>
        2 * x * Math.acos((x * x + gap * gap - y * y) / (2 * x * gap));
      length -= cut(r, s) + cut(s, r);
    }
    if (i > 2) expect(d.length(center(i - 2), center(i))).toBeGreaterThan(2);
  }
  expect(measure(d, 'boundaryLength')).toBeCloseTo(length, 7);
  expect(measure(d, 'bound')).toBeCloseTo(4 * d.length('X', 'Y') + 8, 9);
});

it('removes a hidden disk, a duplicate and a singleton after reordering five centres', () => {
  const d = trial('igo-2023-a3--size-5', {
    A_1: 0.8,
    A_2: 0.2,
    A_3: 0.18,
    A_4: 0.8,
    A_5: 0.5,
    r_1: 0.6,
    r_2: 1,
    r_3: 0.35,
    r_4: 0.6,
    r_5: 0,
  });
  expect(measure(d, 'boundaryLength')).toBeCloseTo(3.2 * Math.PI, 8);
});
