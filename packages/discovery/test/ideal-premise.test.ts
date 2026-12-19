/** ADR-0134. A point at infinity in the drawing may be finite in the construction. */
import { expect, it } from 'vitest';
import { evalClaim } from '@geomira/claims/eval-claim';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { createRng } from '@geomira/num/rng';
import { c, Figure } from '../../claims/test/helpers/build';
import { withFact } from '../src/confirm';
import { knowledgeSteps } from '../src/derive';
import { drain } from '../src/ticking';
import { REGISTRY as registry } from './helpers';

const kinds = claimKindRegistry();

function image(f: Figure) {
  f.def('l', 'line', 'B', 'C').def('g', 'send_to_infinity', 'l').def('Y', 'apply', 'g', 'X');
  const data = { kind: 'on', args: ['Y', 'l'].map((t) => ({ id: f.id(t) })) };
  const w = withFact(f.doc, data);
  const checked = evalClaim(w.doc, w.id, registry);
  const kn = drain(knowledgeSteps(f.doc, registry, kinds));
  return {
    checked,
    d: kn.explain(data),
    rule: kn.derives(data),
    type: kn.closure.terms.checked?.values.get(f.id('X'))?.kind,
  };
}

it.each(['1.0000000000000001', '1'])(
  'does not read a projective premise from the drawing at height %s',
  (h) => {
    const f = new Figure()
      .point('A', 0, 0)
      .point('B', 1, 0)
      .point('C', 0, 1)
      .point('D', 1, h)
      .def('a', 'line', 'A', 'B')
      .def('b', 'line', 'C', 'D')
      .def('X', 'intersect', 'a', 'b');
    const r = image(f);
    expect(r.type).toBe('ideal_point');
    expect(r.checked).toEqual({ rung: 'exact over Q', value: h === '1' ? 'true' : 'false' });
    expect(r.d).toBeUndefined();
    expect(r.rule).toBeUndefined();
  },
);

it('requires a construction of the midpoint and rejects an independently positioned third point', () => {
  for (const offset of ['0.5', '0.50000000000000001']) {
    const f = new Figure()
      .point('A', 0, 0)
      .point('B', 1, 0)
      .point('C', 0, 1)
      .point('M', offset, 0)
      .def('X', 'harmonic_conjugate', 'A', 'B', 'M');
    const r = image(f);
    expect(r.type).toBe('ideal_point');
    expect(r.d).toBeUndefined();
    expect(r.rule).toBeUndefined();
  }
});

it('keeps harmonic midpoints and intersections with constructed parallels', () => {
  const rng = createRng(345);
  for (let i = 0; i < 48; i++) {
    const x = rng.nextInt(9),
      y = rng.nextInt(22),
      s = (i % 2 ? 1 : -1) * (1 + rng.nextInt(12));
    const f = new Figure()
      .point('A', x, y)
      .point('B', x + s, y)
      .point('C', x, y + 3 * s);
    if (i % 4 < 2)
      f.def('a', 'line', 'A', 'B').def('b', 'parallel', 'C', 'a').def('X', 'intersect', 'a', 'b');
    else f.def('X', 'harmonic_conjugate', 'A', 'B', c('midpoint', 'A', 'B'));
    const r = image(f);
    expect(r.type).toBe('ideal_point');
    expect(r.checked).toEqual({ rung: 'exact over Q', value: 'true' });
    expect(r.d?.parents).toEqual([]);
    expect(r.d?.steps.at(-1)?.output).toBeDefined();
    expect(r.d?.steps.some((t) => t.rule.includes('infinity'))).toBe(true);
  }
});
