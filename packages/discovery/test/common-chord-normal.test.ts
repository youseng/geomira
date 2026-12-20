/** ADR-0205. The perpendicular bisector of a common chord. */
import { webcrypto } from 'node:crypto';
import { evalClaim } from '@geomira/claims/eval-claim';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { testClaim } from '@geomira/claims/job';
import { cryptoSource } from '@geomira/num/rng';
import { expect, it } from 'vitest';
import { Figure, REGISTRY as registry } from '../../claims/test/helpers/build';
import { knowledgeSteps } from '../src/derive';
import { drain } from '../src/ticking';
import { withFact } from '../src/confirm';
import { LONG_DERIVATION_COST } from '../src/explain';
import { figures, statement, environment, checkHidden } from './configuration-library-helpers';
import { base, right } from './triangle-library-helpers';

function pedal(f: Figure) {
  return f
    .def('H', 'orthocenter', 'A', 'B', 'C')
    .def('M', 'midpoint', 'B', 'C')
    .def('K', 'midpoint', 'A', 'H')
    .def('E', 'foot', 'B', 'A', 'C')
    .def('F', 'foot', 'C', 'A', 'B')
    .def('l', 'line', 'E', 'F')
    .def('m', 'line', 'K', 'M');
}
const target = ['perpendicular', 'l', 'm'] as const;

it('uses the two circles on diameters BC and AH, with reflections', () => {
  const entropy = cryptoSource((b) => webcrypto.getRandomValues(b));
  for (const f of figures(20501)) {
    const { knowledge } = environment(pedal(f));
    const goal = statement(f, target);
    const { doc, id } = withFact(f.doc, goal);
    expect(evalClaim(doc, id, registry)).toEqual({ value: 'true', rung: 'exact over Q' });
    const verdict = testClaim(
      { kind: 'testClaim', regime: 'local', doc, claim: id, seed: 205, n: 4 },
      { registry, entropy, budgetBits: 1 },
    );
    if (verdict.kind !== 'verdict') throw Error(verdict.kind);
    expect(verdict.verdict.kind).toBe('holds');
    expect(Object.keys(verdict.verdict.rungs)).toEqual(['exact mod p']);
    const d = knowledge.explain(goal);
    expect(d?.parents).toEqual([]);
    expect(d?.steps.some((s) => s.rule.includes('common chord'))).toBe(true);
    expect(d?.cost).toBeLessThan(LONG_DERIVATION_COST);
  }
}, 60_000);

it('uses no collapsed chords and hides no incorrect substitutions', () => {
  const f = pedal(right());
  expect(environment(f).knowledge.explain(statement(f, target))).toBeUndefined();
  checkHidden(pedal(base()).def('n', 'line', 'A', 'B'), [], [target]);
});

it('requires both endpoints on each circle, even if the target holds by accident', () => {
  const f = new Figure()
    .point('A', 0, 0)
    .point('B', 4, 0)
    .point('C', 1, 3)
    .point('D', 1, -3)
    .def('u', 'circle', 'A', 'C')
    .def('v', 'circle', 'B', 'C')
    .def('l', 'line', 'A', 'B')
    .def('m', 'line', 'C', 'D');
  const goal = statement(f, target);
  expect(environment(f).knowledge.explain(goal)).toBeUndefined();
  const extra = ['u', 'v'].map((w) => statement(f, ['on', 'D', w]));
  for (const fact of extra) {
    const single = drain(knowledgeSteps(f.doc, registry, claimKindRegistry(), { extra: [fact] }));
    expect(single.explain(goal)).toBeUndefined();
  }
  const both = drain(knowledgeSteps(f.doc, registry, claimKindRegistry(), { extra }));
  expect(both.explain(goal)?.parents.slice().sort()).toEqual(extra.map((x) => x.key).sort());
});
