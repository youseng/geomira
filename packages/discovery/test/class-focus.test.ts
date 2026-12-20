/** ADR-0123. Show a checked representative for each independent component. */
import { expect, it } from 'vitest';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { ONE } from '@geomira/num/rational';
import { createRng } from '@geomira/num/rng';
import { makeCandidate } from '../src/candidates';
import { groupKind, type TrueFact } from '../src/group';
import { drain } from '../src/ticking';

function together(kind: string, classes: number[]) {
  const spec = claimKindRegistry().get(kind);
  if (!spec) throw new Error(kind);
  const vertex = (i: number) =>
    Array.from({ length: kind === 'length' ? 2 : 3 }, (_, j) => ({ id: 3 * i + j + 1 }));
  const facts: TrueFact[] = [];
  const one = { lit: ONE };
  for (let i = 0; i < classes.length; i++)
    for (let j = i + 1; j < classes.length; j++) {
      const pts = [...vertex(i), ...vertex(j)];
      const args = kind === 'length' ? [...pts, one] : kind === 'dangle' ? [one, ...pts] : pts;
      facts.push({ c: makeCandidate(spec, args), construction: classes[i] === classes[j] });
    }
  const result = drain(
    groupKind(spec, facts, {
      order: new Map(Array.from({ length: 3 * classes.length }, (_, i) => [i + 1, i])),
      proper: () => true,
      coincide: () => false,
    }),
  );
  expect(result).toHaveLength(1);
  return result[0];
}

it('keeps every link and highlights just the first representative of each new component', () => {
  const rng = createRng(2141);
  for (const kind of ['length', 'angle_eq', 'dangle'])
    for (let i = 0; i < 26; i++) {
      const members = [
        0,
        0,
        1,
        1,
        2,
        ...Array.from({ length: rng.nextInt(8) }, () => rng.nextInt(5)),
      ];
      const result = together(kind, members);
      expect(result?.chain).toHaveLength(members.length - 1);
      const first = members.flatMap((x, i) => (i > 0 && members.indexOf(x) === i ? [i - 1] : []));
      expect(result?.focusLinks).toEqual(first);
      expect(result?.checks).toHaveLength(first.length);
    }
});

it('leaves a class made of only new or only construction links intact', () => {
  for (const members of [
    [0, 1, 2, 3],
    [0, 0, 0, 0],
  ]) {
    const result = together('length', members);
    expect(result?.chain).toHaveLength(3);
    expect(result?.focusLinks).toBeUndefined();
  }
});
