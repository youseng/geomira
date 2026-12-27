/** ADR-0316. Check the last-to-first transition and edit a real input in each family. */
import { expect, it } from 'vitest';
import { CONSTRUCTIONS } from '../src/construction-variants';
import { scalar, measured } from './imo-controls';
import { measurements } from './regional-geometry';

function sample(id: string, n: number, edit: (s: string) => string = (s) => s) {
  const choice = CONSTRUCTIONS.find((v) => v.id === id + '--size-' + String(n));
  if (!choice) throw new Error('Missing ' + id + ' ' + String(n));
  return measurements(id, () => edit(choice.text));
}

function names(n: number) {
  return Array.from({ length: n }, (_, j) => 'A_' + String(j + 1));
}

it('offers only admissible counts and leaves explicit examples separate', () => {
  for (const v of CONSTRUCTIONS) {
    const count = v.id.split('--size-')[1];
    if (!count) continue;
    const n = Number(count);
    if (v.problem === 'imo-1973-p1') {
      expect(n % 2).toBe(1);
      expect([3, 5]).not.toContain(n);
    }
    if (v.problem === 'isl-2009-g5') {
      expect(n % 2).toBe(0);
      expect([6, 8]).not.toContain(n);
    }
  }
});

it.each([3, 4, 9, 16])(
  'checks closure independently of the final side length for %i angles',
  (n) => {
    const id = 'imo-1963-p3';
    const a = sample(id, n);
    expect(scalar(a, 'gap')).toBeCloseTo(0, 8);
    const d = sample(id, n, (s) => s.replace('r_2 = param(0, 1, 1)', 'r_2 = param(0, 1, 0.8)'));
    expect(scalar(d, 'gap')).toBeCloseTo(0.2 * d.length('A_1', 'A_2'), 7);
    d.degrees('A_1', 'A_2', 'A_3', 180 - 360 / n);
    d.lengthIs('A_' + String(n), 'A_' + String(n + 1), 0.8 * d.length('A_1', 'A_2'));
  },
);

it.each([1, 7, 11])('preserves unit lengths and the actual sum for %i vectors', (n) => {
  const d = sample('imo-1973-p1', n, (s) =>
    s.replace(/^P_1 = on\(k, [^)]+\)/mu, 'P_1 = on(k, 177)'),
  );
  let x = 0,
    y = 0;
  for (let j = 1; j <= n; j++) {
    const p = 'P_' + String(j);
    d.lengthIs('O', p, 1);
    const v = d.vector('O', p);
    expect(v.y).toBeGreaterThan(0);
    x += v.x;
    y += v.y;
  }
  expect(scalar(d, 'magnitude')).toBeCloseTo(Math.hypot(x, y), 8);
});

it.each([4, 7, 12, 20])('counts each diagonal exactly once at %i vertices', (n) => {
  const d = sample('imo-1984-p5', n);
  const points = names(n);
  d.convex(points);
  let perimeter = 0,
    diagonals = 0;
  for (const [i, a] of points.entries())
    for (const [j, b] of points.entries())
      if (i < j) {
        if (j - i === 1 || j - i === n - 1) perimeter += d.length(a, b);
        else diagonals += d.length(a, b);
      }
  expect(scalar(d, 'p')).toBeCloseTo(perimeter, 7);
  expect(scalar(d, 'd')).toBeCloseTo(diagonals, 7);
  expect(scalar(d, 'value')).toBeCloseTo((2 * diagonals) / perimeter, 7);
  expect(scalar(d, 'upper')).toBe(Math.floor(n / 2) * Math.floor((n + 1) / 2) - 2);
  expect(scalar(d, 'lower')).toBe(n - 3);
});

it.each(['imo-2006-p6', 'isl-2006-g10'])(
  'selects the actual apex independently on each side in %s',
  (id) => {
    for (const n of [3, 6, 11]) {
      const d = sample(id, n);
      const points = names(n);
      d.convex(points);
      let sum = 0;
      for (const [i, a] of points.entries()) {
        const b = points[(i + 1) % n] ?? '';
        const expected = Math.max(...points.map((p) => Math.abs(d.side(a, b, p))));
        const u = measured(d, 'u_' + String(i + 1));
        if (u.kind !== 'polygon' || !u.pts[2]) throw new Error('Missing triangle');
        const v = d.vector(a, b),
          p = d.point(a),
          q = u.pts[2];
        expect(Math.abs(v.x * (q.y - p.y) - v.y * (q.x - p.x))).toBeCloseTo(expected, 7);
        sum += expected / 2;
      }
      expect(scalar(d, 'total')).toBeCloseTo(sum, 7);
    }
  },
);

it.each([4, 10, 16])('keeps the supports tight for a polygon of %i vertices', (n) => {
  const d = sample('isl-2009-g5', n);
  const vertices = names(n);
  d.convex(vertices, 'O');
  const frame = ['W', 'X', 'Y', 'Z'];
  d.convex(frame, 'O');
  for (const [i, a] of frame.entries()) {
    const b = frame[(i + 1) % 4] ?? '';
    const gaps = vertices.map((p) => d.side(a, b, p) * Math.sign(d.side(a, b, 'O')));
    expect(Math.min(...gaps)).toBeCloseTo(0, 7);
  }
  expect(scalar(d, 'quotient')).toBeLessThanOrEqual(Math.SQRT2);
});

it.each([3, 6, 11, 16])('compares all %i consecutive projection and glider pairs', (n) => {
  const d = sample('isl-2010-g3', n, (s) =>
    s.replace(/^X_1 = on\(segment\(A_1, A_2\), [^)]+\)/mu, 'X_1 = on(segment(A_1, A_2), 0.76)'),
  );
  const vertices = names(n);
  d.convex(vertices, 'P');
  let max = 0;
  for (const [i, a] of vertices.entries()) {
    const b = vertices[(i + 1) % n] ?? '',
      j = String(i + 1),
      k = String(((i + 1) % n) + 1);
    d.ordered(a, 'P_' + j, b);
    d.perpendicular(a, b, 'P', 'P_' + j);
    d.ordered(a, 'X_' + j, b);
    max = Math.max(max, d.length('X_' + j, 'X_' + k) / d.length('P_' + j, 'P_' + k));
  }
  expect(scalar(d, 'maximum')).toBeCloseTo(max, 7);
});
