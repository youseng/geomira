/** Miquel's unmarked point appears once inside the fold for its triangle. */
import { expect, it } from 'vitest';
import { evalClaim } from '@geomira/claims/eval-claim';
import { createRng } from '@geomira/num/rng';
import { c, Figure, n, REGISTRY as registry } from '../../claims/test/helpers/build';
import { asFact, withFact } from '../src/confirm';
import { find } from '../src/find';
import { identifyMiquel } from '../src/miquel-other';
import { ProbePool } from '../src/probe-pool';
import { drain } from '../src/ticking';
import { abc, environment } from './triangle-library-helpers';

function example(x: number, y: number, mode = 'proper') {
  const f = new Figure().point('A', x, y).point('B', -4, 0).point('C', 5, 0);
  if (mode === 'free') f.point('D', -1, 0);
  else f.def('D', 'on', c('line', 'B', 'C'), n(mode === 'endpoint' ? 1 : '1/3'));
  return f
    .def('E', 'on', c('line', 'C', 'A'), n('2/5'))
    .def('F', 'on', c('line', 'B', 'A'), n('3/4'))
    .def('u', 'circle', 'A', 'E', 'F')
    .def('v', 'circumcircle', 'D', 'F', 'B')
    .def('z', 'circumcircle', 'C', 'D', 'E');
}

it('reports one checked incidence for the three choices of defining circles', () => {
  const f = example(-2, 7);
  const r = find({ kind: 'find', doc: f.doc, seed: 3, budget: { tests: 60, n: 10 } }, { registry });
  if (r.kind !== 'found') throw new Error(r.kind);
  const hits = r.facts.filter(
    (x) => x.expressions?.[0]?.kind === 'call' && x.expressions[0].tool === 'other',
  );
  expect(hits).toHaveLength(1);
  expect(hits[0]?.standard).toMatchObject({ name: 'Miquel point', triangle: abc(f), parents: [] });
  expect(hits[0]?.tier).toBe(4);
  expect(hits[0]?.verdict.tally.true).toBe(10);
});

function ask(f: Figure, limit = 12, flip = false) {
  const env = environment(f, []);
  const pool = new ProbePool(f.doc, registry);
  const kind = env.kinds.get('on');
  if (!kind) throw new Error('on');
  const expr = f.expr(flip ? c('other', 'v', 'u', 'F') : c('other', 'u', 'v', 'F'));
  const cand = pool.candidate(kind, [{ id: pool.add(expr) }, { id: f.id('z') }]);
  const unit = { ...cand, parts: [cand], construction: false };
  return drain(identifyMiquel({ ...env, patternLimit: limit }, [unit]));
}

it('checks the exact second intersection over random and mirrored triangles', () => {
  const rng = createRng(9812);
  let checked = 0;
  for (let i = 0; i < 72; i++) {
    const f = example(rng.nextInt(24) - 12, (i % 2 ? 1 : -1) * (5 + rng.nextInt(17)));
    const u = ask(f, 12, i % 3 === 0).units[0];
    if (!u?.standard) continue;
    const w = withFact(f.doc, asFact(u));
    expect(evalClaim(w.doc, w.id, registry)).toEqual({ value: 'true', rung: 'exact over Q' });
    expect(u.standard.parents).toEqual([]);
    checked++;
  }
  expect(checked).toBeGreaterThanOrEqual(68);
});
it('requires a side-line incidence, proper corners, a distinct new point and available pattern budget', () => {
  for (const f of [example(5, 7, 'free'), example(5, 7, 'endpoint'), example(-2, 0)])
    expect(ask(f).units[0]?.standard).toBeUndefined();
  const report = ask(example(-2, 7), 0);
  expect(report.caps).toHaveLength(1);
  expect(report.units[0]?.standard).toBeUndefined();
});
