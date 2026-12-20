/** ADR-0184. Treat the signed turn as a variable, including its inverse. */
import { expect, it } from 'vitest';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { evalClaim } from '@geomira/claims/eval-claim';
import { testClaim } from '@geomira/claims/job';
import { c, Figure, n, REGISTRY as registry } from '../../claims/test/helpers/build';
import { knowledgeSteps } from '../src/derive';
import { withFact } from '../src/confirm';
import { drain } from '../src/ticking';
import { LONG_DERIVATION_COST } from '../src/explain';
import { checkHidden, figures, statement } from './configuration-library-helpers';

function rotated(f: Figure, degrees: number, other: 'neg' | 'wrong' | 'separate' = 'neg') {
  f.def('t', 'param', n(-80), n(80), n(degrees));
  if (other === 'separate') f.def('s', 'param', n(-80), n(80), n(degrees));
  const angle = other === 'wrong' ? 't' : c('neg', other === 'neg' ? 't' : 's');
  return f
    .def('U', 'rotate', 'B', 'A', 't')
    .def('V', 'rotate', 'C', 'A', angle)
    .def('Y', 'translate', 'D', 'A', 'U')
    .def('Z', 'translate', 'Y', 'A', 'C')
    .def('L', 'translate', c('translate', 'D', 'A', 'B'), 'A', 'V');
}

const goals = [
  ['length', 'D', 'Z', 'D', 'L', 1],
  ['angle_eq', 'A', 'U', 'C', 'A', 'B', 'V'],
  ['dangle', 1, 'C', 'U', 'A', 'V', 'B', 'A'],
] as const;

function read(f: Figure) {
  return drain(knowledgeSteps(f.doc, registry, claimKindRegistry()));
}

it('transports a sum and both arms of an angle with a single variable rotation', () => {
  let i = 0;
  for (const f of figures(18401, true)) {
    const t = (i % 2 ? -1 : 1) * (i + 7);
    rotated(f, t);
    const k = read(f);
    for (const target of goals) {
      const g = statement(f, target);
      const w = withFact(f.doc, g);
      expect(evalClaim(w.doc, w.id, registry).value).toBe('true');
      const d = k.explain(g);
      expect(d?.cost).toBeLessThan(LONG_DERIVATION_COST);
      expect(d?.steps.some((s) => s.rule.includes('turn'))).toBe(true);
      expect(d?.parents).toEqual([]);
      expect(k.derives(g)).toBeDefined();
      const result = testClaim(
        { kind: 'testClaim', regime: 'local', doc: w.doc, claim: w.id, seed: 184, n: 4 },
        { registry },
      );
      if (result.kind !== 'verdict') throw Error(result.kind);
      expect(result.verdict.kind).toBe('holds');
    }
    if (++i < 4) checkHidden(f, [], goals);
  }
}, 60_000);

function base() {
  return new Figure().point('A', 0, 0).point('B', 4, 2).point('C', 3, 6).point('D', 8, 1);
}
it('distinguishes different sliders with the same displayed value and the wrong sign', () => {
  for (const other of ['separate', 'wrong'] as const) {
    const f = rotated(base(), 27, other);
    const k = read(f);
    for (const target of goals) {
      const g = statement(f, target);
      const w = withFact(f.doc, g);
      expect(evalClaim(w.doc, w.id, registry).value).toBe(other === 'wrong' ? 'false' : 'true');
      expect(k.explain(g)).toBeUndefined();
    }
  }
});
it('does not infer an angle with a collapsed arm', () => {
  const f = rotated(
    new Figure().point('A', 0, 0).point('B', 0, 0).point('C', 1, 2).point('D', 3, 4),
    13,
  );
  expect(read(f).explain(statement(f, goals[1]))).toBeUndefined();
});
