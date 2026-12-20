/** ADR-0264. The foot at the crossing of two perpendicular lines through antipodes. */
import { evalClaim } from '@geomira/claims/eval-claim';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { createRng } from '@geomira/num/rng';
import { expect, it } from 'vitest';
import { c, Figure, n, REGISTRY } from '../../claims/test/helpers/build';
import { lawCount } from '../../claims/test/helpers/laws';
import { asFact, withFact } from '../src/confirm';
import { find } from '../src/find';
import { knowledgeSteps } from '../src/derive';
import { explain, LONG_DERIVATION_COST } from '../src/explain';
import { ProbePool } from '../src/probe-pool';
import { drain } from '../src/ticking';
import { statement } from './configuration-library-helpers';

const kinds = claimKindRegistry();
function check(f: Figure, p: string, a: string, b: string, known: boolean) {
  const pool = new ProbePool(f.doc, REGISTRY);
  const kind = kinds.get('on');
  if (!kind) throw Error('on');
  const foot = pool.add(f.expr(c('foot', p, a, b)));
  const args = [{ id: foot }, { id: f.id('w') }];
  const target = asFact(pool.candidate(kind, args));
  const perp = statement(f, ['perpendicular', 'l', 'm']);
  const k = drain(knowledgeSteps(pool.document(), REGISTRY, kinds, { extra: known ? [perp] : [] }));
  const d = explain(k, target, new Map([[target.key, args]]));
  const { doc, id } = withFact(f.doc, target);
  const verdict = evalClaim(doc, id, REGISTRY);
  return { perp, d, verdict, target };
}

/** Two explicit lines through the ends of a diameter. Rotation by
 * multiplying the coordinates by a+ib keeps the equations rational. */
function drawing(a: number, b: number, mirror: boolean, offset = 0) {
  const f = new Figure();
  const add = (name: string, x: number, y: number) =>
    f.point(name, a * x - b * y + 5, b * x + a * y - 2);
  add('A', -5, 0);
  add('P', -7, 6 + offset);
  add('Q', -1, 8);
  if (mirror) {
    add('U', 0, 5);
    add('V', 0, -5);
    f.def('w', 'circumcircle', 'U', 'A', 'V').def('B', 'reflect', 'A', c('center', 'w'));
  } else {
    add('B', 5, 0);
    f.def('w', 'diameter_circle', 'B', 'A');
  }
  return f.def('l', 'line', 'Q', 'A').def('m', 'line', 'B', 'P');
}

it('keeps the displayed perpendicular as a parent in both projections', () => {
  const rng = createRng(26424);
  for (let i = 0; i < lawCount(24); i++)
    for (const sign of [-1, 1]) {
      const f = drawing(sign * (1 + rng.nextInt(7)), rng.nextInt(11) - 5, i % 2 === 0);
      for (const [p, a, b] of [
        ['P', 'A', 'Q'],
        ['Q', 'P', 'B'],
      ] as const) {
        const { d, perp, verdict } = check(f, p, a, b, true);
        expect(verdict).toEqual({ value: 'true', rung: 'exact over Q' });
        expect(d?.parents).toEqual([perp.key]);
        expect(d?.cost).toBeLessThan(LONG_DERIVATION_COST);
        expect(
          d?.steps.some((s) => s.rule.includes('Perpendiculars through diameter endpoints')),
        ).toBe(true);
      }
    }
}, 60_000);

it('uses neither a right-looking crossing nor an unrelated line', () => {
  for (const mirrored of [true, false]) {
    const f = drawing(-3, 2, mirrored);
    expect(check(f, 'P', 'Q', 'A', false).d).toBeUndefined();
    const g = drawing(-3, 2, mirrored, 1);
    const off = check(g, 'P', 'Q', 'A', false);
    expect(off.verdict.value).toBe('false');
    expect(off.d).toBeUndefined();
  }
});

function semicircle(y: number, sign: number) {
  return new Figure()
    .point('A', -5, 0)
    .point('U', 0, sign * 5)
    .point('V', 5, 0)
    .point('Q', 5, y)
    .def('w', 'arc', 'A', 'U', 'V')
    .def('B', 'reflect', 'A', c('center', 'w'))
    .def('l', 'line', 'A', 'Q')
    .def('m', 'perp', 'B', 'l')
    .def('P', 'on', 'm', n('1/5'));
}

it('does not infer membership of an arc from the supporting circle, in either direction', () => {
  for (const y of [-10, -5, 5, 10])
    for (const sign of [-1, 1]) {
      const f = semicircle(y, sign);
      for (const p of ['B', 'P']) {
        const { d, verdict } = check(f, p, 'A', 'Q', false);
        expect(verdict).toEqual({ value: y * sign > 0 ? 'true' : 'false', rung: 'exact over Q' });
        expect(d).toBeUndefined();
      }
    }
});

it('keeps the checked foot on a semicircle visible and rejects the other half', () => {
  for (const sign of [-1, 1]) {
    const f = semicircle(5, sign);
    const { target } = check(f, 'P', 'A', 'Q', false);
    const r = find(
      { kind: 'find', doc: f.doc, seed: 1235, budget: { n: 16 } },
      { registry: REGISTRY },
    );
    if (r.kind !== 'found') throw new Error(r.kind);
    expect(r.facts.some((t) => t.key === target.key)).toBe(sign > 0);
    const built = [...r.construction.shown, ...(r.construction.remaining ?? [])];
    expect(built.some((t) => t.key === target.key)).toBe(false);
  }
}, 60000);
