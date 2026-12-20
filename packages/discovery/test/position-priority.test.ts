/** The order of points along a carrier is separate from their incidence. */
import { expect, it } from 'vitest';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { c, Figure, n, REGISTRY as registry } from '../../claims/test/helpers/build';
import { withFact } from '../src/confirm';
import { evalClaim } from '@geomira/claims/eval-claim';
import { find } from '../src/find';
import { knowledgeSteps } from '../src/derive';
import { orderOf } from '../src/priority';
import { drain } from '../src/ticking';

function drawing() {
  return new Figure()
    .point('A', -5, 0)
    .point('B', 5, 0)
    .point('C', -1, 5)
    .point('D', 1, -4)
    .def('X', 'intersect', c('line', 'A', 'B'), c('line', 'C', 'D'))
    .def('s', 'segment', 'A', 'B')
    .def('w', 'arc', 'A', 'C', 'B')
    .def('P', 'on', c('circumcircle', 'A', 'B', 'C'), n(93))
    .def('l', 'line', 'C', 'D');
}
it('defers tests whose only new information is order, and retains the local check', () => {
  const f = drawing();
  const k = drain(knowledgeSteps(f.doc, registry, claimKindRegistry()));
  const at = (p: string, l: string) => ({ kind: 'on', args: [p, l].map((x) => ({ id: f.id(x) })) });
  const w = withFact(f.doc, at('X', 's'));
  expect(evalClaim(w.doc, w.id, registry).value).toBe('true');
  expect(k.explain(at('X', 's'))).toBeUndefined();
  for (const x of [at('X', 's'), at('P', 'w')]) {
    expect(orderOf('on', x, k.closure)).toBeGreaterThan(
      orderOf('angle_eq', { args: [] }, k.closure),
    );
  }
  expect(orderOf('on', at('X', 'l'), k.closure)).toBeLessThan(
    orderOf('on', at('X', 's'), k.closure),
  );
  expect(orderOf('on', at('X', 'w'), k.closure)).toBeLessThan(
    orderOf('on', at('P', 'w'), k.closure),
  );
  const r = find(
    { kind: 'find', doc: f.doc, seed: 14, budget: { n: 12, tests: 40 } },
    { registry },
  );
  if (r.kind !== 'found') throw new Error(r.kind);
  const x = r.facts.find(
    (t) => t.kind === 'on' && t.objects.includes(f.id('s')) && t.objects.includes(f.id('X')),
  );
  expect(x).toMatchObject({
    carrierKnown: true,
    tier: 1,
    verdict: { kind: 'holds', tally: { true: 12 } },
  });
});
