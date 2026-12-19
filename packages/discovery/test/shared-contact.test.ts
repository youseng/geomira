/** ADR-0127. A common radius line must carry a common point of two distinct circles. */
import { evalClaim } from '@geomira/claims/eval-claim';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { createRng } from '@geomira/num/rng';
import { expect, it } from 'vitest';
import { c, Figure, n, near } from '../../claims/test/helpers/build';
import { withFact } from '../src/confirm';
import { knowledgeSteps } from '../src/derive';
import { drain } from '../src/ticking';
import { REGISTRY as registry } from './helpers';

const kinds = claimKindRegistry();

function contact(f: Figure, first: string, second: string, known = false) {
  const tangent = (...labels: string[]) => ({
    kind: 'tangent',
    args: labels.map((l) => ({ id: f.id(l) })),
  });
  const extra = known ? [{ ...tangent('u', 'l'), key: 'given' }] : [];
  const knowledge = drain(knowledgeSteps(f.doc, registry, kinds, { extra }));
  const goal = tangent(first, second);
  const w = withFact(f.doc, goal);
  const checked = evalClaim(w.doc, w.id, registry);
  const d = knowledge.explain(goal);
  if (d) expect(checked.value).toBe('true');
  return { d, checked };
}

it('checks apartness of implicit centers on an actual radius line, in both orders', () => {
  const r = createRng(12701);
  for (let i = 0; i < 40; i++) {
    const s = 1 + r.nextInt(9),
      x = r.nextInt(20),
      y = r.nextInt(20);
    const f = new Figure()
      .point('A', x, y + 5 * s)
      .point('B', x - 3 * s, y - 4 * s)
      .point('C', x + 3 * s, y - 4 * s)
      .def('u', 'circumcircle', 'B', 'C', 'A')
      .def('K', 'midpoint', 'B', 'C')
      .def('L', 'perp_bisector', 'B', 'C')
      .def('T', 'intersect', 'L', 'u', near('A'))
      .def('v', 'diameter_circle', 'T', 'K');
    const { d, checked } = i % 2 ? contact(f, 'u', 'v') : contact(f, 'v', 'u');
    expect(checked.value).toBe('true');
    expect(d?.parents).toEqual([]);
    expect(d?.steps.at(-1)?.rule).toMatch(/center/i);
  }
});

it('uses projection at a known tangent in addition to a shared normal', () => {
  const r = createRng(12702);
  for (let i = 0; i < 32; i++) {
    const h = 20 + r.nextInt(16);
    const f = new Figure()
      .point('A', -5, 0)
      .point('B', 4, 0)
      .point('O', r.nextInt(15) - 6, h)
      .def('l', 'line', 'A', 'B')
      .def('u', 'circle', 'O', n(h))
      .def('T', 'foot', 'O', 'l')
      .def('Q', 'on', c('perp', 'T', 'l'), n(i % 2 ? 1 : -1))
      .def('v', 'circle', 'Q', 'T');
    const shown = i % 2 === 0 ? contact(f, 'u', 'v', true) : contact(f, 'v', 'u', true);
    expect(shown.checked).toEqual({ value: 'true', rung: 'exact over Q' });
    expect(shown.d?.parents).toEqual(['given']);
    expect(contact(f, 'v', 'u').d).toBeUndefined();
  }
});

it('uses a named three-argument foot on one arm to infer the contact on the other', () => {
  const r = createRng(12703);
  for (let i = 0; i < 32; i++) {
    const f = new Figure()
      .point('A', 0, 0)
      .point('B', r.nextInt(5) + 3, 0)
      .point('C', r.nextInt(8), i % 2 ? 5 : -5)
      .def('b', 'bisector', 'B', 'A', 'C')
      .def('I', 'on', 'b', n(1 + r.nextInt(9)))
      .def('K', 'foot', 'I', 'A', 'B')
      .def('u', 'circle', 'I', 'K')
      .def('m', 'line', 'C', 'A');
    const { d, checked } = contact(f, 'm', 'u');
    expect(checked.value).toBe('true');
    expect(d?.parents).toEqual([]);
  }
});

it('rejects overlapping circles with different representations, a missing incidence and an off-center line', () => {
  const f = new Figure()
    .point('A', -4, 0)
    .point('B', 4, 0)
    .point('C', 0, 4)
    .def('u', 'circumcircle', 'B', 'C', 'A')
    .def('v', 'diameter_circle', 'B', 'A')
    .def('w', 'diameter_circle', 'B', 'C')
    .def('K', 'midpoint', 'A', 'B')
    .def('z', 'circle', 'K', n(6));
  for (const b of ['v', 'w', 'z']) expect(contact(f, 'u', b).d).toBeUndefined();
});
