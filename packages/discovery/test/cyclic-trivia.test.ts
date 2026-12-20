/** ADR-0135. A single known cyclic quadrilateral already explains its opposite angles. */
import { evalClaim } from '@geomira/claims/eval-claim';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { createRng } from '@geomira/num/rng';
import { expect, it } from 'vitest';
import { Figure, n, q } from '../../claims/test/helpers/build';
import { knowledgeSteps } from '../src/derive';
import { LONG_DERIVATION_COST } from '../src/explain';
import { find, withFact } from '../src/find';
import { drain } from '../src/ticking';
import { REGISTRY as registry } from './helpers';

const kinds = claimKindRegistry();
const names = 'ABCD';
function example(x: number, y: number, r: number) {
  return new Figure()
    .point('O', x, y)
    .point('V', x + r, y)
    .def('w', 'circle', 'O', 'V')
    .def('A', 'on', 'w', n(10))
    .def('B', 'on', 'w', n(103))
    .def('C', 'on', 'w', n(178))
    .def('D', 'on', 'w', n(243));
}
function angles(f: Figure, arms: string) {
  const target = {
    kind: 'angle_sum',
    args: [...Array.from(arms, (k) => ({ id: f.id(k) })), { lit: q(180) }],
  };
  const w = withFact(f.doc, target);
  const d = drain(knowledgeSteps(f.doc, registry, kinds)).explain(target);
  return { d, value: evalClaim(w.doc, w.id, registry).value };
}

it('distinguishes opposite vertices from vertices on the same arc', () => {
  const rng = createRng(13935);
  for (let i = 0; i < 28; i++) {
    const f = example(rng.nextInt(16), rng.nextInt(13), (1 + rng.nextInt(9)) * (i % 2 ? 1 : -1));
    const opposite = angles(f, 'ABCCDA');
    expect(opposite.value).toBe('true');
    expect(opposite.d?.cost).toBeLessThan(LONG_DERIVATION_COST);
    const same = angles(f, 'ABDDCA');
    expect(same.value).toBe('false');
    expect(same.d).toBeUndefined();
  }
});
it('does not surface a restatement in any visible class or configuration', () => {
  const f = example(0, 0, 5);
  const r = find({ kind: 'find', doc: f.doc, seed: 432, budget: { n: 12 } }, { registry });
  if (r.kind !== 'found') throw new Error(r.kind);
  const ids = new Set(Array.from(names, (k) => f.id(k)));
  const links = r.facts.flatMap((x) => x.chain ?? [x]);
  expect(
    links.filter(
      (x) =>
        x.kind === 'angle_sum' &&
        x.objects.every((id) => ids.has(id)) &&
        x.args.some((a) => 'lit' in a && a.lit.num === 180n * a.lit.den),
    ),
  ).toEqual([]);
}, 60000);
