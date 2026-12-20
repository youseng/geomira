import { expect, it } from 'vitest';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { createRng } from '@geomira/num/rng';
import { fromInteger } from '@geomira/num/rational';
import { DirectionPaths } from '../src/direction-paths';
import { CONST, type Vector } from '../src/lattice';
import { knowledgeSteps } from '../src/derive';
import { drain } from '../src/ticking';
import { REGISTRY as registry, triangle } from './helpers';
import { LONG_DERIVATION_COST } from '../src/explain';

function check(rows: Vector[], target: Vector, weights: Vector) {
  const v = new Map<number, bigint>();
  for (const [i, k] of weights) {
    const row = rows[i];
    if (!row) throw new Error('Missing row');
    for (const [j, w] of row) v.set(j, (v.get(j) ?? 0n) + BigInt(w) * BigInt(k));
  }
  for (const [j, w] of target) v.set(j, (v.get(j) ?? 0n) - BigInt(w));
  for (const [j, w] of v) expect(j === CONST ? w % 180n : w).toBe(0n);
}

it('replays either orientation and either pairing of four directions with signed integers', () => {
  const rng = createRng(61459);
  for (let test = 0; test < 120; test++) {
    const graph = new DirectionPaths();
    const rows: Vector[] = [];
    const labels = Array.from({ length: 14 }, () => rng.nextInt(721) - 360);
    const label = (i: number) => {
      const x = labels[i];
      if (x === undefined) throw new Error('No such direction');
      return x;
    };
    for (let i = 1; i < labels.length; i++) {
      const j = rng.nextInt(i),
        sign = rng.nextInt(2) === 0 ? -1 : 1;
      const row = new Map([
        [i, sign],
        [j, -sign],
        [CONST, sign * (label(j) - label(i))],
      ]);
      graph.add(rows.length, row);
      rows.push(row);
    }
    for (const sign of [1, -1]) {
      const goal = new Map([
        [1, sign],
        [2, sign],
        [9, -sign],
        [13, -sign],
        [CONST, sign * (label(9) + label(13) - label(1) - label(2)) + 360],
      ]);
      const matches = graph.weights(goal);
      expect(matches.length).toBeGreaterThan(0);
      for (const weights of matches) check(rows, goal, weights);
      goal.set(CONST, (goal.get(CONST) ?? 0) + 1);
      expect(graph.weights(goal)).toHaveLength(0);
    }
  }
});

it('cannot divide a doubled equation, connect a missing arm or charge a modulus as evidence', () => {
  const g = new DirectionPaths();
  g.add(
    0,
    new Map([
      [1, 2],
      [2, -2],
      [CONST, -90],
    ]),
  );
  expect(
    g.weights(
      new Map([
        [1, 1],
        [2, -1],
        [CONST, -45],
      ]),
    ),
  ).toEqual([]);
  g.add(
    1,
    new Map([
      [3, 1],
      [2, -1],
    ]),
  );
  expect(
    g.weights(
      new Map([
        [3, 1],
        [2, -1],
      ]),
    ),
  ).toEqual([new Map([[1, 1]])]);
  expect(
    g.weights(
      new Map([
        [1, 1],
        [3, -1],
      ]),
    ),
  ).toEqual([]);
  expect(
    g.weights(
      new Map([
        [3, 1],
        [2, -2],
      ]),
    ),
  ).toEqual([]);
  expect(g.weights(new Map([[CONST, 180]]))).toEqual([]);
});

it('uses four short turns for two normals and the midlines of the same triangle', () => {
  const f = triangle();
  const k = drain(knowledgeSteps(f.doc, registry, claimKindRegistry()));
  const a = ['M_a', 'O', 'M_c', 'M_a', 'M_b', 'M_c'].map((x) => ({ id: f.id(x) }));
  const d = k.explain({ kind: 'angle_sum', args: [...a, { lit: fromInteger(180) }] });
  expect(d?.cost).toBeLessThan(LONG_DERIVATION_COST);
  expect(d?.steps.filter((x) => x.coefficient !== undefined)).toHaveLength(4);
});

it('combines one radius, chords and midlines without unrelated diameter circles', () => {
  const f = triangle();
  const k = drain(knowledgeSteps(f.doc, registry, claimKindRegistry()));
  for (const points of [
    ['O', 'B', 'M_a', 'B', 'M_c', 'M_a'],
    ['O', 'M_c', 'M_a', 'B', 'O', 'M_a'],
    ['O', 'M_c', 'M_a', 'C', 'O', 'M_a'],
  ]) {
    const a = points.map((x) => ({ id: f.id(x) }));
    const d = k.explain({ kind: 'angle_sum', args: [...a, { lit: fromInteger(90) }] });
    expect(d?.cost, points.join(' ')).toBeLessThan(LONG_DERIVATION_COST);
    expect(
      k.explain({ kind: 'angle_sum', args: [...a, { lit: fromInteger(91) }] }),
    ).toBeUndefined();
  }
});
