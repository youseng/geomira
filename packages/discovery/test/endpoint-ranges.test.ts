/** A displayed segment and a separately written occurrence with the very same endpoints. */
import { expect, it } from 'vitest';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { evalClaim } from '@geomira/claims/eval-claim';
import { createRng } from '@geomira/num/rng';
import { c, Figure, n } from '../../claims/test/helpers/build';
import { withFact } from '../src/confirm';
import { knowledgeSteps } from '../src/derive';
import { drain } from '../src/ticking';
import { REGISTRY } from './helpers';

const kinds = claimKindRegistry();
function test(f: Figure) {
  const k = drain(knowledgeSteps(f.doc, REGISTRY, kinds));
  return (p: string, s: string, holds: boolean) => {
    const data = { kind: 'on', args: [p, s].map((a) => ({ id: f.id(a) })) };
    const w = withFact(f.doc, data);
    const checked = evalClaim(w.doc, w.id, REGISTRY);
    expect(checked.value).toBe(holds ? 'true' : 'false');
    expect(k.derives(data) !== undefined, p + ' on ' + s).toBe(holds);
    const d = k.explain(data);
    expect(d !== undefined, p + ' on ' + s).toBe(holds);
    if (d) expect(d.parents).toEqual([]);
    return checked;
  };
}
it('shares genuinely identical ranges, including segments in the other order', () => {
  const r = createRng(511);
  for (let i = 0; i < 48; i++) {
    const f = new Figure()
      .point('A', -2 - r.nextInt(8), r.nextInt(10))
      .point('B', 4 + r.nextInt(8), r.nextInt(10))
      .def('s', 'segment', 'B', 'A')
      .def('r', 'ray', 'A', 'B')
      .def('P', 'on', c('segment', 'A', 'B'), n(String(1 + r.nextInt(15)) + '/16'))
      .def('Q', 'on', c('ray', 'A', 'B'), n(2 + r.nextInt(5)))
      .def('l', 'ray', 'B', 'A');
    const read = test(f);
    expect(read('P', 's', true)).toEqual({ value: 'true', rung: 'exact over Q' });
    expect(read('Q', 'r', true)).toEqual({ value: 'true', rung: 'exact over Q' });
    read('Q', 's', false);
    read('Q', 'l', false);
  }
});
it('does not transfer a foot on the extension or a fact on a longer collinear segment', () => {
  const f = new Figure()
    .point('A', 0, 0)
    .point('B', 2, 0)
    .point('X', 5, 2)
    .def('C', 'reflect', 'A', 'B')
    .def('s', 'segment', 'B', 'A')
    .def('F', 'foot', 'X', c('segment', 'A', 'B'))
    .def('P', 'on', c('segment', 'A', 'C'), n('3/4'));
  const read = test(f);
  read('F', 's', false);
  read('P', 's', false);
});
