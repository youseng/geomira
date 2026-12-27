/** Independent measurements of the variable-size examples in ADR-0316. */
import { expect, it } from 'vitest';
import { CONSTRUCTIONS } from '../src/construction-variants';
import { measurements } from './regional-geometry';

function build(problem: string, size: number) {
  const id = problem + '--size-' + String(size);
  const item = CONSTRUCTIONS.find((v) => v.id === id);
  if (!item) throw new Error('No construction ' + id);
  return measurements(problem, () => item.text);
}

function at(row: readonly string[], index: number) {
  const name = row[index];
  if (!name) throw new Error('Unknown vertex ' + String(index));
  return name;
}

function names(prefix: string, n: number) {
  return Array.from({ length: n }, (_, j) => prefix + '_' + String(j + 1));
}

it.each([3, 4, 7, 12, 24])(
  'checks both regular polygons and the wrap-around edge at n = %i',
  (n) => {
    const d = build('isl-2017-g6', n);
    const a = names('A', n);
    const b = names('B', n);
    for (const row of [a, b]) {
      d.convex(row);
      for (let j = 0; j < n; j++) {
        d.equal(at(row, j), at(row, (j + 1) % n), at(row, 0), at(row, 1));
        d.degrees(at(row, j), at(row, (j + 1) % n), at(row, (j + 2) % n), 180 - 360 / n);
      }
    }
    const inside = a.map((v) => b.every((x, j) => d.side(x, at(b, (j + 1) % n), v) >= -1e-8));
    const changes = inside.filter((x, j) => x !== inside[(j + 1) % n]);
    expect(changes.length).toBeLessThanOrEqual(2);
  },
);

it.each([1, 3, 8, 16])('checks the fan of %i inscribed triangles', (n) => {
  const d = build('isl-2018-g3', n);
  const vertices = names('A', n + 2);
  d.lengthIs('O', at(vertices, 0), 1);
  d.cyclicOrder('ω', ...vertices);
  const perimeters = [];
  for (let j = 1; j <= n; j++) {
    const p = at(vertices, j),
      q = at(vertices, j + 1);
    perimeters.push(d.length('A_1', p) + d.length(p, q) + d.length(q, 'A_1'));
  }
  const least = d.figure.doc.objects.find((o) => o.name === 'least');
  const value = least && d.figure.evaluation.values.get(least.id);
  expect(value?.kind === 'number' && value.v).toBeCloseTo(Math.min(...perimeters), 7);
});

it.each([6, 7, 12, 24])('checks containment and both sums for %i disks', (n) => {
  const d = build('isl-2020-g4', n);
  const circles = names('D', n).map(d.circle);
  let distances = 0,
    radii = 0;
  for (const [j, disk] of circles.entries()) {
    const index = String(j + 1);
    const p = 'P_' + index;
    expect(d.length('C_' + index, p)).toBeLessThanOrEqual(disk.radius);
    distances += d.length('O', p);
    if (j >= 5) radii += disk.radius;
    for (const other of circles.slice(j + 1)) {
      expect(disk.radius).toBeGreaterThanOrEqual(other.radius);
      expect(
        Math.hypot(disk.center.x - other.center.x, disk.center.y - other.center.y),
      ).toBeGreaterThan(disk.radius + other.radius);
    }
  }
  for (const [name, target] of [
    ['lengths', distances],
    ['radii', radii],
  ] as const) {
    const sum = d.figure.doc.objects.find((o) => o.name === name);
    const value = sum && d.figure.evaluation.values.get(sum.id);
    expect(value?.kind === 'number' && value.v).toBeCloseTo(target, 7);
  }
  expect(distances).toBeGreaterThanOrEqual(radii);
});

it.each([3, 4, 5, 9, 24])('checks all %i unit sides and an independent unit triangle', (n) => {
  const d = build('isl-2021-g6', n);
  const vs = names('A', n);
  d.convex(vs);
  for (const [j, a] of vs.entries()) d.lengthIs(a, at(vs, (j + 1) % n), 1);
  for (const a of ['T', 'U', 'V']) {
    for (const [j, v] of vs.entries())
      expect(d.side(v, at(vs, (j + 1) % n), a)).toBeGreaterThanOrEqual(-1e-8);
  }
  d.lengthIs('T', 'U', 1);
  d.lengthIs('U', 'V', 1);
  d.lengthIs('V', 'T', 1);
});
