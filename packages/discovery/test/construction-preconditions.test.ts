/** ADR-0189. An exactly true conclusion can have a spurious proof. */
import { evalClaim } from '@geomira/claims/eval-claim';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { expect, it } from 'vitest';
import { c, Figure, n, REGISTRY as registry } from '../../claims/test/helpers/build';
import { buildClosure } from '../src/closure';
import { withFact } from '../src/confirm';
import { knowledgeSteps } from '../src/derive';
import { find } from '../src/find';
import { drain } from '../src/ticking';
import { statement } from './configuration-library-helpers';

const kinds = claimKindRegistry();

function diagram(r: string) {
  return new Figure()
    .point('O', 2, 1)
    .point('A', 5, 5)
    .def('w', 'circle', 'O', 'A')
    .def('B', 'on', 'w', n(2), n(1))
    .def('P', 'divide', 'O', 'A', n(r))
    .def('Q', 'divide', 'O', 'B', n(r));
}
const inside = '999999999999/1000000000000';
const outside = '1000000000001/1000000000000';
for (const r of [inside, outside, '1']) {
  it(
    'requires a defined tangent at radial factor ' + r,
    () => {
      const f = diagram(r).def('t', 'tangent', 'P', 'w').def('u', 'tangent', 'Q', 'w');
      const real = r === '1';
      const radii = statement(f, ['length', 'O', 'P', 'O', 'Q', 1]);
      const { doc, id } = withFact(f.doc, radii);
      expect(evalClaim(doc, id, registry)).toEqual({ value: 'true', rung: 'exact over Q' });
      const untraced = buildClosure(f.doc, registry, kinds);
      for (const options of [{}, { terms: untraced.terms }]) {
        const k = drain(knowledgeSteps(f.doc, registry, kinds, options));
        for (const [p, t] of [
          ['P', 't'],
          ['Q', 'u'],
        ] as const) {
          const inc = statement(f, ['on', p, 'w']),
            tangent = statement(f, ['tangent', t, 'w']);
          const a = withFact(f.doc, inc),
            b = withFact(f.doc, tangent);
          expect(evalClaim(a.doc, a.id, registry).value).toBe(real ? 'true' : 'false');
          expect(evalClaim(b.doc, b.id, registry).value).toBe(real ? 'true' : 'undefined');
          expect(!!k.explain(inc)).toBe(real);
          expect(!!k.explain(tangent)).toBe(real);
        }
        expect(!!k.explain(radii)).toBe(real);
      }
      const result = find(
        { kind: 'find', doc: f.doc, seed: 70696, budget: { n: 12 } },
        { registry },
      );
      if (result.kind !== 'found') throw Error(result.kind);
      if (!real) expect(result.facts.find((x) => x.key === radii.key)?.tier).toBe(1);
    },
    60000,
  );
}
it('checks nested tangent calls too', () => {
  const f = diagram(outside).def('N', 'foot', 'O', c('tangent', 'P', 'w'));
  const k = drain(knowledgeSteps(f.doc, registry, kinds));
  expect(k.explain(statement(f, ['on', 'P', 'w']))).toBeUndefined();
});
