import { expect, it, vi } from 'vitest';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { Figure, REGISTRY, c, n, q } from '../../claims/test/helpers/build';
import { AngleSources } from '../src/angle-sources';
import { CONST, Lattice } from '../src/lattice';
import { knowledgeSteps } from '../src/derive';
import { drain } from '../src/ticking';

const KINDS = claimKindRegistry();

it('reuses short completed combinations in either sign without changing the signed witness', () => {
  const f = new Figure()
    .point('A', 1, 5)
    .point('B', -3, 0)
    .point('C', 4, 1)
    .def('w', 'circumcircle', 'A', 'B', 'C')
    .add('P', c('on', 'w', n('1/3')));
  const angle = (arms: string) => ({
    kind: 'dangle',
    args: [{ lit: q(1) }, ...arms.split(' ').map((x) => ({ id: f.id(x) }))],
  });
  const forward = angle('A P B A C B');
  const reverse = angle('A C B A P B');
  const make = () => drain(knowledgeSteps(f.doc, REGISTRY, KINDS));
  const k = make();
  const combinations = vi.spyOn(k.lattice, 'combination');
  const a = k.explainCurrent(forward);
  const b = k.explainCurrent(reverse);
  expect(a?.cost).toBe(4);
  expect(b?.cost).toBe(4);
  expect(k.explain(forward)).toEqual(a);
  expect(k.explain(reverse)).toEqual(b);
  expect(combinations).toHaveBeenCalledTimes(1);
  const oppositeOrder = make();
  expect(oppositeOrder.explain(reverse)).toEqual(b);
  expect(oppositeOrder.explain(forward)).toEqual(a);
});

function basis() {
  const l = new Lattice();
  const source = new AngleSources();
  for (let i = 0; i < 9; i++) {
    const v = new Map([[i, 1]]);
    source.names.push('x' + String(i));
    expect(l.insert(v)).toBe(true);
    source.remember(i, { v, rule: 'Given angle relation', inputs: [] });
  }
  return { l, source };
}

it('never promotes an unsafe residue to a direct or cached angle witness', () => {
  const { l, source } = basis();
  source.finish(l);
  for (const n of [1, 2]) {
    const target = new Map([[0, n]]);
    expect(source.combination(target, l)?.cost).toBe(n);
    target.set(CONST, 180 * 2 ** 53);
    expect.soft(source.combination(target, l)).toBeUndefined();
  }
});

it('never caches partial lattices, long combinations, or more than 64 answers', () => {
  const { l, source } = basis();
  const spy = vi.spyOn(l, 'combination');
  const check = (n: number) => {
    expect(source.combination(new Map([[0, n]]), l)?.cost).toBe(n);
  };
  check(2);
  check(2);
  expect(spy).toHaveBeenCalledTimes(2);
  source.finish(l);
  const long = new Map(Array.from({ length: 9 }, (_, i) => [i, 1] as const));
  for (let i = 0; i < 2; ++i) expect(source.combination(long, l)?.cost).toBe(9);
  expect(spy).toHaveBeenCalledTimes(4);
  spy.mockClear();
  for (let i = 2; i <= 65; ++i) check(i);
  check(2);
  expect(spy).toHaveBeenCalledTimes(64);
  check(66);
  check(66);
  expect(spy).toHaveBeenCalledTimes(66);
});
