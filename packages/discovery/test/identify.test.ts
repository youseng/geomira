import { expect, it } from 'vitest';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { call, ref } from '@geomira/kernel/expr';
import { c as expr, Figure } from '../../claims/test/helpers/build';
import { confirmUnits, withFact } from '../src/confirm';
import { identify, knownPoints } from '../src/identify';
import { ProbePool } from '../src/probe-pool';
import { drain } from '../src/ticking';
import type { BaseTriangle, Recognition } from '../src/types';
import { REGISTRY as registry } from './helpers';

const kinds = claimKindRegistry();

function sample() {
  const f = new Figure()
    .point('A', 0, 0)
    .point('B', 6, 0)
    .point('C', 2, 4)
    .point('D', 5, 8)
    .def('M', 'midpoint', 'A', 'B')
    .def('l', 'line', 'A', 'B')
    .def('N', 'intersect', 'l', expr('perp_bisector', 'A', 'B'))
    .point('P', 3, 0);
  const [a, b, c, d] = ['A', 'B', 'C', 'D'].map((x) => f.id(x));
  if (!a || !b || !c || !d) throw new Error('vertices');
  const midpoint = (name: string, triangle: BaseTriangle): Recognition => ({
    point: f.id(name),
    expression: call('midpoint', [ref(a), ref(b)]),
    triangle,
    role: 'midpoint',
    vertex: triangle[2],
    byDefinition: name === 'M',
  });
  const matches = [
    midpoint('P', [a, b, c]),
    midpoint('M', [a, b, c]),
    midpoint('N', [a, b, c]),
    midpoint('N', [a, b, d]),
  ];
  const job = { kind: 'find' as const, doc: f.doc, seed: 30 };
  const e = { job, kinds, n: 15, env: { registry } };
  return { f, e, planned: drain(identify(e, matches)) };
}

it('only a definition supplies a premise before the local check', () => {
  const { f, planned } = sample();
  expect(knownPoints(planned, []).map((x) => x.point)).toEqual([f.id('M')]);
  expect(planned.units).toHaveLength(1);
  const [u] = planned.units;
  expect(u?.objects).toEqual([f.id('N'), f.id('A'), f.id('B')]);
  expect(u?.args).toEqual([]);
  expect(u?.expressions).toEqual([
    ref(f.id('N')),
    call('midpoint', [ref(f.id('A')), ref(f.id('B'))]),
  ]);
});

it('one tested identification can support two triangles, with the displayed parent key', () => {
  const { f, e, planned } = sample();
  const it = confirmUnits(
    { ...e, tag: () => undefined, regroup: () => [], tests: 1 },
    planned.units,
  );
  let x = it.next();
  while (!x.done) x = it.next();
  const { found, runs } = x.value;
  expect(runs).toBe(1);
  const first = found[0];
  if (!first) throw new Error('missing identification');
  expect(first).toMatchObject({
    tier: 3,
    identification: { point: f.id('N') },
    rungs: 'exact over Q, 15/15',
  });
  expect(withFact(f.doc, first).doc.claims.at(-1)?.args).toEqual(first.expressions);
  expect(knownPoints(planned, found).filter((p) => !p.byDefinition)).toMatchObject([
    { triangle: [1, 2, 3], factKey: first.key },
    { triangle: [1, 2, 4], factKey: first.key },
  ]);
});

it('probe keys respect symmetry and never leak temporary IDs', () => {
  const f = new Figure().point('A', 1, 2).point('B', 2, 5);
  const pool = new ProbePool(f.doc, registry);
  const a = ref(f.id('A')),
    b = ref(f.id('B'));
  const i = pool.add(call('midpoint', [a, b]));
  expect(pool.add(call('midpoint', [b, a]))).toBe(i);
  expect(pool.document().objects).toHaveLength(f.doc.objects.length + 1);
  const equal = kinds.get('equal');
  if (!equal) throw new Error('equal');
  const c = pool.candidate(equal, [{ id: a.id }, { id: i }]);
  expect(c.objects).toEqual([a.id, b.id]);
  expect(c.args).toHaveLength(0);
  expect(c.key).toBe(pool.candidate(equal, [{ id: i }, { id: a.id }]).key);
  expect(() => pool.add(call('point', []))).toThrow();
  expect(() => pool.candidate(equal, [{ id: -1 }])).toThrow();
});
