import { expect, it } from 'vitest';
import { evalClaim } from '../src/eval-claim';
import { c, Figure, n, REGISTRY } from './helpers/build';

function turned(offset: number, side = 1) {
  return new Figure()
    .point('A', offset, offset)
    .point('B', offset + side, offset)
    .def('C', 'rotate', 'B', 'A', n(60));
}

it('declines both a false negative and a false positive after large translations', () => {
  const f = turned(1_000_000_000);
  const length = f.claim('length', 'A', 'B', 'A', 'C', n(1));
  const angle = f.claim('dangle_lines', c('line', 'A', 'B'), c('line', 'A', 'C'), n(60));
  const g = turned(10_000_000_000).def('D', 'rotate', 'B', 'A', n('60.00001'));
  const equal = g.claim('equal', 'C', 'D');
  const uncertain = { value: 'undefined', status: 'ill-conditioned' };
  expect(evalClaim(f.doc, length, REGISTRY)).toMatchObject(uncertain);
  expect(evalClaim(f.doc, angle, REGISTRY)).toMatchObject(uncertain);
  expect(evalClaim(g.doc, equal, REGISTRY)).toMatchObject(uncertain);
});

it('still gives exact answers at a large offset', () => {
  const t = 10_000_000_000;
  const f = turned(t).point('D', t, t + 1);
  const legs = f.claim('length', 'A', 'B', 'A', 'D', n(1));
  const diagonal = f.claim('length', 'A', 'B', 'B', 'D', n(1));
  expect(evalClaim(f.doc, legs, REGISTRY)).toEqual({ value: 'true', rung: 'exact over Q' });
  expect(evalClaim(f.doc, diagonal, REGISTRY)).toEqual({ value: 'false', rung: 'exact over Q' });
});

it('keeps ordinary and small figures with resolvable inputs', () => {
  for (const [t, side] of [
    [0, 1],
    [2, 0.01],
    [-20, 5],
  ] as const) {
    const f = turned(t, side);
    const id = f.claim('length', 'A', 'B', 'A', 'C', n(1));
    expect(evalClaim(f.doc, id, REGISTRY)).toEqual({ value: 'true', rung: 'numeric' });
  }
});
