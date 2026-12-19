/** A slider can cross a branch well outside a successful local neighbourhood. */
import { expect, it } from 'vitest';
import { evalClaim } from '@geomira/claims/eval-claim';
import { testClaim } from '@geomira/claims/job';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { deriveSeed } from '@geomira/num/rng';
import { c, Figure, n } from '../../claims/test/helpers/build';
import { asFact } from '../src/confirm';
import { makeCandidate } from '../src/candidates';
import { checkFact, withFact } from '../src/local-check';
import { drain } from '../src/ticking';
import { REGISTRY as registry } from './helpers';

const kinds = claimKindRegistry();

function arc(at: number, max = 345) {
  const f = new Figure()
    .point('B', -2, 0)
    .point('C', 2, 0)
    .point('I', 0, 3)
    .def('t', 'param', n(10), n(max), n(at))
    .def('P', 'rotate', 'C', c('circumcenter', 'B', 'C', 'I'), 't');
  const angle = kinds.get('angle_eq');
  if (!angle) throw new Error('angle_eq');
  const fact = asFact(
    makeCandidate(
      angle,
      Array.from('BICBPC', (name) => ({ id: f.id(name) })),
    ),
  );
  const w = withFact(f.doc, fact);
  const seed = 1;
  const e = { job: { kind: 'find' as const, doc: f.doc, seed }, env: { registry }, kinds, n: 200 };
  return { e, fact, w, current: evalClaim(w.doc, w.id, registry).value };
}

it('checks ordinary angle lifts beyond a small neighbourhood of the slider', () => {
  const { e, fact, w, current } = arc(60);
  expect(current).toBe('true');
  expect(arc(330).current).toBe('false');
  const v = testClaim(
    {
      kind: 'testClaim',
      regime: 'local',
      doc: w.doc,
      claim: w.id,
      seed: deriveSeed(e.job.seed, 1),
      n: e.n,
    },
    { registry },
  );
  expect(v.kind === 'verdict' && v.verdict.tally.true).toBe(200);
  expect(drain(checkFact(e, fact, 0))).toBe('changes across the slider range');
});

it('keeps a slider whose entire range stays on the same side of the chord', () => {
  const { e, fact } = arc(60, 90);
  const v = drain(checkFact(e, fact, 0));
  expect(typeof v !== 'string' && v.tally.true).toBe(200);
});
