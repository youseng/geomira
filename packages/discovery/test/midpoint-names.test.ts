import { expect, it } from 'vitest';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { Figure, REGISTRY } from '../../claims/test/helpers/build';
import { buildClosure } from '../src/closure';
import { midlines, midpointsOf } from '../src/closure-mid';
import { objectKey } from '../src/terms';

it('uses one midline for two names of the midpoint with opposite endpoint orders', () => {
  const f = new Figure()
    .point('A', 0, 0)
    .point('B', 6, 1)
    .point('C', -3, 5)
    .def('M', 'midpoint', 'A', 'B')
    .def('R', 'midpoint', 'B', 'A')
    .def('N', 'midpoint', 'A', 'C');
  const c = buildClosure(f.doc, REGISTRY, claimKindRegistry(), { trace: true });
  const key = (name: string) => objectKey(f.id(name));
  expect(c.points.find(key('M'))).toBe(c.points.find(key('R')));
  // Another pass can refer to the other name or visit the two ends in reverse.
  for (const names of [
    ['M', 'A', 'B'],
    ['R', 'B', 'A'],
  ])
    c.mids.add(names.map(key).join('|'));
  expect(midpointsOf(c)).toHaveLength(2);
  expect(midlines(c)).toHaveLength(1);
});
