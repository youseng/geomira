/** ADR-0247. A polar joins contacts, and a shared contact fixes the radical axis. */
import { evalClaim } from '@geomira/claims/eval-claim';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { createRng } from '@geomira/num/rng';
import { expect, it } from 'vitest';
import { c, Figure, REGISTRY } from '../../claims/test/helpers/build';
import { asFact, withFact } from '../src/confirm';
import { knowledgeSteps } from '../src/derive';
import { explain, LONG_DERIVATION_COST } from '../src/explain';
import { ProbePool } from '../src/probe-pool';
import { drain } from '../src/ticking';

const kinds = claimKindRegistry();

function check(
  f: Figure,
  p: string,
  tool: string,
  a: string,
  b: string,
  premises: string[][] = [],
) {
  const pool = new ProbePool(f.doc, REGISTRY);
  const spec = kinds.get('on');
  if (!spec) throw new Error('on');
  const l = pool.add(f.expr(c(tool, a, b)));
  const args = [{ id: f.id(p) }, { id: l }];
  const target = asFact(pool.candidate(spec, args));
  const extra = premises.map(([kind, ...rest]) => ({
    key: [kind, ...rest].join('-'),
    kind: kind ?? '',
    args: rest.map((x) => ({ id: f.id(x) })),
  }));
  const k = drain(knowledgeSteps(pool.document(), REGISTRY, kinds, { extra }));
  const w = withFact(f.doc, target);
  const result = evalClaim(w.doc, w.id, REGISTRY);
  const d = explain(k, target, new Map([[target.key, args]]));
  if (d) {
    expect(result.value).toBe('true');
    const seen = new Set(d.parents);
    for (const step of d.steps) {
      for (const input of step.inputs) expect(seen.has(input)).toBe(true);
      seen.add(step.output);
    }
    expect(d.steps.at(-1)?.output).toBe(target.key);
    expect(d.cost).toBeLessThan(LONG_DERIVATION_COST);
  }
  return { d, result };
}

it('joins both perpendicular contacts of a triangle from the same vertex, in either order', () => {
  const rng = createRng(247);
  for (let i = 0; i < 48; i++) {
    const f = new Figure()
      .point('P', rng.nextInt(7) - 4, 1 + rng.nextInt(8))
      .point('A', -2 - rng.nextInt(10), 0)
      .point('B', 2 + rng.nextInt(10), 0)
      .def('w', i % 2 ? 'incircle' : 'excircle', 'P', 'A', 'B')
      .def('O', i % 2 ? 'incenter' : 'excenter', 'P', 'A', 'B')
      .def('X', 'foot', 'O', 'P', 'A')
      .def('Y', 'foot', 'O', 'B', 'P')
      .def('Q', 'midpoint', 'X', 'Y');
    const { d } = i % 4 < 2 ? check(f, 'Q', 'polar', 'P', 'w') : check(f, 'P', 'polar', 'Q', 'w');
    expect(d?.parents).toEqual([]);
    expect(check(f, 'A', 'polar', 'P', 'w').d).toBeUndefined();
  }
}, 60_000);

const given = [
  ['on', 'Y', 'w'],
  ['tangent', 'l', 'w'],
  ['tangent', 'm', 'w'],
];

function external(s: number, h = -12) {
  return new Figure()
    .point('O', 0, 0)
    .point('P', 25 * s, 0)
    .point('X', 9 * s, 12 * s)
    .point('Y', 9 * s, h * s)
    .def('l', 'line', 'X', 'P')
    .def('m', 'line', 'P', 'Y')
    .def('w', 'circle', 'O', 'X')
    .def('Q', 'midpoint', 'X', 'Y');
}

it('requires two distinct contact points and retains every displayed parent', () => {
  for (const s of [1, -1, 7]) {
    const f = external(s);
    const { d, result } = check(f, 'Q', 'polar', 'P', 'w', given);
    expect(result).toMatchObject({ value: 'true', rung: 'exact over Q' });
    expect(d?.parents.slice().sort()).toEqual(given.map((x) => x.join('-')).sort());
    for (const key of given)
      expect(
        check(
          f,
          'Q',
          'polar',
          'P',
          'w',
          given.filter((x) => x !== key),
        ).d,
      ).toBeUndefined();
    expect(check(external(s, 12), 'Q', 'polar', 'P', 'w', given).d).toBeUndefined();
  }
});

it('uses a single shared tangent contact for the radical axis', () => {
  const rng = createRng(24701);
  for (let i = 0; i < 48; i++) {
    const f = new Figure()
      .point('A', -1 - rng.nextInt(10), 0)
      .point('P', 2 + rng.nextInt(10), 0)
      .point('O', 0, 1 + rng.nextInt(10))
      .def('X', 'foot', 'O', 'P', 'A')
      .def('D', 'reflect', 'O', 'X')
      .def('a', 'circle', 'O', 'X')
      .def('b', 'circle', 'D', 'X');
    const { d, result } = check(f, 'P', 'radical_axis', i % 2 ? 'b' : 'a', i % 2 ? 'a' : 'b');
    expect(result).toMatchObject({ value: 'true', rung: 'exact over Q' });
    expect(d?.parents).toEqual([]);
    expect(check(f, 'O', 'radical_axis', 'a', 'b').d).toBeUndefined();
    expect(check(f, 'P', 'radical_axis', 'a', 'a').d).toBeUndefined();
  }
}, 60_000);

it('declines distinct contacts on one common tangent and a secant through one contact', () => {
  for (const s of [-7, -1, 1, 9]) {
    const f = new Figure()
      .point('P', 4 * s, 0)
      .point('A', -4 * s, 0)
      .point('O', 0, s)
      .point('D', s, -2 * s)
      .def('X', 'foot', 'O', 'A', 'P')
      .def('Y', 'foot', 'D', 'A', 'P')
      .def('a', 'circle', 'O', 'X')
      .def('b', 'circle', 'D', 'Y')
      .def('c', 'circle', 'D', 'X');
    for (const w of ['b', 'c']) {
      const { d, result } = check(f, 'P', 'radical_axis', 'a', w);
      expect(result.value).toBe('false');
      expect(d).toBeUndefined();
    }
  }
});

it('a point on the circle and a different tangent through the pole do not make a contact pair', () => {
  const f = new Figure()
    .point('O', 0, 0)
    .point('P', 25, 0)
    .point('X', 9, 12)
    .point('Y', -12, 9)
    .def('l', 'line', 'X', 'P')
    .def('m', 'line', 'P', 'Y')
    .def('w', 'circle', 'O', 'X')
    .def('Q', 'midpoint', 'X', 'Y');
  const { d, result } = check(f, 'Q', 'polar', 'P', 'w', given.slice(0, 2));
  expect(result.value).toBe('false');
  expect(d).toBeUndefined();
});
