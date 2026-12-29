import { expect, it } from 'vitest';
import { evalClaim } from '../src/eval-claim';
import { Figure, n, REGISTRY } from './helpers/build';

function distances(x: string) {
  return new Figure()
    .point('A', 0, 0)
    .point('B', 1, 0)
    .point('P', x, 0)
    .def('T', 'rotate', 'P', 'A', n(60));
}

it('a far-away input cannot inflate the noise threshold and establish a false equality', () => {
  const f = distances('1.00002');
  const different = f.claim('length', 'A', 'B', 'A', 'T', n(1));
  const same = f.claim('length', 'A', 'P', 'A', 'T', n(1));
  expect(evalClaim(f.doc, different, REGISTRY)).toEqual({ value: 'false', rung: 'numeric' });
  f.point('X', 5000, 0);
  expect(evalClaim(f.doc, same, REGISTRY)).toEqual({ value: 'true', rung: 'numeric' });
  expect(evalClaim(f.doc, different, REGISTRY)).toEqual({ value: 'false', rung: 'numeric' });
});

it('rotation cannot establish a length or ratio the unrotated points contradict', () => {
  const f = distances('1.000000002');
  const direct = f.claim('length', 'A', 'B', 'A', 'P', n(1));
  expect(evalClaim(f.doc, direct, REGISTRY)).toEqual({ value: 'false', rung: 'exact over Q' });
  for (const id of [
    f.claim('length', 'A', 'B', 'A', 'T', n(1)),
    f.claim('ratio_value', 'A', 'B', 'A', 'T', n(1)),
    f.claim('ratio', 'A', 'B', 'A', 'T', 'A', 'P', 'A', 'P'),
  ])
    expect(evalClaim(f.doc, id, REGISTRY)).toMatchObject({
      value: 'undefined',
      status: 'ambiguous',
    });
});

it('tests distinct endpoints on the scale of their dependencies, including a related far point', () => {
  const f = distances('0.0004');
  const small = f.claim('length', 'A', 'P', 'A', 'P', n(1));
  const exact = { value: 'true', rung: 'exact over Q' };
  expect(evalClaim(f.doc, small, REGISTRY)).toEqual(exact);
  f.point('X', 5000, 0);
  expect(evalClaim(f.doc, small, REGISTRY)).toEqual(exact);
  const mixed = f.claim('length', 'A', 'X', 'A', 'P', n(1));
  expect(evalClaim(f.doc, mixed, REGISTRY)).toMatchObject({
    value: 'undefined',
    status: 'ambiguous',
  });
});
