import { expect, it } from 'vitest';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { evalClaim } from '@geomira/claims/eval-claim';
import { createRng } from '@geomira/num/rng';
import { c, Figure, n, REGISTRY } from '../../claims/test/helpers/build';
import { withFact } from '../src/confirm';
import { knowledgeSteps } from '../src/derive';
import { drain } from '../src/ticking';

const kinds = claimKindRegistry();

it('keeps the direct two-point witness when an anonymous reflection joins two lines', () => {
  const rng = createRng(20871);
  for (let i = 0; i < 48; i++) {
    const f = new Figure()
      .point('V', rng.nextInt(10), -3 - rng.nextInt(9))
      .point('A', -1 - rng.nextInt(7), rng.nextInt(3))
      .point('B', 3 + rng.nextInt(6), rng.nextInt(4))
      .point('J', 4, 8)
      .def('O', 'midpoint', 'B', c('reflect', 'B', 'A'))
      .def('l', 'line', 'A', 'B')
      .def('s', 'segment', 'A', 'B')
      .def('r', 'ray', 'B', 'A')
      .def('D', 'homothety', 'A', 'B', n(-1 - rng.nextInt(8)))
      .def('m', 'line', 'O', 'B');
    const k = drain(knowledgeSteps(f.doc, REGISTRY, kinds));
    for (const line of ['l', 's', 'r']) {
      const x = { kind: 'on', args: ['D', line].map((name) => ({ id: f.id(name) })) };
      const w = withFact(f.doc, x);
      expect(evalClaim(w.doc, w.id, REGISTRY)).toEqual({
        value: line === 'l' ? 'true' : 'false',
        rung: 'exact over Q',
      });
      const d = k.explain(x);
      if (line === 'l') {
        expect(d?.cost).toBe(1);
        expect(d?.parents).toEqual([]);
        expect(d?.steps.at(-1)?.inputs).toHaveLength(3);
      } else expect(d).toBeUndefined();
    }
  }
});
