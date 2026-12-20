import { expect, it } from 'vitest';
import { call, ref } from '@geomira/kernel/expr';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { makeCandidate } from '../src/candidates';
import type { Unit } from '../src/group';
import { orderAuxiliary } from '../src/priority';

const kinds = claimKindRegistry();
const join = (i: number) => call('line', [ref(i), ref(i + 1)]);
function unit(kind: string, i: number): Unit {
  const k = kinds.get(kind);
  if (!k) throw new Error(kind);
  const a = join(90),
    b = join(i);
  const expressions =
    kind === 'on'
      ? [call('intersect', [a, b]), ref(83)]
      : kind === 'concurrent'
        ? [a, b, join(70)]
        : kind === 'equal'
          ? [ref(80), call('midpoint', [ref(i), ref(i + 1)])]
          : [a, b];
  const ids = expressions.map((_, j) => ({ id: 100 * i + j }));
  const c = { ...makeCandidate(k, ids), expressions };
  return { ...c, parts: [c], construction: false };
}

it('shares a small test budget across inline structural kinds before it sees the next equivalent join', () => {
  for (const n of [3, 11, 43]) {
    const src = [
      ...Array.from({ length: n }, (_, i) => unit('parallel', i + 1)),
      unit('perpendicular', 49),
      unit('equal', 55),
      unit('equal', 57),
      unit('on', 52),
      unit('concurrent', 65),
    ];
    for (const input of [src, [...src].reverse()]) {
      const keys = input.map((u) => u.key);
      const out = orderAuxiliary(input);
      expect(out.map((u) => u.key).sort()).toEqual([...keys].sort());
      expect(input.map((u) => u.key)).toEqual(keys);
      expect(new Set(out.slice(0, 4).map((u) => u.kind.name))).toEqual(
        new Set(['equal', 'parallel', 'on', 'concurrent']),
      );
      expect(out.at(-1)?.kind.name).toBe('perpendicular');
      expect(orderAuxiliary(input)).toEqual(out);
    }
  }
});

it('keeps unclassified incidences ahead of routine configuration members in a small budget', () => {
  const folded = (i: number) => ({
    ...unit('length', i),
    standard: { name: 'Pedal circle', reason: 'Diameter', parents: [] },
  });
  const projecting = (i: number) => ({
    ...unit('on', i),
    expressions: [call('foot', [ref(i), ref(i + 1), ref(i + 2)]), ref(90)],
  });
  for (const count of [2, 8, 24]) {
    const radii = Array.from({ length: count }, (_, i) => folded(i + 1));
    const points = [projecting(51), projecting(55)];
    for (const input of [
      [...radii, ...points],
      [...points, ...radii],
    ]) {
      const out = orderAuxiliary(input);
      expect(out.slice(0, 2)).toEqual(points);
      expect(out.slice(2)).toEqual(radii);
    }
  }
});
