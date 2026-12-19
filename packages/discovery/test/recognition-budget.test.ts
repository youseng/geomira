import { describe, expect, it } from 'vitest';
import { c, Figure, n } from '../../claims/test/helpers/build';
import { recognitionSteps } from '../src/recognition';
import { base, check, environment, recognize } from './recognition-helpers';

describe('base triangles (ADR-0108)', () => {
  it('starts with triangle polygons, and includes free and nested definition triples', () => {
    const f = base()
      .point('D', 2, -3)
      .def('E', 'midpoint', 'D', 'A')
      .def('F', 'midpoint', 'B', 'C')
      .def('w', 'circle', 'B', 'C', 'A')
      .def('p', 'polygon', 'B', 'E', 'D')
      .def('h', 'perp', 'F', c('line', 'A', 'D'));
    const id = (...xs: string[]) => xs.map((x) => f.id(x));
    const r = recognize(f);
    expect(r.triangles[0]).toEqual(id('B', 'D', 'E'));
    expect(r.triangles).toContainEqual(id('A', 'D', 'F'));
    expect(r.triangles).toContainEqual(id('B', 'C', 'D'));
    expect(r.triangles).toHaveLength(6);
    expect(new Set(r.triangles.map((t) => t.join(','))).size).toBe(6);
    expect(r.caps).toEqual([]);
  });

  it('does not give an inline vertex the identity of an object it depends on', () => {
    const f = base()
      .point('D', 2, -3)
      .def('p', 'polygon', c('midpoint', 'A', 'B'), 'B', 'C')
      .def('q', 'polygon', 'A', 'C', 'D');
    expect(recognize(f, { triangleLimit: 1 }).triangles).toEqual([
      [f.id('A'), f.id('C'), f.id('D')],
    ]);
  });

  it('finds triples inside larger definitions without considering unrelated constructed triples', () => {
    const f = base()
      .def('D', 'midpoint', 'A', 'B')
      .def('E', 'midpoint', 'A', 'C')
      .def('F', 'midpoint', 'B', 'C')
      .def('p', 'polygon', 'D', 'E', 'C', 'B');
    const { triangles } = recognize(f);
    expect(triangles).toContainEqual([f.id('C'), f.id('D'), f.id('E')]);
    expect(triangles).not.toContainEqual([f.id('D'), f.id('E'), f.id('F')]);
  });

  it('preserves a shared-side premise for each triangle independently', () => {
    const f = base().point('D', 2, -3).def('M', 'midpoint', 'A', 'B');
    const r = recognize(f);
    const mids = r.matches.filter((m) => m.point === f.id('M') && m.role === 'midpoint');
    expect(mids.map((m) => m.vertex).sort()).toEqual([f.id('C'), f.id('D')]);
    for (const m of mids) expect(m.byDefinition).toBe(true);
  });

  it.each([
    [0, 0],
    [2, 0],
    [2, 1e-9],
    [0, 1e-10],
  ])(
    'rejects coincident, flat and ambiguous triangles, including centroid candidates (%i,%f)',
    (x, y) => {
      const f = new Figure()
        .point('A', 0, 0)
        .point('B', 5, 0)
        .point('C', x, y)
        .def('G', 'centroid', 'A', 'B', 'C')
        .def('H', 'orthocenter', 'A', 'B', 'C');
      expect(recognize(f)).toEqual({ triangles: [], matches: [], caps: [] });
    },
  );

  it('ignores undefined objects and ideal points and never proposes a vertex as its own center', () => {
    const f = new Figure()
      .point('A', 0, 0)
      .point('B', 5, 0)
      .point('C', 0, 3)
      .def('D', 'foot', 'A', 'B', 'B')
      .def('E', 'kimberling', 'A', 'B', 'C', n(30))
      .def('H', 'orthocenter', 'C', 'B', 'A');
    const { matches, triangles } = recognize(f);
    expect(triangles).toHaveLength(1);
    expect(matches.find((m) => m.role === 'orthocenter')?.byDefinition).toBe(true);
    for (const m of matches) expect(m.point).toBe(f.id('H'));
  });
});

describe('spatial lookup and visible budgets', () => {
  it('finds a nearby point across a cell boundary, then exact evaluation rejects the offset', () => {
    const f = new Figure()
      .point('A', -3, -4)
      .point('B', -5, 1)
      .point('C', 5, -1)
      .point('M', '-1/1000000000', '-1/1000000000')
      .point('N', '-1/1000000', 0);
    const mids = recognize(f, { triangleLimit: 1 }).matches.filter((m) => m.role === 'midpoint');
    expect(mids).toHaveLength(1);
    const [m] = mids;
    if (!m) throw new Error('missing offset');
    expect(m.point).toBe(f.id('M'));
    expect(m.byDefinition).toBe(false);
    expect(check(f, m).current.value).toBe('false');
  });

  it('an enormous translation cannot visit the same hash cell repeatedly', () => {
    const x = 2 ** 44;
    const f = new Figure()
      .point('P', x, x + 7)
      .point('Q', x - 2, x)
      .point('R', x + 6, x)
      .def('X', 'midpoint', 'R', 'Q');
    const { matches } = recognize(f);
    expect(matches.filter((m) => m.byDefinition)).toHaveLength(1);
  });

  it('does not turn small but distinct offsets into identities in a figure with a remote point', () => {
    const f = new Figure()
      .point('A', 0, 0)
      .point('B', '1/100', 0)
      .point('C', 0, '1/50')
      .point('F', 1000, 0)
      .point('M', '1/100', '1/100')
      .def('P', 'divide', 'B', 'C', n('1/2'));
    const r = recognize(f, { triangleLimit: 1 });
    const mids = r.matches.filter((m) => m.role === 'midpoint');
    expect(mids.map((m) => m.point)).toEqual([f.id('P')]);
  });

  it('the triangle budget counts distinct usable triples', () => {
    const f = base().point('D', 2, -3).def('G', 'centroid', 'A', 'B', 'C');
    for (const limit of [0, 1, 2, 3, 4]) {
      const r = recognize(f, { triangleLimit: limit });
      expect(r.triangles).toHaveLength(limit);
      expect(r.caps).toHaveLength(limit === 4 ? 0 : 1);
      if (limit < 4) expect(r.caps[0]).toContain(`${String(limit)} base triangles`);
    }
  });

  it('the calculation budget counts missing and ideal results and cuts off before X(200)', () => {
    const f = base().def('Z', 'kimberling', 'A', 'B', 'C', n(200));
    for (const limit of [0, 1, 214, 215]) {
      const r = recognize(f, { centerLimit: limit });
      if (limit < 215) {
        expect(r.matches).toHaveLength(0);
        expect(r.caps[0]).toContain(`${String(limit)} of 215`);
      } else {
        expect(r.caps).toHaveLength(0);
        expect(r.matches[0]?.index).toBe(200);
      }
    }
  });

  it('stops and reports the match cap, even with many coincidences in one cell', () => {
    const f = base();
    for (let i = 0; i < 160; i++) f.point(`P_${String(i)}`, 1, 2);
    for (const limit of [0, 1, 20]) {
      const r = recognize(f, { triangleLimit: 1, matchLimit: limit });
      expect(r.matches).toHaveLength(limit);
      expect(r.caps.some((s) => s.includes(`${String(limit)} point matches`))).toBe(true);
    }
  });

  it('bounds visits to dense cells even when all the nearby points are outside tolerance', () => {
    // The incenter is (1, 1), the tolerance is 5e-9 and the offset norm is greater.
    const f = new Figure().point('A', 0, 0).point('B', 3, 0).point('C', 0, 4);
    for (let i = 0; i < 160; i++) f.point(`P_${String(i)}`, 1 + 4e-9, 1 + 4e-9);
    const r = recognize(f, { triangleLimit: 1, centerLimit: 1, matchLimit: 4 });
    expect(r.matches).toHaveLength(0);
    expect(r.caps.some((s) => s.includes('128 nearby points'))).toBe(true);
  });

  it('omits finite positions beyond the kernel input range without losing valid ones', () => {
    const f = base()
      .def('D', 'divide', 'A', 'B', n(2 ** 199))
      .def('p', 'polygon', 'A', 'C', 'D')
      .def('M', 'midpoint', 'B', 'C');
    const r = recognize(f);
    expect(r.triangles).toEqual([[f.id('A'), f.id('B'), f.id('C')]]);
    expect(r.matches.map((m) => m.point)).toEqual([f.id('M')]);
  });

  it('bounds candidate work even when every free triple is flat', () => {
    const f = new Figure();
    for (let i = 0; i < 60; i++) f.point(`P_${String(i)}`, i, i);
    const g = recognitionSteps(environment(f, { triangleLimit: 1 }));
    let steps = 0;
    for (let s = g.next(); ; s = g.next()) {
      if (s.done === true) {
        expect(s.value.triangles).toHaveLength(0);
        expect(s.value.caps[0]).toContain('triangle candidates');
        break;
      }
      steps++;
    }
    expect(steps).toBeGreaterThan(1);
    expect(steps).toBeLessThan(50);
  });

  it('yields before searching, then often throughout the center calculations', () => {
    const g = recognitionSteps(environment(base()));
    expect(g.next().done).toBe(false);
    let steps = 0;
    while (g.next().done !== true) steps++;
    expect(steps).toBeGreaterThan(20);
  });
});
