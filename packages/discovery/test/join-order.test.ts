import { claimKindRegistry } from '@geomira/claims/kind-registry';
import type { Verdict } from '@geomira/claims/verdict';
import { call, ref } from '@geomira/kernel/expr';
import { expect, it } from 'vitest';
import { positionReason } from '../src/position-order';
import { preliminary } from '../src/rank';
import type { FoundFact } from '../src/types';

const kinds = claimKindRegistry();

function group(points: number[]): FoundFact {
  return {
    kind: 'collinear',
    key: 'direct',
    args: points.map((id) => ({ id })),
    objects: points,
    exact: false,
    rungs: 'numeric, 40/40',
    verdict: { kind: 'holds' } as Verdict,
  };
}
const line = (x: number, y: number) => call('line', [ref(x), ref(y)]);
function meeting(x: number, y: number, collinear = false): FoundFact {
  const l = line(x, y),
    m = line(5, 6);
  return {
    ...group([x, y, 5, 6, 7, 8]),
    key: 'inline' + [x, y].join(','),
    kind: collinear ? 'on' : 'concurrent',
    expressions: collinear ? [call('intersect', [l, m]), ref(7)] : [l, m, line(7, 8)],
    args: [],
    exact: true,
    rungs: 'exact over Q, 40/40',
  };
}
const order = new Map(Array.from({ length: 10 }, (_, i) => [i, i]));
it('leads with a simpler collinearity identifying multiple joins of the same line', () => {
  for (const nested of [false, true]) {
    const direct = group([1, 2, 3]);
    const facts = [meeting(1, 2, nested), direct, meeting(1, 3, nested)];
    for (const input of [facts, [...facts].reverse()]) {
      expect(preliminary(input, kinds, order)[0]).toBe(direct);
      expect(
        preliminary(
          input.map((f) => (f === direct ? { ...f, tier: 2 } : f)),
          kinds,
          order,
        )[0]?.kind,
      ).not.toBe('collinear');
    }
  }
});
it('requires two different pairs and leaves unrelated groups in the normal order', () => {
  for (const other of [meeting(2, 1), meeting(1, 4)]) {
    const direct = group([1, 2, 3]);
    expect(preliminary([meeting(1, 2), direct, other], kinds, order).at(-1)).toBe(direct);
  }
});

it('keeps a checked position ahead of a collinearity used by several joins', () => {
  const direct = group([1, 2, 3]);
  const position = { ...group([1, 4]), key: 'position', kind: 'on' };
  const facts = [meeting(1, 2, true), direct, meeting(2, 3, true), position];
  for (const input of [facts, [...facts].reverse()]) {
    expect(preliminary(input, kinds, order, undefined, new Set([position.key]))[0]).toBe(position);
  }
  const matched = new Map([[direct.key, position.key]]);
  expect(positionReason(direct.key, matched, [direct])).toBeUndefined();
  expect(positionReason(direct.key, matched, [position])?.parents).toEqual([position.key]);
});
