/** ADR-0163. The equal-distance locus is a line when the endpoints are distinct. */
import { evalClaim } from '@geomira/claims/eval-claim';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { createRng } from '@geomira/num/rng';
import { expect, it } from 'vitest';
import { c, Figure, n, REGISTRY, type Arg } from '../../claims/test/helpers/build';
import type { FactData } from '../src/closure';
import { asFact, withFact } from '../src/confirm';
import { knowledgeSteps } from '../src/derive';
import { explain, LONG_DERIVATION_COST } from '../src/explain';
import { ProbePool } from '../src/probe-pool';
import { drain } from '../src/ticking';
import { ask } from './inline-check';

const kinds = claimKindRegistry();
const mid = c('midpoint', 'X', 'Y');
const axis = c('line', 'O', 'P');

function equal(f: Figure, a: string) {
  const args = [a, 'X', a, 'Y'].map((x) => ({ id: f.id(x) }));
  return { kind: 'length', key: 'radii at ' + a, args: [...args, { lit: n(1).value }] };
}

function check(f: Figure, extra: FactData[], point: Arg, curve: Arg) {
  const pool = new ProbePool(f.doc, REGISTRY);
  const spec = kinds.get('on');
  if (!spec) throw Error('on');
  const args = [point, curve].map((v) => {
    const t = f.expr(v);
    return { id: t.kind === 'ref' ? t.id : pool.add(t) };
  });
  const g = asFact(pool.candidate(spec, args));
  const k = drain(knowledgeSteps(pool.document(), REGISTRY, kinds, { extra }));
  const route = explain(k, g, new Map([[g.key, args]]));
  for (const v of [...extra, g]) {
    const w = withFact(f.doc, v);
    expect(evalClaim(w.doc, w.id, REGISTRY).value).toBe('true');
  }
  return route;
}

it('the join of distinct centers contains the midpoint of their common chord', () => {
  const rng = createRng(16301);
  for (let i = 0; i < 50; i++) {
    const x = rng.nextInt(14),
      y = rng.nextInt(20),
      s = i % 2 ? -1 : 1;
    const f = new Figure()
      .point('O', x, y)
      .point('X', x + 5, y)
      .def('w', 'circle', 'O', 'X')
      .def('Y', 'on', 'w', n(1), n(s * (1 + rng.nextInt(4))))
      .point('Z', x + 13, y + s * 20)
      .def('P', 'circumcenter', 'X', 'Y', 'Z')
      .def('l', 'line', 'O', 'P');
    expect(ask(f, 'on', mid, i % 3 ? axis : 'l')?.cost).toBeLessThan(LONG_DERIVATION_COST);
    expect(ask(f, 'on', mid, c('line', 'O', 'Z'))).toBeUndefined();
  }
});

it('the normal to a chord through a center also contains its midpoint', () => {
  const rng = createRng(16302);
  for (let i = 0; i < 50; i++) {
    const f = new Figure()
      .point('O', rng.nextInt(11), 0)
      .point('X', 14, 5 + rng.nextInt(10))
      .def('w', 'circle', 'O', 'X')
      .def('Y', 'on', 'w', n(2), n((i % 2 ? -1 : 1) * (1 + rng.nextInt(6))))
      .def('chord', 'line', 'X', 'Y')
      .def('l', 'perp', 'O', 'chord')
      .def('m', 'parallel', 'O', 'chord');
    expect(ask(f, 'on', mid, 'l')?.cost).toBeLessThan(LONG_DERIVATION_COST);
    expect(ask(f, 'on', mid, 'm')).toBeUndefined();
  }
});

function free(t: number) {
  return new Figure()
    .point('O', 0, 1)
    .point('P', 0, 3 + t)
    .point('X', -4, 0)
    .point('Y', 4, 0);
}

it('both distance equalities are required, including for the internal bisector', () => {
  const rng = createRng(16303);
  for (let i = 0; i < 30; i++) {
    const f = free(rng.nextInt(18));
    const atO = equal(f, 'O'),
      atP = equal(f, 'P');
    const pairs = [
      [mid, axis],
      ['P', c('bisector', 'Y', 'O', 'X')],
    ] as const;
    for (const [p, l] of pairs) {
      expect(check(f, [atP, atO], p, l)?.parents.slice().sort()).toEqual([atO.key, atP.key]);
      expect(check(f, [atP], p, l)).toBeUndefined();
      expect(check(f, [atO], p, l)).toBeUndefined();
    }
  }
});

it('a range, a coincident pair and an external bisector give no shortcut', () => {
  const f = free(4).def('s', 'segment', 'O', 'P').def('r', 'ray', 'O', 'P');
  const pool = new ProbePool(f.doc, REGISTRY);
  const spec = kinds.get('on');
  if (!spec) throw Error('on');
  const m = pool.add(f.expr(mid));
  const k = drain(
    knowledgeSteps(pool.document(), REGISTRY, kinds, { extra: [equal(f, 'P'), equal(f, 'O')] }),
  );
  for (const line of ['s', 'r']) {
    const args = [{ id: m }, { id: f.id(line) }];
    const g = asFact(pool.candidate(spec, args));
    expect(explain(k, g, new Map([[g.key, args]]))).toBeUndefined();
  }
  expect(ask(f, 'on', c('midpoint', 'Y', 'Y'), axis)).toBeUndefined();
  expect(ask(f, 'on', 'P', c('ext_bisector', 'X', 'O', 'Y'))).toBeUndefined();
});

function byBisector(f: Figure, extra: FactData[]) {
  const k = drain(knowledgeSteps(f.doc, REGISTRY, kinds, { extra }));
  const g = equal(f, 'P');
  const w = withFact(f.doc, g);
  return { result: evalClaim(w.doc, w.id, REGISTRY), route: k.explain(g) };
}

it('the internal bisector in an isosceles triangle is an equidistance locus', () => {
  const rng = createRng(16304);
  for (let i = 0; i < 60; i++) {
    const f = free(rng.nextInt(22)).def(
      'l',
      'bisector',
      ...(i % 2 ? ['X', 'O', 'Y'] : ['Y', 'O', 'X']),
    );
    const legs = equal(f, 'O');
    const on = {
      kind: 'on',
      args: [{ id: f.id('P') }, { id: f.id('l') }],
      key: 'point on bisector',
    };
    for (const g of [on, legs]) {
      const w = withFact(f.doc, g);
      expect(evalClaim(w.doc, w.id, REGISTRY).value).toBe('true');
    }
    const { result, route } = byBisector(f, [legs, on]);
    expect(result).toEqual({ value: 'true', rung: 'exact over Q' });
    expect(route?.parents.slice().sort()).toEqual([on.key, legs.key]);
    expect(byBisector(f, [on]).route).toBeUndefined();
    expect(byBisector(f, [legs]).route).toBeUndefined();
  }
});
it('external bisectors and unrelated bisectors through the same vertex do not work', () => {
  const f = new Figure()
    .point('O', 0, 1)
    .point('X', -4, 0)
    .point('Y', 4, 0)
    .point('A', 1, -3)
    .def('l', 'ext_bisector', 'X', 'O', 'Y')
    .def('m', 'bisector', 'X', 'O', 'A')
    .def('P', 'on', 'l', n(2));
  const g = byBisector(f, [equal(f, 'O')]);
  expect(g.result.value).toBe('false');
  expect(g.route).toBeUndefined();
  const other = new Figure()
    .point('O', 0, 1)
    .point('X', -4, 0)
    .point('Y', 4, 0)
    .point('A', 1, -3)
    .def('m', 'bisector', 'X', 'O', 'A')
    .def('P', 'on', 'm', n(2));
  const h = byBisector(other, [equal(other, 'O')]);
  expect(h.result.value).toBe('false');
  expect(h.route).toBeUndefined();
});
