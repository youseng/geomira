import { expect, it } from 'vitest';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { evalClaim } from '@geomira/claims/eval-claim';
import { createRng } from '@geomira/num/rng';
import { ONE } from '@geomira/num/rational';
import { c, Figure, n, REGISTRY } from '../../claims/test/helpers/build';
import { knowledgeSteps } from '../src/derive';
import { drain } from '../src/ticking';
import { withFact } from '../src/confirm';
import { ask } from './inline-check';

const kinds = claimKindRegistry();
function lengths(f: Figure) {
  const k = drain(knowledgeSteps(f.doc, REGISTRY, kinds));
  return (names: string) => {
    const data = {
      kind: 'length',
      args: [...Array.from(names, (z) => ({ id: f.id(z) })), { lit: ONE }],
    };
    const w = withFact(f.doc, data);
    const checked = evalClaim(w.doc, w.id, REGISTRY);
    const d = k.explain(data);
    if (d) {
      expect(checked.value).toBe('true');
      expect(k.derives(data)).toBeDefined();
      expect(d.parents).toEqual([]);
    }
    return { d, checked };
  };
}
it('recognizes a perpendicular bisector and fixed points of a reflection', () => {
  const rng = createRng(811);
  for (let i = 0; i < 48; i++) {
    const f = new Figure()
      .point('A', -1 - rng.nextInt(10), rng.nextInt(4))
      .point('B', 1 + rng.nextInt(12), rng.nextInt(4))
      .point('C', -5, 10 + rng.nextInt(12))
      .point('D', 7, 9 + rng.nextInt(8))
      .def('l', 'line', 'C', 'D')
      .def('m', 'perp_bisector', 'A', 'B')
      .def('P', 'on', 'm', n(3))
      .def('Q', 'reflect', 'A', 'l');
    const get = lengths(f);
    for (const keys of ['APBP', 'DADQ', 'CQAC']) {
      const { d, checked } = get(keys);
      expect(checked).toEqual({ value: 'true', rung: 'exact over Q' });
      expect(d, keys).toBeDefined();
    }
  }
});
it('finds opposite sides from two collinear pairs bisected by the same point', () => {
  const rng = createRng(812);
  for (let i = 0; i < 48; i++) {
    const f = new Figure()
      .point('A', -3 - rng.nextInt(6), 0)
      .point('B', 2 + rng.nextInt(6), 0)
      .def('M', 'midpoint', 'A', 'B')
      .point('P', rng.nextInt(8), 3 + rng.nextInt(9))
      .def('w', 'circle', 'M', 'P')
      .def('Q', 'other', c('line', 'P', 'M'), 'w', 'P');
    const get = lengths(f);
    for (const keys of ['APBQ', 'BPAQ']) {
      const { d, checked } = get(keys);
      expect(checked).toEqual({ value: 'true', rung: 'exact over Q' });
      expect(d, keys).toBeDefined();
    }
  }
});
it('uses two distinct equidistant centers for the midpoint incidence, with full joins only', () => {
  const rng = createRng(813);
  for (let i = 0; i < 32; i++) {
    const f = new Figure()
      .point('A', -4 - rng.nextInt(6), 0)
      .point('B', 2 + rng.nextInt(6), 0)
      .point('C', 1, 2 + rng.nextInt(5))
      .point('D', 0, 11 + rng.nextInt(7))
      .def('O', 'circumcenter', 'A', 'B', 'C')
      .def('R', 'circumcenter', 'A', 'B', 'D')
      .def('s', 'segment', 'O', 'R');
    const m = c('midpoint', 'A', 'B');
    expect(ask(f, 'on', m, c('line', 'O', 'R'))).toBeDefined();
    expect(ask(f, 'on', m, 's')).toBeUndefined();
  }
});
it('requires all premises and a proper line of symmetry', () => {
  const f = new Figure()
    .point('A', -4, 0)
    .point('B', 4, 0)
    .point('C', 0, 5)
    .point('D', 0, 7)
    .def('M', 'midpoint', 'A', 'B')
    .def('l', 'line', 'M', 'C');
  const get = lengths(f);
  expect(get('ACBC').d).toBeUndefined();
  expect(get('ACBD').d).toBeUndefined();
  expect(ask(f, 'on', c('midpoint', 'A', 'B'), c('line', 'C', 'D'))).toBeUndefined();
});
