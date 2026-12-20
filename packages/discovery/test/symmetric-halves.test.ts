/** ADR-0241. Similar-looking drawings without an axis or midpoint give no witness. */
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { evalClaim } from '@geomira/claims/eval-claim';
import { createRng } from '@geomira/num/rng';
import { expect, it } from 'vitest';
import { c, Figure, REGISTRY, n, q } from '../../claims/test/helpers/build';
import { withFact } from '../src/confirm';
import { knowledgeSteps } from '../src/derive';
import { LONG_DERIVATION_COST } from '../src/explain';
import { drain } from '../src/ticking';

const kinds = claimKindRegistry();
function queries(f: Figure) {
  const k = drain(knowledgeSteps(f.doc, REGISTRY, kinds));
  return (names: string, factor: string) => {
    const ids = Array.from(names, (name) => ({ id: f.id(name) }));
    const target = { kind: 'length', args: [...ids, { lit: q(factor) }] };
    const w = withFact(f.doc, target);
    const result = evalClaim(w.doc, w.id, REGISTRY);
    const d = k.explain(target);
    if (d) {
      expect(result).toEqual({ value: 'true', rung: 'exact over Q' });
      expect(d.parents).toEqual([]);
      expect(k.derives(target)).toBeDefined();
    }
    return { d, result };
  };
}

it('combines a perpendicular bisector with either half of the equal side', () => {
  const rng = createRng(241);
  for (let i = 0; i < 48; ++i) {
    const f = new Figure()
      .point('X', -2 - rng.nextInt(11), rng.nextInt(5))
      .point('Y', 2 + rng.nextInt(13), rng.nextInt(5))
      .def('l', 'perp_bisector', 'X', 'Y')
      .def('V', 'on', 'l', n((1 + rng.nextInt(11)) * (i % 2 ? -1 : 1)))
      .def('M', 'midpoint', 'V', 'Y');
    const check = queries(f);
    for (const [names, factor] of [
      ['XVVM', '2'],
      ['VXMY', '2'],
      ['YMXV', '1/2'],
      ['MVVX', '1/2'],
    ] as const) {
      const { d, result } = check(names, factor);
      expect(result).toEqual({ value: 'true', rung: 'exact over Q' });
      expect(d?.cost).toBeLessThan(LONG_DERIVATION_COST);
      expect(d?.steps.map((x) => x.rule)).toContain('Half of an equal segment');
    }
    expect(check('VXMY', '3').d).toBeUndefined();
    expect(check('YXMV', '2').d).toBeUndefined();
  }
});

it('requires both an established equality and a real midpoint', () => {
  const f = new Figure()
    .point('X', -2, 0)
    .point('Y', 2, 0)
    .def('l', 'perp_bisector', 'X', 'Y')
    .def('P', 'on', 'l', n(3))
    .point('V', 0, 6)
    .def('M', 'midpoint', 'V', 'Y')
    .point('N', 1, 3);
  const check = queries(f);
  expect(check('VXVM', '2').result.value).toBe('true');
  expect(check('VXVM', '2').d).toBeUndefined();
  expect(check('PXPN', '2').d).toBeUndefined();
  expect(check('XXVM', '2').d).toBeUndefined();
});

it('does not substitute another glider sharing the same expression into the axis', () => {
  function query(move?: string) {
    const f = new Figure().point('O', 0, 0).point('B', 3, -4).def('w', 'circle', 'O', 'B');
    const a = f.expr(c('on', 'w', n('1/2')));
    f.def('l', 'bisector', a, 'O', 'B')
      .def('P', 'on', 'l', n(2))
      .add('A', move === undefined ? a : c('on', 'w', n(move)))
      .def('M', 'midpoint', 'P', 'B');
    return queries(f)('APPM', '2');
  }
  expect(query('1/3').result.value).toBe('false');
  expect(query('1/2').d).toBeUndefined();
  expect(query().d).toBeUndefined();
});
