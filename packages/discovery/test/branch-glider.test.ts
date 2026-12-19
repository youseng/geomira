/** An angle can turn supplementary when two gliders change the order on a circle. */
import { expect, it } from 'vitest';
import { evalClaim } from '@geomira/claims/eval-claim';
import { testClaim } from '@geomira/claims/job';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { deriveSeed } from '@geomira/num/rng';
import { c, Figure, n, other } from '../../claims/test/helpers/build';
import { asFact } from '../src/confirm';
import { makeCandidate } from '../src/candidates';
import { checkFact, withFact } from '../src/local-check';
import { drain } from '../src/ticking';
import { REGISTRY as registry } from './helpers';

function angles(at: string) {
  const f = new Figure()
    .point('A', -1, 6)
    .point('B', -4, 0)
    .point('C', 4, 0)
    .def('w', 'circumcircle', 'A', 'B', 'C')
    .def('D', 'on', c('segment', 'B', 'C'), n('1/5'))
    .def('E', 'on', c('segment', 'A', 'B'), n(at))
    .def('v', 'circumcircle', 'B', 'D', 'E')
    .def('X', 'intersect', 'w', 'v', other('B'));
  const kinds = claimKindRegistry();
  const angle = kinds.get('angle_eq');
  if (!angle) throw new Error('angle_eq');
  const fact = asFact(
    makeCandidate(
      angle,
      Array.from('ABXXCA', (name) => ({ id: f.id(name) })),
    ),
  );
  const w = withFact(f.doc, fact);
  return { doc: f.doc, kinds, fact, current: evalClaim(w.doc, w.id, registry), w };
}

it('checks glider motion even after the ordinary local samples all agree', () => {
  const { doc, kinds, fact, current, w } = angles('7/10');
  expect(current).toEqual({ value: 'true', rung: 'exact over Q' });
  expect(angles('41/50').current).toEqual({ value: 'false', rung: 'exact over Q' });
  const seed = 1;
  const local = testClaim(
    {
      kind: 'testClaim',
      regime: 'local',
      doc: w.doc,
      claim: w.id,
      seed: deriveSeed(seed, 1),
      n: 200,
    },
    { registry },
  );
  expect(local.kind === 'verdict' && local.verdict.tally.true).toBe(200);
  const e = { job: { kind: 'find' as const, doc, seed }, env: { registry }, kinds, n: 200 };
  expect(drain(checkFact(e, fact, 0))).toBe('changes on a nearby branch');
});
