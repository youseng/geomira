/** ADR-0214. The projection of the center to either arm of a bisected angle. */
import { expect, it } from 'vitest';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { evalClaim } from '@geomira/claims/eval-claim';
import { c, Figure, n, REGISTRY as registry } from '../../claims/test/helpers/build';
import { knowledgeSteps } from '../src/derive';
import { withFact } from '../src/confirm';
import { drain } from '../src/ticking';
import { LONG_DERIVATION_COST } from '../src/explain';
import { checkHidden, figures, statement } from './configuration-library-helpers';

const goal = ['on', 'Y', 'w'] as const;
function known(f: Figure, extra = false) {
  return drain(
    knowledgeSteps(f.doc, registry, claimKindRegistry(), {
      extra: extra ? [statement(f, ['on', 'O', 'l'])] : [],
    }),
  );
}
it('recovers the other contact on internal and external bisectors in both orientations', () => {
  let i = 0;
  for (const f of figures(21401)) {
    const exterior = i++ % 4 < 2;
    const tool = exterior ? 'ext_bisector' : 'bisector';
    f.def('l', tool, 'B', 'A', 'C');
    if (exterior) f.def('O', 'on', 'l', n(i + 1));
    else f.def('O', 'intersect', 'l', c('line', 'B', 'C'));
    f.def('X', 'foot', 'O', 'A', 'B').def('w', 'circle', 'O', 'X');
    if (i % 2) f.def('Y', 'foot', 'O', 'C', 'A');
    else f.def('Y', 'foot', 'O', c('line', 'A', 'C'));
    const g = statement(f, goal);
    const { doc, id } = withFact(f.doc, g);
    expect(evalClaim(doc, id, registry).value).toBe('true');
    const d = known(f).explain(g);
    expect(d?.cost).toBeLessThan(LONG_DERIVATION_COST);
    expect(d?.steps.some((s) => s.rule.includes('bisector'))).toBe(true);
  }
}, 60_000);

function example(x: number, foot = 'O', radius = 'X') {
  return new Figure()
    .point('A', 0, 0)
    .point('B', -3, 4)
    .point('C', 6, 8)
    .point('O', x, 4)
    .def('l', 'bisector', 'B', 'A', 'C')
    .def('X', 'foot', 'O', 'A', 'B')
    .def('Y', 'foot', foot, 'A', 'C')
    .def('w', 'circle', 'O', radius);
}
it('preserves a separate bisector premise and rejects incorrect substitutions', () => {
  const f = example(0);
  const given = statement(f, ['on', 'O', 'l']);
  const g = statement(f, goal);
  expect(known(f).explain(g)).toBeUndefined();
  expect(known(f, true).explain(g)?.parents).toEqual([given.key]);
  checkHidden(f, [given], [goal]);
  const off = example(1);
  expect(known(off).explain(statement(off, goal))).toBeUndefined();
  for (const shifted of [example(0, 'B'), example(0, 'O', 'B')]) {
    const target = statement(shifted, goal);
    expect(known(shifted, true).explain(target)).toBeUndefined();
    const { doc, id } = withFact(shifted.doc, target);
    expect(evalClaim(doc, id, registry).value).toBe('false');
  }
});
