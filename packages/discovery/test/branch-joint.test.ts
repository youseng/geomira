/** Moving one input at a time misses changes of circular order under a joint perturbation. */
import { expect, it } from 'vitest';
import { evalClaim } from '@geomira/claims/eval-claim';
import { testClaim } from '@geomira/claims/job';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { deriveSeed } from '@geomira/num/rng';
import { c, Figure, other } from '../../claims/test/helpers/build';
import { asFact } from '../src/confirm';
import { makeCandidate } from '../src/candidates';
import { checkFact, withFact } from '../src/local-check';
import { drain } from '../src/ticking';
import { REGISTRY as registry } from './helpers';

const kinds = claimKindRegistry();

// The line AX cuts the circle again at D. D and C can be on opposite arcs of AB.
// At the initial distance from AB none of the single 4σ displacements changes arcs.
function inscribed(y: string, h: string) {
  const f = new Figure()
    .point('A', -4, y)
    .point('B', 4, y)
    .point('C', 0, 5)
    .point('X', 0, h)
    .def('w', 'circumcircle', 'A', 'B', 'C')
    .def('D', 'intersect', c('line', 'A', 'X'), 'w', other('A'));
  const angle = kinds.get('angle_eq');
  if (!angle) throw new Error('angle_eq');
  const fact = asFact(
    makeCandidate(
      angle,
      Array.from('BDABCA', (name) => ({ id: f.id(name) })),
    ),
  );
  const w = withFact(f.doc, fact);
  return { doc: f.doc, fact, current: evalClaim(w.doc, w.id, registry), w };
}

it('rejects the supplementary inscribed angle even when 200 draws and individual shifts agree', () => {
  const { doc, fact, current, w } = inscribed('0', '9/10');
  expect(current).toEqual({ value: 'true', rung: 'exact over Q' });
  expect(inscribed('1/2', '2/5').current).toEqual({ value: 'false', rung: 'exact over Q' });
  const seed = 1;
  const job = {
    kind: 'testClaim' as const,
    regime: 'local' as const,
    doc: w.doc,
    claim: w.id,
    seed: deriveSeed(seed, 1),
    n: 200,
  };
  const v = testClaim(job, { registry });
  expect(v.kind === 'verdict' && v.verdict.tally.true).toBe(200);
  const e = { job: { kind: 'find' as const, doc, seed }, env: { registry }, kinds, n: 200 };
  expect(drain(checkFact(e, fact, 0))).toBe('changes on a nearby branch');
});
