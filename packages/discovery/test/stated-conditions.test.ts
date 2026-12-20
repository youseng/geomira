import { evalClaim } from '@geomira/claims/eval-claim';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { ONE, fromInteger } from '@geomira/num/rational';
import { createRng } from '@geomira/num/rng';
import { expect, it } from 'vitest';
import { Figure, c, n, type Arg } from '../../claims/test/helpers/build';
import { withFact } from '../src/confirm';
import type { FactData } from '../src/closure-data';
import { knowledgeSteps } from '../src/derive';
import { statedRight } from '../src/right-condition';
import { drain } from '../src/ticking';
import { REGISTRY as registry } from './helpers';

const kinds = claimKindRegistry();
const text = (value: string) => ({ kind: 'str' as const, value });
function sample(type: string, k: Arg, offset = 0, mirror = 1, size = 1, continuum = false) {
  const f = new Figure();
  const at = (name: string, x: number, y: number) =>
    f.point(name, x * size + offset, y * size * mirror);
  at('A', 0, 0);
  at('B', 6, 0);
  at('H', 3, -1);
  at('K', 3, 9);
  at('U', 7, -1);
  at('V', 4, -1);
  at('W', 4, 3);
  at('T', 3, 5);
  f.def('l', 'line', 'H', 'K').def('m', 'line', 'B', 'V');
  f.def(
    'path',
    'condition_path',
    text(type + '/near/all/unrelated/primary'),
    'A',
    'B',
    k,
    !continuum && ['quotient', 'ratio', 'vertex', 'equal'].includes(type) ? 'm' : 'l',
    n(-1),
    'U',
    'A',
    'A',
    'T',
  ).def('X', 'condition_member', 'path', text('choose'));
  const ids = (...names: string[]) => names.map((x) => ({ id: f.id(x) }));
  const check = (fact: FactData) => {
    const w = withFact(f.doc, fact);
    const value = evalClaim(w.doc, w.id, registry).value;
    const d = drain(knowledgeSteps(f.doc, registry, kinds)).explain(fact);
    return { value, d };
  };
  return { f, ids, check };
}

it('recognizes the requested ordinary angle for a variable vertex or a variable endpoint', () => {
  const rng = createRng(842);
  for (let i = 0; i < 40; i++)
    for (const type of ['angle', 'vertex']) {
      const { ids, check } = sample(
        type,
        c('angle', 'U', 'V', 'W'),
        rng.nextInt(20),
        i % 2 ? 1 : -1,
        1 + rng.nextInt(15),
      );
      const left = type === 'angle' ? ['A', 'X', 'B'] : ['X', 'A', 'B'];
      const r = check({ kind: 'angle_eq', args: ids(...left, 'U', 'V', 'W') });
      expect(r.value, type).toBe('true');
      expect(r.d?.cost, type).toBe(0);
      expect(r.d?.parents).toEqual([]);
      expect(check({ kind: 'angle_eq', args: ids(...left, 'V', 'U', 'W') }).d).toBeUndefined();
    }
});

it('distinguishes a literal degree count or another angle from a matching reference', () => {
  for (const k of [n(90), c('angle', 'V', 'U', 'W')]) {
    const { ids, check } = sample('angle', k);
    expect(check({ kind: 'angle_eq', args: ids('A', 'X', 'B', 'U', 'V', 'W') }).d).toBeUndefined();
  }
});

it('reads collinearity, equality, a measured radius and exact positive ratios without selecting the wrong branch', () => {
  const rng = createRng(844);
  for (let i = 0; i < 16; i++) {
    const s = (type: string, k: Arg = n(1)) =>
      sample(type, k, rng.nextInt(16), i % 2 ? -1 : 1, 1 + rng.nextInt(8));
    const line = s('collinear');
    const col = line.check({ kind: 'collinear', args: line.ids('A', 'B', 'X') });
    expect(col.value).toBe('true');
    expect(col.d?.cost).toBe(0);
    for (const type of ['radius', 'equal', 'ratio', 'quotient']) {
      const { ids, check } = s(
        type,
        type === 'radius' ? c('dist', 'U', 'W') : type === 'equal' ? n(1) : n(2),
      );
      const right = type === 'radius' ? ['U', 'W'] : ['B', 'X'];
      const k = type === 'radius' || type === 'equal' ? ONE : fromInteger(2);
      const r = check({ kind: 'length', args: [...ids('A', 'X', ...right), { lit: k }] });
      expect(r.value, type).toBe('true');
      expect(r.d?.cost, type).toBe(0);
      const wrong = check({
        kind: 'length',
        args: [...ids('A', 'X', ...right), { lit: fromInteger(3) }],
      });
      expect(wrong.d, type).toBeUndefined();
    }
  }
});

it('does not use an undefined isolated choice on a whole line of solutions', () => {
  const { ids, check } = sample('equal', n(1), 0, 1, 1, true);
  const { value, d } = check({ kind: 'length', args: [...ids('A', 'X', 'B', 'X'), { lit: ONE }] });
  expect(value).toBe('undefined');
  expect(d).toBeUndefined();
});

it('takes the sign of each ordinary angle from its actual arms, including after reflection', () => {
  for (const mirror of [1, -1]) {
    for (const ref of [
      ['U', 'V', 'T'],
      ['T', 'V', 'U'],
    ]) {
      const { ids, check } = sample('angle', c('angle', ...ref), 12, mirror);
      const directed = (a: string, b: string) =>
        check({ kind: 'dangle', args: [{ lit: ONE }, ...ids('A', 'X', 'B', a, 'V', b)] });
      const same = directed('U', 'T');
      expect(same.value).toBe('true');
      expect(same.d?.steps.map((s) => s.rule)).toContain('Stated angle condition');
      expect(directed('T', 'U').d).toBeUndefined();
    }
  }
});

it('uses a literal right angle at the requested vertex after reflecting or scaling', () => {
  const rng = createRng(23012);
  for (let i = 0; i < 24; i++) {
    for (const type of ['angle', 'vertex']) {
      const { f, ids, check } = sample(
        type,
        n(90),
        rng.nextInt(20),
        i % 2 ? 1 : -1,
        1 + rng.nextInt(7),
      );
      f.def('p', 'line', 'A', 'X').def('q', 'line', type === 'angle' ? 'X' : 'A', 'B');
      const target = check({ kind: 'perpendicular', args: ids('p', 'q') });
      expect(target.value).toBe('true');
      expect(target.d?.steps.map((s) => s.rule)).toContain(
        'Right angle specified by the construction',
      );
      const wrong = type === 'angle' ? 'A' : 'X';
      f.def('r', 'line', wrong, 'B');
      expect(check({ kind: 'perpendicular', args: ids('p', 'r') }).d).toBeUndefined();
    }
  }
});

it('combines a stated right angle and a foot to put four points on one circle', () => {
  for (const d of [1, -1]) {
    const { f, ids, check } = sample('angle', n(90), 4, d);
    f.def('F', 'foot', 'A', 'B', 'W');
    const target = check({ kind: 'concyclic', args: ids('A', 'X', 'F', 'B') });
    expect(target.value).toBe('true');
    expect(target.d?.steps.map((s) => s.rule)).toContain(
      'Right angle specified by the construction',
    );
  }
});

it('does not read a rounded or unrelated measurement as a stated right angle', () => {
  for (const k of [n(89), n('89.9999999999999999999'), c('angle', 'U', 'V', 'W'), n(91)]) {
    const { f, ids, check } = sample('angle', k);
    f.def('p', 'line', 'A', 'X').def('q', 'line', 'X', 'B');
    const result = check({ kind: 'perpendicular', args: ids('p', 'q') });
    expect(result.d).toBeUndefined();
  }
});

it('reuses the same diameter to explain a different inscribed angle', () => {
  for (const d of [1, -1]) {
    const { f, ids, check } = sample('angle', n(90), 4, d);
    f.def('F', 'foot', 'A', 'B', 'W').def('r', 'line', 'A', 'X').def('s', 'line', 'X', 'B');
    const target = check({
      kind: 'dangle',
      args: [{ lit: ONE }, ...ids('A', 'X', 'F', 'A', 'B', 'F')],
    });
    expect(target.value).toBe('true');
    expect(target.d?.steps.map((s) => s.rule)).toContain(
      'Right angle specified by the construction',
    );
    expect(
      check({ kind: 'dangle', args: [{ lit: ONE }, ...ids('A', 'X', 'F', 'F', 'B', 'A')] }).d,
    ).toBeUndefined();
  }
});

it('accepts a doubled right angle without treating other supplementary angles as right', () => {
  const base = { claim: 'angle_sum', origin: 'condition_path' };
  const first = ['a', 'p', 'b'];
  const total = (other: string[], k = 'q180') => ({ ...base, args: [...first, ...other, k] });
  const twice = total(first);
  expect(statedRight(twice)).toEqual({ a: 'a', p: 'p', b: 'b' });
  // Opposite angles on a circle need not be right. Neither do adjacent angles on a line.
  for (const second of [
    ['a', 'q', 'b'],
    ['c', 'p', 'b'],
    ['a', 'p', 'c'],
  ]) {
    expect(statedRight(total(second))).toBeUndefined();
  }
  expect(statedRight(total(first, 'q90'))).toBeUndefined();
  expect(statedRight({ ...twice, origin: 'circumcircle' })).toBeUndefined();
  expect(statedRight({ ...twice, claim: 'angle_diff' })).toBeUndefined();
});
