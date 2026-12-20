/** ADR-0182. One endpoint and the perpendicular bisector locate the second endpoint. */
import { webcrypto } from 'node:crypto';
import { expect, it } from 'vitest';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { evalClaim } from '@geomira/claims/eval-claim';
import { testClaim } from '@geomira/claims/job';
import { cryptoSource } from '@geomira/num/rng';
import { c, Figure, n, REGISTRY as registry } from '../../claims/test/helpers/build';
import { knowledgeSteps } from '../src/derive';
import { withFact } from '../src/confirm';
import { drain } from '../src/ticking';
import { LONG_DERIVATION_COST } from '../src/explain';
import { checkHidden, figures, statement } from './configuration-library-helpers';

const goal = ['on', 'B', 'w'] as const;
function known(f: Figure, extra = false) {
  return drain(
    knowledgeSteps(f.doc, registry, claimKindRegistry(), {
      extra: extra ? [statement(f, ['on', 'O', 'l'])] : [],
    }),
  );
}
it('recovers the unnamed radius from either order of the endpoints', () => {
  const entropy = cryptoSource((b) => webcrypto.getRandomValues(b));
  let i = 0;
  for (const f of figures(18201)) {
    const axis = ++i % 2 ? c('perp_bisector', 'A', 'B') : c('perp_bisector', 'B', 'A');
    const o = c('intersect', axis, c('line', 'C', 'A'));
    f.def('w', 'circle', o, 'A');
    const g = statement(f, goal);
    const { doc, id } = withFact(f.doc, g);
    const value = evalClaim(doc, id, registry);
    expect(value).toEqual({ value: 'true', rung: 'exact over Q' });
    const d = known(f).explain(g);
    expect(d?.cost).toBeLessThan(LONG_DERIVATION_COST);
    expect(d?.steps.some((s) => s.rule.includes('perpendicular bisector'))).toBe(true);
    const verdict = testClaim(
      { kind: 'testClaim', regime: 'local', doc, claim: id, seed: 182, n: 4 },
      { registry, entropy, budgetBits: 1 },
    );
    if (verdict.kind !== 'verdict') throw Error(verdict.kind);
    expect(verdict.verdict.kind).toBe('holds');
    expect(Object.keys(verdict.verdict.rungs)).toEqual(['exact mod p']);
  }
}, 60_000);
function example(x: number, radius = 'A', equal = false) {
  return new Figure()
    .point('A', -3, 0)
    .point('B', equal ? -3 : 3, 0)
    .point('C', 7, 2)
    .point('O', x, 4)
    .def('l', 'perp_bisector', 'A', 'B')
    .def('w', 'circle', 'O', radius)
    .def('P', 'on', 'w', n(1), n(1))
    .def('Q', 'on', 'w', n(1), n(-1));
}
it('retains the checked line incidence in every consequence', () => {
  const f = example(0);
  const given = statement(f, ['on', 'O', 'l']);
  const circle = ['concyclic', 'A', 'B', 'P', 'Q'] as const;
  const k = known(f, true);
  for (const x of [goal, circle]) {
    expect(known(f).explain(statement(f, x))).toBeUndefined();
    expect(k.explain(statement(f, x))?.parents).toEqual([given.key]);
  }
  checkHidden(f, [given], [goal, circle]);
});
it('requires a defined bisector, an actual incidence and the correct radius', () => {
  for (const f of [example(1), example(0, 'C'), example(0, 'A', true)]) {
    expect(known(f).explain(statement(f, goal))).toBeUndefined();
  }
  const wrong = example(0, 'C');
  expect(known(wrong, true).explain(statement(wrong, goal))).toBeUndefined();
});
