import { expect, it } from 'vitest';
import { evalClaim } from '../src/eval-claim';
import { c, Figure, n, REGISTRY } from './helpers/build';

it('withholds apparent concurrency when two distinct horizontal lines are present', () => {
  const f = new Figure()
    .point('A', 0, 0)
    .point('B', 1, 0)
    .point('C', 0, '0.001')
    .point('D', 1, '0.001')
    .point('E', 0, 1)
    .point('G', 1, 1)
    .def('F', 'rotate', 'G', 'E', n('0.001'));
  const ab = c('line', 'A', 'B');
  const cd = c('line', 'C', 'D');
  const ef = c('line', 'E', 'F');
  const id = f.claim('concurrent', ab, cd, ef);
  const pair = f.claim('parallel', ab, cd);
  expect(evalClaim(f.doc, pair, REGISTRY)).toEqual({ value: 'true', rung: 'exact over Q' });
  expect(evalClaim(f.doc, id, REGISTRY)).toMatchObject({ value: 'undefined', status: 'ambiguous' });
});

it('withholds spurious concyclicity from a very short chord', () => {
  const f = new Figure()
    .point('A', 0, 0)
    .point('B', '0.0000002', 0)
    .point('C', 1, 0)
    .def('D', 'rotate', 'C', 'A', n('0.0001'));
  const id = f.claim('concyclic', 'A', 'B', 'C', 'D');
  const other = f.claim('concyclic', 'B', 'C', 'A', 'D');
  expect(evalClaim(f.doc, id, REGISTRY)).toMatchObject({ value: 'undefined', status: 'ambiguous' });
  expect(evalClaim(f.doc, other, REGISTRY)).toEqual({ value: 'false', rung: 'numeric' });
});
