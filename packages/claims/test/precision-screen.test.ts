import { expect, it } from 'vitest';
import { claimKind } from '../src/kinds';
import { screenFigure } from '../src/screen';
import { evalClaim } from '../src/eval-claim';
import { Figure, n, q, REGISTRY } from './helpers/build';

it('uses exact lengths when a translated figure loses its numeric noise floor', () => {
  const t = 10_000_000_000;
  const f = new Figure()
    .point('A', t, t)
    .point('B', t + 1, t)
    .point('D', t, t + 1)
    .def('C', 'rotate', 'B', 'A', n(60));
  const s = screenFigure(f.doc, REGISTRY, 13);
  const length = claimKind('length');
  if ('reason' in s || !length) throw new Error('Invalid fixture');
  const check = (u: string, v: string) => {
    const points = ['A', 'B', u, v].map((name) => ({ id: f.id(name) }));
    return s.decide(length, [...points, { lit: q(1) }]).kind;
  };
  expect(check('A', 'D')).toBe('true');
  expect(check('B', 'D')).toBe('false');
  expect(check('A', 'C')).toBe('ill-conditioned');
  expect(check('A', 'D')).toBe('true');
});

it('the finder cannot infer equality when the perturbations have rounded away', () => {
  const t = 10_000_000_000;
  const f = new Figure()
    .point('A', t, t)
    .point('B', t + 1, t)
    .def('C', 'rotate', 'B', 'A', n(60))
    .def('D', 'rotate', 'B', 'A', n('60.00001'));
  const s = screenFigure(f.doc, REGISTRY, 7);
  const equal = claimKind('equal');
  if ('reason' in s || !equal) throw new Error('Invalid fixture');
  expect(s.decide(equal, [{ id: f.id('C') }, { id: f.id('D') }]).kind).toBe('ill-conditioned');
});

it('a distant spectator cannot suppress an ordinary claim or its finder result', () => {
  const f = new Figure()
    .point('A', 0, 0)
    .point('B', 1, 0)
    .def('C', 'rotate', 'B', 'A', n(60))
    .def('X', 'divide', 'A', 'B', n(10_000_000_000));
  const id = f.claim('length', 'A', 'B', 'A', 'C', n(1));
  const s = screenFigure(f.doc, REGISTRY, 3);
  const length = claimKind('length');
  if ('reason' in s || !length) throw new Error('Invalid fixture');
  const sides = ['A', 'B', 'A', 'C'].map((name) => ({ id: f.id(name) }));
  expect(s.decide(length, [...sides, { lit: q(1) }]).kind).toBe('true');
  expect(evalClaim(f.doc, id, REGISTRY)).toEqual({ value: 'true', rung: 'numeric' });
});

it('the upper part of the accepted coordinate range still permits a finite angle check', () => {
  const f = new Figure()
    .point('A', 0, 0)
    .point('B', 10 ** 60, 0)
    .def('C', 'rotate', 'B', 'A', n(60));
  const id = f.claim('angle_eq', 'A', 'B', 'C', 'A', 'C', 'B');
  expect(evalClaim(f.doc, id, REGISTRY)).toEqual({ value: 'true', rung: 'numeric' });
});

it('keeps the kernel limit on oversize coordinates', () => {
  const f = new Figure()
    .point('A', 0, 0)
    .point('B', 10 ** 90, 0)
    .def('C', 'rotate', 'B', 'A', n(60));
  const id = f.claim('angle_eq', 'A', 'B', 'C', 'A', 'C', 'B');
  const result = evalClaim(f.doc, id, REGISTRY);
  expect(result).toMatchObject({ value: 'undefined', status: 'undefined' });
  expect(result).toHaveProperty('reason', expect.stringContaining('too large'));
});
