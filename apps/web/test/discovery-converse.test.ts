import { expect, it } from 'vitest';
import type { FoundFact } from '@geomira/discovery/types';
import { checked, fact } from './discovery-card-fixture';
import { reasonText, tierLabel } from '../src/panels/discovery-text';

it('names a tested converse without calling a one-step inference long or unexplained', () => {
  const circle: FoundFact = {
    ...checked(fact('concyclic', 1, 2, 3, 4)),
    tier: 2,
    fromAngles: true,
    derivation: { rule: 'angles', cost: 1, parents: [], steps: [] },
  };
  expect(tierLabel(circle)).toBe('Circle from angles');
  expect(tierLabel({ ...circle, kind: 'collinear' })).toBe('Line from angles');
  expect(reasonText(circle, false)).toMatch(/angle chasing .*cost 1/);
});
