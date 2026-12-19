import { expect, it } from 'vitest';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { evalClaim } from '@geomira/claims/eval-claim';
import { testClaim } from '@geomira/claims/job';
import { deriveSeed } from '@geomira/num/rng';
import { Figure, n } from '../../claims/test/helpers/build';
import { makeCandidate } from '../src/candidates';
import { asFact } from '../src/confirm';
import { checkFact, withFact } from '../src/local-check';
import { drain } from '../src/ticking';
import { REGISTRY as registry } from './helpers';

const kinds = claimKindRegistry();
const text = (value: string) => ({ kind: 'str' as const, value });

// The two solutions are A and its antipode. The nearest one to T can switch
// even though there is no selector expression and the two roots stay apart.
function sample(o: string, t: string) {
  const f = new Figure()
    .point('O', o, 0)
    .point('A', 5, 0)
    .point('T', t, 0)
    .point('Y', 0, 5)
    .def('w', 'circle', 'O', 'A')
    .def(
      's',
      'condition_path',
      text('collinear/near/all/x/primary'),
      'O',
      'A',
      n(1),
      'w',
      n(-1),
      'O',
      'O',
      'O',
      'T',
    )
    .def('P', 'condition_member', 's', text('choose'));
  const kind = kinds.get('equal');
  if (!kind) throw new Error('equal');
  const fact = asFact(makeCandidate(kind, [{ id: f.id('P') }, { id: f.id('A') }]));
  const w = withFact(f.doc, fact);
  return { doc: f.doc, w, fact, current: evalClaim(w.doc, w.id, registry) };
}

it('challenges implicit solution selectors even when the random local test succeeds', () => {
  const { doc, w, fact, current } = sample('0', '17/25');
  expect(current.value).toBe('true');
  expect(sample('2/5', '7/25').current.value).toBe('false');
  const seed = 1;
  const v = testClaim(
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
  expect(v.kind === 'verdict' && v.verdict.tally.true).toBe(200);
  const e = { job: { kind: 'find' as const, doc, seed }, env: { registry }, kinds, n: 200 };
  expect(drain(checkFact(e, fact, 0))).toBe('changes on a nearby branch');
});
