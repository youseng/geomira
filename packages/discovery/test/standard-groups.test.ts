import { expect, it } from 'vitest';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { ONE } from '@geomira/num/rational';
import { makeCandidate } from '../src/candidates';
import { LONG_DERIVATION_COST } from '../src/explain';
import { asFact } from '../src/confirm';
import { groupKind, type GroupEnv } from '../src/group';
import type { StandardFact } from '../src/patterns';
import { constructionMembers, standardUnits } from '../src/standard-groups';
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

it('requires separate short routes for a stored part outside the displayed star', () => {
  const rows = [standard(2, 3), standard(3, 4)];
  const u = drain(standardUnits(kinds, groups, rows, new Set()))[0];
  if (!u?.chain) throw new Error('missing class');
  const direct = new Set(u.chain.map((c) => c.key));
  const other = u.parts.filter((c) => !direct.has(c.key));
  expect(other).toHaveLength(1);
  const members = (cost: number | undefined) =>
    drain(constructionMembers(u, (f) => (direct.has(f.key) ? 1 : cost)));
  expect(members(undefined)).toBeUndefined();
  expect(members(LONG_DERIVATION_COST)).toBeUndefined();
  const result = members(LONG_DERIVATION_COST - 1);
  const keys = [...direct, ...other.map((p) => p.key)];
  expect(result?.map((x) => x.key).sort()).toEqual(keys.sort());
});

it('requires a short witness for an assembled group as well as its components', () => {
  const col = kinds.get('collinear');
  if (!col) throw new Error('missing kind');
  const rows = [
    [1, 2, 3],
    [2, 3, 4],
  ].map((ids) => ({
    fact: asFact(
      makeCandidate(
        col,
        ids.map((id) => ({ id })),
      ),
    ),
    source: { name: 'Line', reason: 'Same carrier', parents: [] },
  }));
  const u = drain(standardUnits(kinds, groups, rows, new Set()))[0];
  if (!u) throw new Error('missing maximal group');
  expect(u.objects).toHaveLength(4);
  expect(drain(constructionMembers(u, (f) => (f.key === u.key ? undefined : 0)))).toBeUndefined();
  expect(drain(constructionMembers(u, (f) => (f.key === u.key ? 1 : undefined)))).toBeUndefined();
  expect(drain(constructionMembers(u, () => 1))).toHaveLength(3);
});

it('orders each segment by construction even when the only source is the theorem', () => {
  const env = { ...groups, order: new Map([2, 3, 4, 1].map((id, i) => [id, i])) };
  const rows = [standard(2, 3, 'p'), standard(3, 4, 'q')];
  for (const input of [rows, [...rows].reverse()]) {
    const u = drain(standardUnits(kinds, env, input, new Set(['p', 'q'])))[0];
    expect(u?.chain?.map((x) => x.args.slice(0, 4))).toEqual([
      [{ id: 2 }, { id: 1 }, { id: 3 }, { id: 1 }],
      [{ id: 2 }, { id: 1 }, { id: 4 }, { id: 1 }],
    ]);
    expect(u?.standard?.parents.slice().sort()).toEqual(['p', 'q']);
  }
});
