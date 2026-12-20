/** ADR-0213. Invert three marked points of a circle through the center. */
import { webcrypto } from 'node:crypto';
import { expect, it } from 'vitest';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { evalClaim } from '@geomira/claims/eval-claim';
import { testClaim } from '@geomira/claims/job';
import { cryptoSource } from '@geomira/num/rng';
import { c, Figure, REGISTRY as registry } from '../../claims/test/helpers/build';
import { knowledgeSteps } from '../src/derive';
import { withFact } from '../src/confirm';
import { drain } from '../src/ticking';
import { LONG_DERIVATION_COST } from '../src/explain';
import { checkHidden, figures, statement } from './configuration-library-helpers';

const goal = ['collinear', 'B', 'C*', 'D*'] as const;
function known(f: Figure, extra = false) {
  return drain(
    knowledgeSteps(f.doc, registry, claimKindRegistry(), {
      extra: extra ? [statement(f, ['on', 'A', 'w'])] : [],
    }),
  );
}

function invert(f: Figure) {
  return f.def('k', 'circle', 'A', 'B').def('i', 'inversion', 'k').derived('images', 'i');
}

it('carries a circle through the center onto a line, including fixed points', () => {
  const entropy = cryptoSource((b) => webcrypto.getRandomValues(b));
  for (const f of figures(21301)) {
    f.def('w', 'circumcircle', 'A', 'B', 'C').def(
      'D',
      'other',
      c('line', 'A', c('midpoint', 'B', 'C')),
      'w',
      'A',
    );
    invert(f);
    const g = statement(f, goal);
    const { doc, id } = withFact(f.doc, g);
    expect(evalClaim(doc, id, registry)).toEqual({ value: 'true', rung: 'exact over Q' });
    const d = known(f).explain(g);
    expect(d?.steps.some((s) => s.rule === 'Invert a circle through the center')).toBe(true);
    expect(d?.cost).toBeLessThan(LONG_DERIVATION_COST);
    const verdict = testClaim(
      { kind: 'testClaim', regime: 'local', doc, claim: id, seed: 213, n: 4 },
      { registry, entropy, budgetBits: 1 },
    );
    if (verdict.kind !== 'verdict') throw Error(verdict.kind);
    expect(verdict.verdict.kind).toBe('holds');
    expect(Object.keys(verdict.verdict.rungs)).toEqual(['exact mod p']);
  }
}, 90_000);

function setup(offset: number) {
  return invert(
    new Figure()
      .point('A', offset, -5)
      .point('B', 5, 0)
      .point('C', 0, 5)
      .point('D', -5, 0)
      .def('w', 'circumcircle', 'B', 'C', 'D'),
  );
}

it('keeps the separate premise at the center and rejects a displaced center', () => {
  const f = setup(0);
  const g = statement(f, goal);
  const given = statement(f, ['on', 'A', 'w']);
  expect(known(f).explain(g)).toBeUndefined();
  expect(known(f, true).explain(g)?.parents).toEqual([given.key]);
  checkHidden(f, [given], [goal]);
  const shifted = setup(1);
  expect(known(shifted).explain(statement(shifted, goal))).toBeUndefined();
});

it('does not transport a collapsed pair or the center itself as ordinary points', () => {
  for (const y of [-5, 5]) {
    const f = invert(
      new Figure()
        .point('A', 0, -5)
        .point('B', 5, 0)
        .point('C', 0, 5)
        .point('D', 0, y)
        .def('w', 'circumcircle', 'A', 'B', 'C'),
    );
    const k = known(f);
    expect(k.explain(statement(f, goal))).toBeUndefined();
    expect(k.explain(statement(f, ['collinear', 'A*', 'B*', 'C*']))).toBeUndefined();
  }
});
