/** ADR-0120. Tangencies use carriers. Circle membership still honours the arc. */
import { expect, it } from 'vitest';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { evalClaim } from '@geomira/claims/eval-claim';
import { createRng } from '@geomira/num/rng';
import { ONE } from '@geomira/num/rational';
import { c, Figure, n, near } from '../../claims/test/helpers/build';
import { withFact } from '../src/confirm';
import { knowledgeSteps } from '../src/derive';
import { drain } from '../src/ticking';
import { REGISTRY } from './helpers';

const kinds = claimKindRegistry();
function check(f: Figure, premises: string[][] = []) {
  const args = (xs: string[]) => xs.map((x) => ({ id: f.id(x) }));
  const extra = premises.map(([kind, ...rest], i) => ({
    kind: kind ?? '',
    args: args(rest),
    key: 'premise-' + String(i),
  }));
  const k = drain(knowledgeSteps(f.doc, REGISTRY, kinds, { extra }));
  return (kind: string, ...names: string[]) => {
    const data = { kind, args: args(names) };
    const w = withFact(f.doc, data);
    const checked = evalClaim(w.doc, w.id, REGISTRY);
    const d = k.explain(data);
    if (d) expect(checked.value, kind + ' ' + names.join(' ')).toBe('true');
    return { d, checked };
  };
}
it('uses the perpendicular to a radius at a common point and the converse for a known tangent', () => {
  const r = createRng(6410);
  for (let i = 0; i < 48; i++) {
    const f = new Figure()
      .point('A', r.nextInt(6) - 9, 0)
      .point('B', r.nextInt(6) + 5, 0)
      .point('O', r.nextInt(11) - 5, 1 + r.nextInt(10))
      .def('s', 'segment', 'B', 'A')
      .def('F', 'foot', 'O', 'A', 'B')
      .def('w', 'circle', 'O', 'F')
      .def('c', 'incircle', 'O', 'B', 'A')
      .def('K', 'foot', c('center', 'c'), c('line', 'A', 'B'))
      .def('d', 'excircle', 'O', 'A', 'B')
      .def('J', 'excenter', 'O', 'A', 'B')
      .def('X', 'foot', 'J', 'A', 'B');
    const read = check(f);
    const t = read('tangent', 's', 'w');
    expect(t.checked).toEqual({ value: 'true', rung: 'exact over Q' });
    expect(t.d?.parents).toEqual([]);
    for (const [p, w] of [
      ['K', 'c'],
      ['X', 'd'],
    ] as const) {
      const x = read('on', p, w);
      expect(x.d?.parents).toEqual([]);
      expect(x.d?.steps.at(-1)?.rule).toMatch(/contact/i);
    }
  }
}, 60000);

it('detects internal and external contact from collinear centers through a shared point', () => {
  const r = createRng(1235);
  for (let i = 0; i < 60; i++) {
    const f = new Figure()
      .point('O', r.nextInt(5), r.nextInt(3))
      .point('Q', 6 + r.nextInt(8), r.nextInt(10))
      .def('T', 'on', c('line', 'O', 'Q'), n(i % 2 ? '1/3' : '5/3'))
      .def('u', 'circle', 'O', 'T')
      .def('v', 'circle', 'Q', 'T');
    const { d, checked } = check(f)('tangent', 'v', 'u');
    expect(checked).toEqual({ value: 'true', rung: 'exact over Q' });
    expect(d?.parents).toEqual([]);
  }
});

it('records a shown tangency as a premise for the foot and refuses it without that premise', () => {
  const f = new Figure()
    .point('A', 0, 0)
    .point('B', 4, 0)
    .point('O', 1, 5)
    .def('l', 'line', 'A', 'B')
    .def('w', 'circle', 'O', n(5))
    .def('F', 'foot', 'O', 'l');
  expect(check(f)('on', 'F', 'w').d).toBeUndefined();
  expect(check(f, [['tangent', 'l', 'w']])('on', 'F', 'w').d?.parents).toEqual(['premise-0']);
});

it('does not infer contact from a common point alone, coincident circles or almost collinear centers', () => {
  const f = new Figure()
    .point('A', 0, 0)
    .point('B', 4, 0)
    .point('T', 2, '1/1000000')
    .def('u', 'circle', 'A', 'T')
    .def('v', 'circle', 'B', 'T')
    .def('w', 'circle', 'A', 'T')
    .def('l', 'line', 'A', 'B')
    .def('P', 'intersect', 'l', 'u', near('T'));
  const read = check(f);
  expect(read('tangent', 'u', 'v').d).toBeUndefined();
  expect(read('tangent', 'u', 'w').d).toBeUndefined();
  expect(read('tangent', 'l', 'u').d).toBeUndefined();
  expect(read('on', 'B', 'u').d).toBeUndefined();
});

it('an endpoint of an equal radius on the other side need not belong to an arc', () => {
  const f = new Figure()
    .point('A', -3, 0)
    .point('B', 0, 3)
    .point('C', 3, 0)
    .def('w', 'circumcircle', 'A', 'B', 'C')
    .def('u', 'arc', 'A', 'B', 'C')
    .def('O', 'center', 'w')
    .def('P', 'reflect', 'B', 'O');
  const read = check(f);
  expect(read('on', 'P', 'w').d).toBeDefined();
  expect(read('on', 'P', 'u').checked.value).toBe('false');
  expect(read('on', 'P', 'u').d).toBeUndefined();
});

it('recognizes equal contact radii of in- and excircles', () => {
  const rng = createRng(7905);
  for (let i = 0; i < 28; i++) {
    const f = new Figure()
      .point('A', rng.nextInt(8), 5 + rng.nextInt(7))
      .point('B', -4, 0)
      .point('C', 5, 0)
      .def('w', i % 2 ? 'incircle' : 'excircle', 'A', 'B', 'C')
      .def('I', 'center', 'w')
      .def('K', 'foot', 'I', 'A', 'B')
      .def('L', 'foot', 'I', 'A', 'C');
    const k = drain(knowledgeSteps(f.doc, REGISTRY, kinds));
    const data = {
      kind: 'length',
      args: [...Array.from('IKLI', (z) => ({ id: f.id(z) })), { lit: ONE }],
    };
    const w = withFact(f.doc, data);
    expect(evalClaim(w.doc, w.id, REGISTRY).value).toBe('true');
    expect(k.explain(data)?.parents).toEqual([]);
  }
});
