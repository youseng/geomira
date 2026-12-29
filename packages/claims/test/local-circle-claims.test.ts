import { expect, it } from 'vitest';
import { evalClaim } from '../src/eval-claim';
import { along, Figure, n, other, REGISTRY } from './helpers/build';

function chord(radius: string, degrees: string, swap = false) {
  const pair = swap ? ['l', 'c'] : ['c', 'l'];
  const f = new Figure()
    .point('O', 0, 0)
    .point('A', radius, 0)
    .def('B', 'rotate', 'A', 'O', n(degrees))
    .def('c', 'circle', 'O', 'A')
    .def('l', 'line', 'A', 'B')
    .def('X', 'intersect', ...pair, along(1))
    .def('Y', 'intersect', ...pair, along(-1))
    .def('Z', 'intersect', ...pair, other('A'));
  const ids = [
    f.claim('equal', 'X', 'Y'),
    f.claim('tangent', ...pair),
    f.claim('equal', 'X', 'Z'),
    f.claim('equal', 'B', 'Z'),
    f.claim('on', 'X', 'c'),
    f.claim('on', 'Y', 'c'),
  ];
  return { f, check: () => ids.map((id) => evalClaim(f.doc, id, REGISTRY).value) };
}

it('an unrelated free point cannot make a chord tangent or merge its endpoints', () => {
  const expected = ['false', 'false', 'true', 'true', 'true', 'true'];
  for (const swap of [true, false]) {
    const { f, check } = chord('1', '0.1', swap);
    expect(check()).toEqual(expected);
    f.point('U', 4, 0);
    expect(check()).toEqual(expected);
  }
});

it('the two ends of a one-degree chord stay on the circle in every unit', () => {
  for (const radius of ['0.001', '1', '1000']) {
    expect(chord(radius, '1').check()).toEqual(['false', 'false', 'true', 'true', 'true', 'true']);
  }
});

it('moving an unrelated point cannot establish tangency between separated circles', () => {
  const f = new Figure()
    .point('A', 0, 0)
    .point('B', '2.5', 0)
    .def('T', 'rotate', 'B', 'A', n(60))
    .def('a', 'circle', 'A', n(1))
    .def('t', 'circle', 'T', n(1));
  const id = f.claim('tangent', 'a', 't');
  expect(evalClaim(f.doc, id, REGISTRY)).toEqual({ value: 'false', rung: 'numeric' });
  f.point('U', 10000000, 0);
  const swapped = f.claim('tangent', 't', 'a');
  for (const claim of [id, swapped]) {
    expect(evalClaim(f.doc, claim, REGISTRY)).toEqual({ value: 'false', rung: 'numeric' });
  }
});
