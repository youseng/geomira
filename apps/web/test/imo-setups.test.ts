import { expect, it } from 'vitest';
import { diagram, nextInCycle, reopen } from './imo-geometry';

it('2015 P1 · the two distance tests use the same triple', () => {
  const f = diagram('IMO 2015 P1');
  f.equidistant('C', 'A', 'B');
  f.equidistant('P', 'A', 'B', 'C');
});

it('2016 P3 · a convex cyclic lattice polygon with the indicated odd divisor', () => {
  const f = diagram('IMO 2016 P3');
  const vertices = ['A_1', 'A_2', 'A_3', 'A_4', 'A_5', 'A_6'];
  f.convex(vertices);
  f.cyclicOrder('g', ...vertices);
  for (const [i, a] of vertices.entries()) {
    expect(Number.isInteger(f.point(a).x)).toBe(true);
    expect(Number.isInteger(f.point(a).y)).toBe(true);
    const b = nextInCycle(vertices, i);
    const { x, y } = f.vector(a, b);
    expect((x * x + y * y) % 5).toBe(0);
  }
});

it('2016 P6 · each pair meets strictly inside both segments, with ten different crossings', () => {
  const f = diagram('IMO 2016 P6');
  const names = ['a', 'b', 'c', 'd', 'e'];
  const crossings: { x: number; y: number }[] = [];
  for (const [i, a] of names.entries()) {
    for (const b of names.slice(i + 1)) {
      const u = f.line(a),
        v = f.line(b);
      const x = v.p.x - u.p.x,
        y = v.p.y - u.p.y;
      const det = u.d.x * v.d.y - u.d.y * v.d.x;
      const t = (x * v.d.y - y * v.d.x) / det,
        s = (x * u.d.y - y * u.d.x) / det;
      for (const k of [t, s]) {
        expect(k).toBeGreaterThan(0);
        expect(k).toBeLessThan(1);
      }
      const p = { x: u.p.x + t * u.d.x, y: u.p.y + t * u.d.y };
      for (const q of crossings) expect(Math.hypot(p.x - q.x, p.y - q.y)).toBeGreaterThan(0.01);
      crossings.push(p);
    }
  }
  expect(crossings).toHaveLength(10);
});

it('2017 P3 · the shared start and one legal tracker report and pair of moves', () => {
  const f = diagram('IMO 2017 P3');
  expect(f.length('A_0', 'B_0')).toBe(0);
  expect(f.length('A_0', 'A_1')).toBeCloseTo(1, 9);
  expect(f.length('B_0', 'B_1')).toBeCloseTo(1, 9);
  expect(f.length('P_1', 'A_1')).toBeLessThanOrEqual(1);
});

it('2018 P4 · all 400 unoccupied sites are intersections on the board', () => {
  const f = diagram('IMO 2018 P4');
  for (let n = 1; n <= 20; n++) {
    expect(f.line('h' + String(n))).toMatchObject({
      p: { x: 1, y: n },
      d: { x: 19, y: 0 },
      lo: 0,
      hi: 1,
    });
    expect(f.line('v' + String(n))).toMatchObject({
      p: { x: n, y: 1 },
      d: { x: 0, y: 19 },
      lo: 0,
      hi: 1,
    });
  }
});

it('2020 P6 · distinct points are separated by at least a unit', () => {
  const f = diagram('IMO 2020 P6');
  const names = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'];
  for (const [i, a] of names.entries())
    for (const b of names.slice(i + 1)) expect(f.length(a, b)).toBeGreaterThanOrEqual(1);
});

it('2025 P1 · exactly the required sites for n = 5 and only the reference lines', () => {
  const fig = reopen('IMO 2025 P1');
  const f = diagram('IMO 2025 P1', fig);
  const names = fig.doc.objects.filter((o) => o.name.startsWith('P_'));
  expect(names).toHaveLength(15);
  for (let a = 1; a <= 5; a++)
    for (let b = 1; b <= 6 - a; b++)
      expect(f.point('P_' + String(a) + String(b))).toMatchObject({ x: a, y: b });
  expect(fig.scene.primitives.filter((p) => p.shape.kind === 'line')).toHaveLength(3);
});

it('2026 P3 · six distinct marks on a unit stick, three per player', () => {
  const f = diagram('IMO 2026 P3');
  expect(f.length('A', 'B')).toBeCloseTo(1, 9);
  f.ordered('A', 'L_1', 'X_1', 'L_2', 'X_2', 'X_3', 'L_3', 'B');
});

it('2026 P4 · a valid first cut before either piece has been discarded', () => {
  const f = diagram('IMO 2026 P4');
  f.ordered('B', 'P', 'C');
  f.onLine('cut', 'A');
  f.onLine('cut', 'P');
  for (const angle of [f.angle('A', 'B', 'C'), f.angle('B', 'C', 'A'), f.angle('C', 'A', 'B')])
    expect(angle).not.toBeCloseTo(47, 6);
});
