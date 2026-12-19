/** ADR-0230. One known chord must suffice for any ordering of four marks. */
import { expect, it } from 'vitest';
import { evalClaim } from '@geomira/claims/eval-claim';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { createRng } from '@geomira/num/rng';
import { Figure, REGISTRY } from '../../claims/test/helpers/build';
import { withFact } from '../src/confirm';
import { knowledgeSteps } from '../src/derive';
import { drain } from '../src/ticking';
import { statement } from './configuration-library-helpers';

const kinds = claimKindRegistry();
function* orders(names: string[]): Generator<string[]> {
  if (!names.length) yield [];
  for (const a of names)
    for (const rest of orders(names.filter((x) => x !== a))) yield [a, ...rest];
}

it('replays the given directed angles for every order of the circle through four free points', () => {
  const rng = createRng(23065);
  for (let i = 0; i < 10; i++) {
    const x = rng.nextInt(23),
      y = rng.nextInt(25),
      s = 1 + rng.nextInt(9);
    const f = new Figure()
      .point('A', x - 5 * s, y)
      .point('B', x, y - 5 * s)
      .point('C', x + 3 * s, y + (i % 2 ? 4 : -4) * s)
      .point('D', x + 5 * s, y);
    const given = statement(f, ['dangle', 1, 'A', 'C', 'B', 'A', 'D', 'B']);
    const verify = (data: typeof given) => {
      const w = withFact(f.doc, data);
      return evalClaim(w.doc, w.id, REGISTRY);
    };
    expect(verify(given).value).toBe('true');
    const k = drain(knowledgeSteps(f.doc, REGISTRY, kinds, { extra: [given] }));
    const missing = drain(knowledgeSteps(f.doc, REGISTRY, kinds));
    for (const order of orders(['A', 'B', 'C', 'D'])) {
      const fact = statement(f, ['concyclic', ...order]);
      expect(verify(fact)).toEqual({ value: 'true', rung: 'exact over Q' });
      expect(k.explain(fact)?.parents).toEqual([given.key]);
      expect(k.derives(fact)).toBe('angles');
      expect(missing.explain(fact)).toBeUndefined();
    }
  }
});

it('does not use a straight angle or a repeated vertex to justify a circle', () => {
  const f = new Figure().point('A', 0, 0).point('B', 1, 0).point('C', 2, 0).point('D', 3, 0);
  const given = statement(f, ['dangle', 1, 'A', 'C', 'B', 'A', 'D', 'B']);
  const k = drain(knowledgeSteps(f.doc, REGISTRY, kinds, { extra: [given] }));
  for (const last of ['C', 'D']) {
    const goal = statement(f, ['concyclic', 'A', 'C', 'B', last]);
    expect(k.explain(goal)).toBeUndefined();
    expect(k.derives(goal)).toBeUndefined();
  }
});
