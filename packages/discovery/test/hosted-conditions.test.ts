/** Construction facts for isolated members of a condition on a curve (ADR-0087). */
import { begin } from '../src/find-state';
import { drawingPoints } from '../src/recognition-triangles';
import { DEFAULT_FIND_BUDGET } from '../src/types';
import { screenFigure } from '@geomira/claims/screen';
import { expect, it } from 'vitest';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { evalClaim } from '@geomira/claims/eval-claim';
import { createRng } from '@geomira/num/rng';
import { Figure, n } from '../../claims/test/helpers/build';
import { withFact } from '../src/confirm';
import { knowledgeSteps } from '../src/derive';
import { drain } from '../src/ticking';
import { REGISTRY } from './helpers';

const text = (value: string) => ({ kind: 'str' as const, value });
const kinds = claimKindRegistry();
function inspect(f: Figure) {
  const k = drain(knowledgeSteps(f.doc, REGISTRY, kinds));
  return (kind: string, ...names: string[]) => {
    const data = { kind, args: names.map((x) => ({ id: f.id(x) })) };
    const w = withFact(f.doc, data);
    const checked = evalClaim(w.doc, w.id, REGISTRY);
    const d = k.explain(data);
    if (d) {
      expect(checked.value).toBe('true');
      expect(d.parents).toEqual([]);
    }
    return { checked, d };
  };
}
function hosted(mode: string, host: string, x: number, y: number) {
  return new Figure()
    .point('A', x, y)
    .point('B', x + 6, y + 8)
    .def('s', host, 'A', 'B')
    .def(
      'path',
      'condition_path',
      text('equal/' + mode + '/all/arbitrary/primary'),
      'A',
      'B',
      n(1),
      's',
      n(mode === 'locus' ? 0 : -1),
      'A',
      'A',
      'A',
      'A',
    )
    .def('P', 'condition_member', 'path', text('choose'));
}
it('uses a defined isolated member, its exact path and its declared carrier', () => {
  const r = createRng(3814);
  for (let i = 0; i < 60; i++) {
    const f = hosted(
      i % 2 ? 'near' : 'all',
      ['segment', 'ray', 'line'][i % 3] ?? 'line',
      r.nextInt(31) - 17,
      r.nextInt(33) - 12,
    );
    const read = inspect(f);
    for (const [kind, ...args] of [
      ['equal', 'P', 'path'],
      ['on', 'P', 's'],
      ['collinear', 'P', 'A', 'B'],
    ] as const) {
      const { checked, d } = read(kind, ...args);
      expect(checked.value).toBe('true');
      expect(d, kind).toBeDefined();
    }
  }
});
it('never identifies a pending placement with a curve or treats an unhosted locus as clipped', () => {
  const f = hosted('locus', 'segment', 2, -1).def('Y', 'condition_member', 'path', n(3));
  const read = inspect(f);
  expect(read('equal', 'P', 'path').d).toBeUndefined();
  expect(read('on', 'Y', 's').checked.value).toBe('false');
  expect(read('on', 'Y', 's').d).toBeUndefined();
  expect(read('collinear', 'Y', 'A', 'B').d).toBeUndefined();
});
it('distinguishes the midpoint of the defining endpoints from a midpoint on the extension', () => {
  const r = createRng(3498);
  for (let i = 0; i < 60; i++) {
    const f = new Figure()
      .point('A', r.nextInt(12), r.nextInt(10))
      .point('P', r.nextInt(9) + 14, r.nextInt(11) + 12)
      .def('B', 'reflect', 'A', 'P')
      .def('M', 'midpoint', 'A', 'B')
      .def('X', 'reflect', 'P', 'A')
      .def('Y', 'reflect', 'X', 'A')
      .def('s', 'segment', 'A', 'B')
      .def('r', 'ray', 'A', 'B')
      .def('u', 'ray', 'A', 'X');
    const read = inspect(f);
    for (const target of ['s', 'r'])
      for (const x of ['P', 'M', 'Y']) {
        const { checked, d } = read('on', x, target);
        expect(checked).toEqual({ value: 'true', rung: 'exact over Q' });
        expect(d, x).toBeDefined();
      }
    for (const [x, l] of [
      ['X', 's'],
      ['X', 'r'],
      ['P', 'u'],
    ] as const) {
      const { checked, d } = read('on', x, l);
      expect(checked.value).toBe('false');
      expect(d).toBeUndefined();
    }
  }
});

it('searches the isolated named solution once and lists its identity with the original track', () => {
  const f = hosted('all', 'segment', 2, 1).point('other', 3, -5);
  const { doc } = f;
  const screen = screenFigure(doc, REGISTRY, 384);
  if ('reason' in screen) throw new Error(screen.reason);
  const knowledge = drain(knowledgeSteps(doc, REGISTRY, kinds, { values: screen.values }));
  const s = begin(doc, DEFAULT_FIND_BUDGET, kinds, screen, knowledge);
  const expected = ['A', 'B', 'P', 'other'].map((x) => f.id(x));
  expect(s.pools.point).toEqual(expected);
  const seen = drain(
    drawingPoints({ doc, registry: REGISTRY, kinds, screen, knowledge, ...DEFAULT_FIND_BUDGET }),
  );
  expect([...seen.keys()]).toEqual(expected);
  const match = s.construction.find((x) => x.kind === 'equal' && x.objects.includes(f.id('path')));
  expect(match?.objects).toContain(f.id('P'));
  expect(match && knowledge.explain(match)?.parents).toEqual([]);
});
