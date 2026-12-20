/** ADR-0260. Every member is still a separately checked six-point claim. */
import { expect, it } from 'vitest';
import { evalClaim } from '@geomira/claims/eval-claim';
import { createRng } from '@geomira/num/rng';
import { Figure, REGISTRY } from '../../claims/test/helpers/build';
import { withFact } from '../src/confirm';
import { find } from '../src/find';
import { rankFacts } from '../src/rank';
import { drain } from '../src/ticking';
import type { FoundFact } from '../src/types';
import { environment, statement } from './configuration-library-helpers';

const name = 'Centrally symmetric conic';
const letters = 'ABCDEF';

function sample(dx: number, dy: number, m: number, s: number, named = false) {
  const f = new Figure().point('O', dx, dy);
  const add = (n: string, x: number, y: number) => f.point(n, dx + s * x + m * y, dy + y);
  add('A', 2, 1);
  add('B', 1, -5);
  add('C', 5, 3);
  f.def('D', 'reflect', 'A', 'O').def('E', 'reflect', 'B', 'O');
  return named ? add('F', -5, -3) : f.def('F', 'reflect', 'C', 'O');
}

function classification(f: Figure, order = letters) {
  const e = environment(f, []);
  const fact = statement(f, ['conconic', ...Array.from(order)]);
  const w = withFact(f.doc, fact);
  const check = evalClaim(w.doc, w.id, REGISTRY);
  const row: FoundFact = {
    ...fact,
    exact: true,
    rungs: 'exact over Q',
    verdict: {} as FoundFact['verdict'],
  };
  const env = { ...e, order: new Map(), values: e.screen.values };
  const r = drain(rankFacts([row], env, e.knowledge));
  return { check, row: r.shown[0] };
}

it('recognizes three opposite pairs in any order, including affine shears and reflections', () => {
  const rng = createRng(26003);
  for (let i = 0; i < 48; i++) {
    const f = sample(
      rng.nextInt(50),
      rng.nextInt(30),
      rng.nextInt(7),
      (i % 2 ? -1 : 1) * (1 + rng.nextInt(15)),
    );
    const order = Array.from(letters);
    for (let k = order.length - 1; k > 0; k--) {
      const j = rng.nextInt(k + 1);
      const a = order[k],
        b = order[j];
      if (a && b) {
        order[k] = b;
        order[j] = a;
      }
    }
    const { row, check } = classification(f, order.join(''));
    expect(check).toEqual({ value: 'true', rung: 'exact over Q' });
    expect(row).toMatchObject({
      tier: 4,
      standard: { name },
      derivation: { rule: 'library', parents: [] },
    });
    const seen = new Set<string>();
    for (const step of row?.derivation?.steps ?? []) {
      expect(step.inputs.every((k) => seen.has(k))).toBe(true);
      seen.add(step.output);
    }
    expect(seen.has(row?.key ?? '')).toBe(true);
  }
});

it('requires an actual common midpoint for three disjoint pairs and the whole claim', () => {
  const q = classification(sample(0, 0, 0, 1, true));
  expect(q.check.value).toBe('true');
  expect(q.row?.standard).toBeUndefined();
  const f = sample(0, 0, 1, 2).point('Z', 5, 2).def('G', 'reflect', 'C', 'Z');
  for (const order of ['ABCDEG', 'ABCDEFF', 'ABCDEFZ', 'ABCDDO', 'ABCDOZ']) {
    const { row } = classification(f, order);
    expect(row?.standard).toBeUndefined();
  }
});

it('rejects opposite pairs on two parallel lines, a repeated point and a fixed point', () => {
  for (const y of [0, 1]) {
    const f = new Figure()
      .point('O', 0, 0)
      .point('A', -2, 1)
      .point('B', 2, 1)
      .point('C', 0, y)
      .def('D', 'reflect', 'A', 'O')
      .def('E', 'reflect', 'B', 'O')
      .def('F', 'reflect', 'C', 'O');
    const { row, check } = classification(f);
    expect(check.value).toBe('undefined');
    expect(row?.standard).toBeUndefined();
  }
});

it('groups several checked conics without dropping a distinct six-point statement', () => {
  const f = sample(1, 2, 0, 1).point('G', -3, 9).def('H', 'reflect', 'G', 'O');
  const result = find(
    { kind: 'find', doc: f.doc, seed: 26003, budget: { n: 16 } },
    { registry: REGISTRY },
  );
  if (result.kind !== 'found') throw new Error(result.kind);
  const conics = result.facts.filter((r) => r.kind === 'conconic');
  expect(conics).toHaveLength(4);
  expect(new Set(conics.map((r) => r.key)).size).toBe(4);
  for (const r of conics) {
    expect(r.standard?.name).toBe(name);
    expect(r.tier).toBe(4);
    expect(r.verdict.kind).toBe('holds');
    expect(r.rungs).toContain('16/16');
  }
});
