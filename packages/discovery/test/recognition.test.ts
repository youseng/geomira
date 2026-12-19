/** ADR-0108. Search by position and check the proposed claim independently of the lookup. */
import { describe, expect, it } from 'vitest';
import { constructionKey } from '@geomira/kernel/construction-key';
import { createRng } from '@geomira/num/rng';
import { c, Figure, n, onArc } from '../../claims/test/helpers/build';
import { lawCount } from '../../claims/test/helpers/laws';
import type { PointRole, Recognition } from '../src/types';
import { base, check, environment, recognize } from './recognition-helpers';
import { drain } from '../src/ticking';
import { recognitionSteps } from '../src/recognition';

const triples = [
  ['A', 'B', 'C'],
  ['B', 'C', 'A'],
  ['C', 'A', 'B'],
] as const;
const classical: readonly PointRole[] = [
  'incenter',
  'centroid',
  'circumcenter',
  'orthocenter',
  'ninepoint_center',
  'symmedian_point',
];

/** None of the expected equalities is an object's own definition. */
function constructed(f: Figure): Figure {
  const altitude = (p: string, b: string, d: string) => c('perp', p, c('line', b, d));
  const median = (p: string, b: string, d: string) => c('line', p, c('midpoint', b, d));
  f.def('P', 'intersect', altitude('A', 'B', 'C'), altitude('B', 'C', 'A'))
    .def('Q', 'center', c('circumcircle', 'C', 'B', 'A'))
    .def('R', 'intersect', median('A', 'B', 'C'), median('B', 'C', 'A'))
    .def('S', 'midpoint', 'P', 'Q')
    .def('T', 'intersect', c('bisector', 'B', 'A', 'C'), c('bisector', 'A', 'B', 'C'))
    .def('U', 'intersect', c('symmedian', 'A', 'B', 'C'), c('symmedian', 'B', 'C', 'A'))
    .def('V', 'reflect', 'P', 'Q')
    .def('e', 'line', 'P', 'Q')
    .def(
      'W',
      'intersect',
      c('reflect', 'e', c('line', 'B', 'C')),
      c('reflect', 'e', c('line', 'C', 'A')),
    );
  for (const [a, b, d] of triples) {
    f.def(`E_${a}`, 'center', c('excircle', a, d, b))
      .def(`F_${a}`, 'intersect', altitude(a, b, d), c('line', b, d))
      .def(`M_${a}`, 'divide', d, b, n('1/2'))
      .def(`L_${a}`, 'other', c('bisector', b, a, d), c('circumcircle', a, d, b), a)
      .def(`J_${a}`, 'reflect', `L_${a}`, 'Q');
  }
  return f;
}

function expected(f: Figure) {
  const names = ['T', 'R', 'Q', 'P', 'S', 'U'];
  const wanted: Pick<Recognition, 'point' | 'role' | 'index' | 'vertex'>[] = [
    { point: f.id('W'), role: 'kimberling', index: 110 },
    { point: f.id('V'), role: 'kimberling', index: 20 },
  ];
  for (const [i, role] of classical.entries()) wanted.push({ point: f.id(names[i] ?? ''), role });
  for (const [a] of triples) {
    const vertex = f.id(a);
    wanted.push(
      { point: f.id(`E_${a}`), role: 'excenter', vertex },
      { point: f.id(`F_${a}`), role: 'foot', vertex },
      { point: f.id(`M_${a}`), role: 'midpoint', vertex },
      { point: f.id(`L_${a}`), role: 'arc_midpoint', vertex },
      { point: f.id(`J_${a}`), role: 'arc_midpoint_other', vertex },
    );
  }
  return wanted;
}

function independent(f: Figure) {
  const found = recognize(f, { triangleLimit: 1 });
  const abc = ['A', 'B', 'C'].map((x) => f.id(x));
  expect(found.triangles).toEqual([abc]);
  return expected(f).map((w) => {
    const matches = found.matches.filter(
      (m) =>
        m.point === w.point && m.role === w.role && m.vertex === w.vertex && m.index === w.index,
    );
    expect(matches, JSON.stringify(w)).toHaveLength(1);
    const [m] = matches;
    if (!m) throw new Error('missing recognition');
    expect(m.byDefinition).toBe(false);
    return m;
  });
}

describe('position and the actual equality (ADR-0108)', () => {
  it('the local test confirms all roles, including both arc branches, X(20) and X(110)', () => {
    const f = constructed(base());
    for (const m of independent(f)) {
      const { current, verdict } = check(f, m);
      expect(current.value, m.role).toBe('true');
      expect(verdict.kind, m.role).toBe('holds');
      if (m.role === 'orthocenter') expect(verdict.rungs['exact over Q']).toBe(12);
      if (m.index === 110) expect(verdict.rungs.numeric).toBe(12);
    }
  });

  it('recognizes independent constructions across scalene triangles and their reflections', () => {
    const rng = createRng(73);
    for (let i = 0; i < lawCount(24); i++) {
      const x = rng.uniform(-3, -1);
      const y = rng.uniform(3, 10);
      const f = constructed(
        new Figure()
          .point('A', x, i % 2 === 0 ? y : -y)
          .point('B', -5, 0)
          .point('C', 7, 0),
      );
      const all = independent(f);
      const m = all[i % all.length];
      if (!m) throw new Error('empty recognition');
      expect(check(f, m).verdict.kind, m.role).toBe('holds');
    }
  }, 30_000);

  it('does not consult names, claims, assumptions or presentation', () => {
    const f = constructed(base());
    const first = recognize(f);
    f.claim('equal', 'P', 'Q');
    f.assume('acute', 'A', 'B', 'C');
    f.doc = {
      ...f.doc,
      objects: f.doc.objects.map((o, i) => ({
        ...o,
        name: `X_${String(i)}`,
        style: { ...o.style, hidden: true },
      })),
    };
    expect(recognize(f)).toEqual(first);
  });
});

describe('a definition is a structural key, independent of positional coincidence', () => {
  it('uses registry symmetries and keeps common names for the first six indices', () => {
    const f = base();
    for (const [i, role] of classical.entries()) {
      f.def(`X_${String(i)}`, 'kimberling', 'C', 'A', 'B', n(i + 1));
      f.def(`Y_${String(i)}`, role, 'B', 'C', 'A');
    }
    f.def('M', 'midpoint', 'C', 'B')
      .def('F', 'foot', 'A', 'C', 'B')
      .def('E', 'excenter', 'A', 'C', 'B')
      .def(
        'L',
        'intersect',
        c('circumcircle', 'A', 'B', 'C'),
        c('perp_bisector', 'B', 'C'),
        onArc('B', 'C', 'A', true),
      );
    const { matches } = recognize(f);
    for (const point of f.doc.objects.slice(3)) {
      const mine = matches.filter((m) => m.point === point.id);
      expect(mine, point.name).toHaveLength(1);
      const [m] = mine;
      if (!m) throw new Error(point.name);
      expect(m.byDefinition).toBe(true);
      expect(constructionKey(m.expression, f.registry)).toBe(
        constructionKey(point.def, f.registry),
      );
      const i = Number(point.name.split('_')[1]);
      if (Number.isInteger(i)) expect(m.role).toBe(classical[i]);
    }
  });

  it('matches each finite indexed definition through X(200), omitting ideal X(30)', () => {
    const f = base();
    for (let i = 1; i <= 200; i++) f.def(`Z_${String(i)}`, 'kimberling', 'C', 'A', 'B', n(i));
    const env = environment(f);
    const { matches, caps } = drain(recognitionSteps(env));
    expect(caps).toEqual([]);
    expect(env.screen.values.get(f.id('Z_30'))?.kind).toBe('ideal_point');
    for (let i = 1; i <= 200; i++) {
      const id = f.id(`Z_${String(i)}`);
      const mine = matches.filter((m) => m.point === id && m.byDefinition);
      if (env.screen.values.get(id)?.kind === 'point') {
        expect(mine, String(i)).toHaveLength(1);
        expect(mine[0]?.role).toBe(classical[i - 1] ?? 'kimberling');
        if (i > 6) expect(mine[0]?.index).toBe(i);
      } else expect(mine).toEqual([]);
    }
  });

  it('a free coincidence with the centroid still needs the local test', () => {
    const f = base().point('G', 1, 2);
    const m = recognize(f).matches.find((x) => x.role === 'centroid' && x.point === f.id('G'));
    if (!m) throw new Error('missing coincidence');
    expect(m.byDefinition).toBe(false);
    const { current, verdict } = check(f, m);
    expect(current.value).toBe('true');
    expect(verdict.kind).toBe('false');
  });
});
