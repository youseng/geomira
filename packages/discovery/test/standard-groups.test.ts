import { expect, it } from 'vitest';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { ONE } from '@geomira/num/rational';
import { makeCandidate } from '../src/candidates';
import { asFact } from '../src/confirm';
import { groupKind, type GroupEnv } from '../src/group';
import type { StandardFact } from '../src/patterns';
import { standardUnits } from '../src/standard-groups';
import { drain } from '../src/ticking';

const kinds = claimKindRegistry();
const groups: GroupEnv = {
  order: new Map(Array.from({ length: 8 }, (_, i) => [i, i])),
  proper: () => true,
  coincide: () => false,
};

function link(x: number, y: number) {
  const k = kinds.get('length');
  if (!k) throw new Error('length');
  return makeCandidate(k, [...[1, x, 1, y].map((id) => ({ id })), { lit: ONE }]);
}
function standard(x: number, y: number, ...parents: string[]): StandardFact {
  return {
    fact: asFact(link(x, y)),
    source: {
      name: 'Circle radii',
      reason: 'Same distance to the center.',
      triangle: [2, 3, 4],
      parents,
    },
  };
}

it('distinguishes a class extended after the first look even when the first link is the same', () => {
  const a = link(2, 3),
    b = link(3, 4),
    c = link(3, 5);
  const build = (extra: typeof a) =>
    drain(
      groupKind(
        a.kind,
        [a, extra].map((x) => ({ c: x, construction: false })),
        groups,
      ),
    )[0];
  expect(build(b)?.chain?.[0]?.key).toEqual(build(c)?.chain?.[0]?.key);
  expect(build(b)?.key).not.toEqual(build(c)?.key);
});

it('joins within a theorem, collecting just the actual identification parents', () => {
  const rows = [standard(2, 3, 'p'), standard(3, 4, 'q'), standard(3, 4, 'q'), standard(5, 6, 'q')];
  const result = drain(standardUnits(kinds, groups, rows, new Set(['p', 'q'])));
  expect(result).toHaveLength(2);
  expect(result[0]?.chain).toHaveLength(2);
  expect(result[0]?.standard?.parents).toEqual(['p', 'q']);
  expect(result[1]?.standard?.parents).toEqual(['q']);
});

it('cannot join a different theorem, a different triangle or an undisplayed premise', () => {
  const b = standard(3, 4),
    c = standard(4, 5);
  const rows: StandardFact[] = [
    standard(2, 3),
    { ...b, source: { ...b.source, name: 'Another result' } },
    { ...c, source: { ...c.source, triangle: [2, 3, 6] } },
    standard(5, 6, 'missing'),
  ];
  const result = drain(standardUnits(kinds, groups, rows, new Set()));
  expect(result.map((u) => u.key)).toEqual([link(2, 3).key, link(3, 4).key, link(4, 5).key]);
  expect(result.every((u) => u.chain === undefined)).toBe(true);
});
