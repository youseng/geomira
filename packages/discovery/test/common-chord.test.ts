/** ADR-0147. Both forms of an equal-power statement with a common chord. */
import { evalClaim } from '@geomira/claims/eval-claim';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { screenFigure } from '@geomira/claims/screen';
import { createRng } from '@geomira/num/rng';
import { expect, it } from 'vitest';
import { c, Figure, n, REGISTRY as registry } from '../../claims/test/helpers/build';
import { auxiliaryUnits } from '../src/auxiliary';
import { asFact, withFact } from '../src/confirm';
import { knowledgeSteps } from '../src/derive';
import { explain } from '../src/explain';
import { begin } from '../src/find-state';
import { ProbePool } from '../src/probe-pool';
import { drain } from '../src/ticking';
import { DEFAULT_FIND_BUDGET } from '../src/types';

const kinds = claimKindRegistry();
function scan(f: Figure) {
  const doc = f.doc;
  const screen = screenFigure(doc, registry, 444);
  if ('reason' in screen) throw Error(screen.reason);
  const k = drain(knowledgeSteps(doc, registry, kinds, { values: screen.values }));
  const s = begin(doc, DEFAULT_FIND_BUDGET, kinds, screen, k);
  return drain(auxiliaryUnits({ kind: 'find', doc, seed: 47 }, { registry }, s)).map(asFact);
}

const other = c('other', 'u', 'v', 'H');
const axis = c('radical_axis', 'u', 'v');

function example(x: number, y: number, h: number) {
  return new Figure()
    .point('A', x - 2 * h, y)
    .point('B', x + 3 * h, y)
    .point('H', x, y + 2 * h)
    .def('u', 'circle', 'A', 'H')
    .def('v', 'circle', 'B', 'H');
}

it('proposes a checked collinearity on the common chord alongside the power comparison', () => {
  const rng = createRng(14701);
  for (let i = 0; i < 24; i++) {
    const f = example(
      rng.nextInt(20),
      rng.nextInt(20),
      (i % 2 ? -1 : 1) * (1 + rng.nextInt(6)),
    ).def('P', 'foot', 'H', 'A', 'B');
    const units = scan(f);
    for (const expressions of [
      ['P', 'H', other],
      ['P', axis],
    ]) {
      const e = expressions.map((a) => f.expr(a));
      const hit = units.find((u) => JSON.stringify(u.expressions) === JSON.stringify(e));
      if (!hit) throw Error('Missing ' + JSON.stringify(e));
      const w = withFact(f.doc, hit);
      expect(evalClaim(w.doc, w.id, registry)).toEqual({ value: 'true', rung: 'exact over Q' });
    }
  }
}, 60000);

it('keeps the chord as a premise of the alternate statement, in both orders', () => {
  const rng = createRng(14702);
  for (let i = 0; i < 50; i++) {
    const x = rng.nextInt(50),
      y = rng.nextInt(50),
      h = 1 + rng.nextInt(6);
    const f = example(x, y, h)
      .point('T', x, y + 4 * h)
      .point('S', x + h, y + 4 * h);
    const pool = new ProbePool(f.doc, registry);
    const r = pool.add(f.expr(i % 2 ? axis : c('radical_axis', 'v', 'u')));
    const second = pool.add(f.expr(other));
    const kind = kinds.get('on');
    if (!kind) throw Error('on');
    const chord = {
      key: 'prior',
      kind: 'collinear',
      args: [{ id: f.id('H') }, { id: second }, { id: f.id('T') }],
    };
    for (const prior of [false, true]) {
      const k = drain(
        knowledgeSteps(pool.document(), registry, kinds, { extra: prior ? [chord] : [] }),
      );
      for (const p of ['T', 'S']) {
        const args = [{ id: f.id(p) }, { id: r }];
        const fact = asFact(pool.candidate(kind, args));
        const w = withFact(f.doc, fact);
        const d = explain(k, fact, new Map([[fact.key, args]]));
        expect(evalClaim(w.doc, w.id, registry)).toEqual({
          value: p === 'T' ? 'true' : 'false',
          rung: 'exact over Q',
        });
        if (prior && p === 'T') expect(d?.parents).toEqual(['prior']);
        else expect(d).toBeUndefined();
      }
    }
  }
}, 60000);

it('does not invent a second mark at a tangency or when already drawn', () => {
  const tangent = new Figure()
    .point('A', -2, 0)
    .point('B', 3, 0)
    .point('H', 0, 0)
    .def('u', 'circle', 'A', 'H')
    .def('v', 'circle', 'B', 'H')
    .def('P', 'on', axis, n(2));
  const marked = example(3, 7, 4).def('Q', 'other', 'u', 'v', 'H').def('P', 'foot', 'H', 'A', 'B');
  for (const f of [tangent, marked])
    expect(
      scan(f).some(
        (u) =>
          u.kind === 'collinear' &&
          u.expressions?.some((e) => e.kind === 'call' && e.tool === 'other'),
      ),
    ).toBe(false);
});
