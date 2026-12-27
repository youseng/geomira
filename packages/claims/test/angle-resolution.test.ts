import { expect, it } from 'vitest';
import { evalClaim } from '../src/eval-claim';
import { c, Figure, n, REGISTRY } from './helpers/build';

it('checks the ordinary angles of a large equilateral triangle without overflowing', () => {
  const f = new Figure()
    .point('A', 0, 0)
    .point('B', 10 ** 40, 0)
    .def('C', 'rotate', 'B', 'A', n(60));
  const id = f.claim('angle_eq', 'A', 'B', 'C', 'A', 'C', 'B');
  const sum = f.claim('angle_sum', 'A', 'B', 'C', 'A', 'C', 'B', n(300));
  expect(evalClaim(f.doc, id, REGISTRY)).toEqual({ value: 'true', rung: 'numeric' });
  expect(evalClaim(f.doc, sum, REGISTRY)).toEqual({ value: 'false', rung: 'numeric' });
});

it('reduces whole turns before converting line angle literals to doubles', () => {
  const f = new Figure().point('A', 0, 0).point('B', 1, 0).def('C', 'rotate', 'B', 'A', n(22));
  const ab = c('line', 'A', 'B');
  const ac = c('line', 'A', 'C');
  const same = f.claim('dangle_lines', ab, ac, n('1800000000000000022'));
  const other = f.claim('dangle_lines', ab, ac, n('1800000000000000023'));
  expect(evalClaim(f.doc, same, REGISTRY)).toEqual({ value: 'true', rung: 'numeric' });
  expect(evalClaim(f.doc, other, REGISTRY)).toEqual({ value: 'false', rung: 'numeric' });
});
