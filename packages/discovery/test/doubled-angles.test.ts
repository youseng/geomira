/** ADR-0262. The two choices of the bisector must not be conflated. */
import { expect, it } from 'vitest';
import { evalClaim } from '@geomira/claims/eval-claim';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { createRng } from '@geomira/num/rng';
import { Figure, REGISTRY } from '../../claims/test/helpers/build';
import { lawCount } from '../../claims/test/helpers/laws';
import { withFact } from '../src/confirm';
import { knowledgeSteps } from '../src/derive';
import { LONG_DERIVATION_COST } from '../src/explain';
import { drain } from '../src/ticking';
import { statement } from './configuration-library-helpers';

const kinds = claimKindRegistry();

/** Successive powers of u+iv produce equal turns at A. Z can instead
 * be on the other bisector, or on the reverse ray of the same one. */
function quarter(u: number, v: number, turn: boolean, reverse: boolean) {
  const f = new Figure().point('A', -1, 3);
  let x = 1,
    y = 0;
  for (const name of ['B', 'Z', 'I', 'Y', 'C']) {
    const r = name === 'Z' && turn;
    const s = name === 'Z' && reverse ? -1 : 1;
    f.point(name, -1 + s * (r ? -y : x), 3 + s * (r ? x : y));
    [x, y] = [x * u - y * v, x * v + y * u];
  }
  const bisector = (a: string, b: string, c: string) =>
    statement(f, ['dangle', 1, a, 'A', b, b, 'A', c]);
  const extra = [bisector('B', 'I', 'C'), bisector('B', 'Z', 'I'), bisector('I', 'Y', 'C')];
  const targets = [
    statement(f, ['dangle', 1, 'Y', 'A', 'C', 'B', 'A', 'Z']),
    statement(f, ['angle_eq', 'Y', 'A', 'C', 'B', 'A', 'Z']),
    statement(f, ['angle_sum', 'Y', 'A', 'C', 'B', 'A', 'Z', 180]),
  ];
  return { f, extra, targets };
}

it('checks doubled equations against both orientations, the opposite ray and a quarter turn', () => {
  const rng = createRng(26291);
  for (let i = 0; i < lawCount(24); i++) {
    const u = 3 + rng.nextInt(6);
    const v = (i % 2 ? -1 : 1) * (1 + rng.nextInt(u - 1));
    for (const turn of [false, true])
      for (const reverse of [true, false]) {
        const { f, extra, targets } = quarter(u, v, turn, reverse);
        const k = drain(knowledgeSteps(f.doc, REGISTRY, kinds, { extra }));
        for (const fact of [...extra, ...targets]) {
          const { doc, id } = withFact(f.doc, fact);
          const expected =
            extra.includes(fact) ||
            (!turn && (fact.kind === 'dangle' || (fact.kind === 'angle_sum') === reverse));
          const verdict = evalClaim(doc, id, REGISTRY);
          expect(verdict.value).toBe(expected ? 'true' : 'false');
          if (extra.includes(fact)) continue;
          const d = k.explain(fact);
          if (expected) {
            expect(k.derives(fact)).toBe('angles');
            expect(d?.parents.slice().sort()).toEqual(extra.map((t) => t.key).sort());
            expect(d?.cost).toBeLessThan(LONG_DERIVATION_COST);
            expect(d?.steps.some((s) => s.rule.includes('quarter turn'))).toBe(true);
          } else {
            expect(d).toBeUndefined();
            expect(k.derives(fact)).toBeUndefined();
          }
        }
      }
  }
}, 60_000);

it('needs all three bisector relations even when drawn exactly', () => {
  const { f, extra, targets } = quarter(5, 1, false, false);
  for (const bad of extra) {
    const partial = extra.filter((x) => x !== bad);
    const k = drain(knowledgeSteps(f.doc, REGISTRY, kinds, { extra: partial }));
    for (const fact of targets) {
      expect(k.explain(fact)).toBeUndefined();
      expect(k.derives(fact)).toBeUndefined();
    }
  }
});

it('recognizes a nested incenter angle without any supplied equations', () => {
  const f = new Figure()
    .point('A', 1, 8)
    .point('B', -7, 0)
    .point('C', 5, -2)
    .def('I', 'incenter', 'A', 'B', 'C')
    .def('Y', 'incenter', 'C', 'I', 'A')
    .def('Z', 'incenter', 'A', 'I', 'B');
  const k = drain(knowledgeSteps(f.doc, REGISTRY, kinds));
  const goal = statement(f, ['dangle', 1, 'Y', 'A', 'C', 'B', 'A', 'Z']);
  const { doc, id } = withFact(f.doc, goal);
  expect(evalClaim(doc, id, REGISTRY).value).toBe('true');
  const d = k.explain(goal);
  expect(d?.cost).toBeLessThan(LONG_DERIVATION_COST);
  expect(d?.parents).toEqual([]);
});
