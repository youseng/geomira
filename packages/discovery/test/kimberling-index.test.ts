import { expect, it } from 'vitest';
import { c, Figure, n, type Arg, REGISTRY as registry } from '../../claims/test/helpers/build';
import { find } from '../src/find';

function center(index: Arg) {
  const f = new Figure()
    .point('A', 0, 0)
    .point('B', 8, 1)
    .point('C', 1, 6)
    .def('T', 'polygon', 'A', 'B', 'C')
    .def('J', 'kimberling', 'A', 'B', 'C', index)
    .def('D', 'foot', 'J', 'A', 'B')
    .def('Y', 'translate', 'D', 'B', 'C');
  const r = find({ kind: 'find', doc: f.doc, seed: 70696 }, { registry });
  if (r.kind !== 'found') throw Error(r.kind);
  return r.facts
    .filter((x) => x.identification || x.standard?.name === 'Incircle and excircle contacts')
    .map((x) => x.key);
}

it('requires integer evidence for the triangle center index', () => {
  const less = (x: Arg) => c('sub', n(1), c('cos', x));
  const u = n('100000000000000000001/100000000000000000000');
  expect(center(n(1)).length).toBeGreaterThan(0);
  for (const index of [u, c('sqrt', u), c('cos', n('1/10000000')), c('cos', less(less(n(1))))])
    expect(center(index)).toEqual([]);
}, 60000);
