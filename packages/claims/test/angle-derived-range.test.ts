import { expect, it } from 'vitest';
import { evalClaim } from '../src/eval-claim';
import { Figure, n, REGISTRY } from './helpers/build';

it('withholds angles of unresolved derived points before a square overflows', () => {
  const f = new Figure()
    .point('A', 0, 0)
    .point('B', 10 ** 40, 0)
    .def('C', 'rotate', 'B', 'A', n(60))
    .def('D', 'divide', 'A', 'B', n(10 ** 40))
    .def('E', 'divide', 'A', 'C', n(10 ** 40));
  const control = f.claim('angle_eq', 'A', 'B', 'C', 'A', 'C', 'B');
  const huge = f.claim('angle_eq', 'A', 'D', 'E', 'A', 'E', 'D');
  const sum = f.claim('angle_sum', 'A', 'D', 'E', 'A', 'E', 'D', n(120));
  expect(evalClaim(f.doc, control, REGISTRY)).toEqual({ value: 'true', rung: 'numeric' });
  const limited = { value: 'undefined', status: 'ill-conditioned' };
  expect(evalClaim(f.doc, huge, REGISTRY)).toMatchObject(limited);
  expect(evalClaim(f.doc, sum, REGISTRY)).toMatchObject(limited);
});
