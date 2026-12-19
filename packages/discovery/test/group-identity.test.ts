import { expect, it } from 'vitest';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { ONE } from '@geomira/num/rational';
import { makeCandidate } from '../src/candidates';
import { groupKind } from '../src/group';
import { drain } from '../src/ticking';

it('a class grows even when the same link still comes first', () => {
  const k = claimKindRegistry().get('length');
  if (!k) throw new Error('length');
  const env = { order: new Map<number, number>(), proper: () => true, coincide: () => false };
  const key = (last: number) =>
    drain(
      groupKind(
        k,
        Array.from({ length: last - 2 }, (_, i) => i + 3).map((q) => ({
          c: makeCandidate(k, [...[1, 2, 1, q].map((id) => ({ id })), { lit: ONE }]),
          construction: false,
        })),
        env,
      ),
    )[0]?.key;
  expect(key(5)).not.toBe(key(6));
});
