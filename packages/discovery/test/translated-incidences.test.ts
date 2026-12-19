/** ADR-0183. Rearranging a translation in a point and a curve definition. */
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

const kinds = claimKindRegistry();
const target = ['collinear', 'A', 'B', 'S'] as const;
function shifted(f: Figure, reverse: boolean) {
  f.def('l', 'translate', c('line', 'A', 'B'), 'C', 'D').def('R', 'on', 'l', n('1/3'));
  return reverse ? f.def('S', 'translate', 'R', 'D', 'C') : f.def('S', 'translate', 'C', 'D', 'R');
}
it('brings the point back to the original line in either spelling', () => {
  const entropy = cryptoSource((b) => webcrypto.getRandomValues(b));
  let i = 0;
  for (const f of figures(18301, true)) {
    shifted(f, ++i % 3 === 0);
    const g = statement(f, target);
    const k = drain(knowledgeSteps(f.doc, registry, kinds));
    const w = withFact(f.doc, g);
    expect(evalClaim(w.doc, w.id, registry)).toEqual({ value: 'true', rung: 'exact over Q' });
    const d = k.explain(g);
    expect(d?.cost).toBeLessThan(LONG_DERIVATION_COST);
    expect(d?.steps.some((x) => x.rule.includes('translation'))).toBe(true);
    const verdict = testClaim(
      { kind: 'testClaim', regime: 'local', doc: w.doc, claim: w.id, seed: 183, n: 4 },
      { registry, entropy, budgetBits: 1 },
    );
    if (verdict.kind !== 'verdict') throw Error(verdict.kind);
    expect(verdict.verdict.kind).toBe('holds');
    expect(Object.keys(verdict.verdict.rungs)).toEqual(['exact mod p']);
    if (i < 4) checkHidden(f, [], [target]);
  }
}, 60_000);

function setup() {
  return new Figure().point('A', 0, 0).point('B', 4, 0).point('C', -1, 2).point('D', 2, 4);
}
it('preserves the shown incidence on a translated circle', () => {
  const f = setup()
    .def('w', 'circle', 'A', 'B')
    .def('v', 'translate', 'w', 'C', 'D')
    .point('R', 3, 6)
    .def('S', 'translate', 'C', 'D', 'R');
  const given = statement(f, ['on', 'R', 'v']);
  const g = statement(f, ['on', 'S', 'w']);
  expect(drain(knowledgeSteps(f.doc, registry, kinds)).explain(g)).toBeUndefined();
  expect(
    drain(knowledgeSteps(f.doc, registry, kinds, { extra: [given] })).explain(g)?.parents,
  ).toEqual([given.key]);
  checkHidden(f, [given], [['on', 'S', 'w']]);
});
it('rejects a wrong sign, an undefined line, and a segment beyond its endpoint', () => {
  const f = shifted(setup(), false)
    .def('U', 'translate', 'R', 'C', 'D')
    .def('bad', 'translate', c('line', 'A', 'A'), 'C', 'D')
    .def('s', 'segment', 'A', 'B')
    .def('X', 'on', 'l', n(-1))
    .def('Y', 'translate', 'C', 'D', 'X');
  const k = drain(knowledgeSteps(f.doc, registry, kinds));
  expect(k.explain(statement(f, ['collinear', 'A', 'B', 'U']))).toBeUndefined();
  expect(k.explain(statement(f, ['on', 'R', 'bad']))).toBeUndefined();
  expect(k.explain(statement(f, ['collinear', 'A', 'B', 'Y']))).toBeDefined();
  expect(k.explain(statement(f, ['on', 'Y', 's']))).toBeUndefined();
});
