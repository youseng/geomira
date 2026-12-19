import { expect, it } from 'vitest';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { knowledgeSteps } from '../src/derive';
import { rankFacts } from '../src/rank';
import { drain } from '../src/ticking';
import type { BaseTriangle, FoundFact } from '../src/types';
import { REGISTRY as registry, triangle } from './helpers';

it('keeps a standard fold together in report order and at the original inspection offsets', () => {
  const { doc } = triangle();
  const kinds = claimKindRegistry();
  const env = { doc, registry, kinds, order: new Map(), values: new Map() };
  const k = drain(knowledgeSteps(doc, registry, kinds));
  const row = (key: string, name: string, base?: BaseTriangle) =>
    ({
      kind: 'collinear',
      key,
      objects: [1, 2, 3],
      args: [],
      exact: true,
      standard: { name, parents: [], reason: name, ...(base ? { triangle: base } : {}) },
    }) as unknown as FoundFact;
  const facts = [
    row('a', 'Euler line', [1, 2, 3]),
    row('b', 'Radical axes'),
    row('c', 'Orthic triangle', [1, 4, 5]),
    row('d', 'Simson line'),
    row('e', 'Nine-point circle', [3, 1, 2]),
    row('f', 'Radical axes'),
  ];
  const r = drain(rankFacts(facts.reverse(), env, k, () => true));
  expect(r.shown.map((f) => f.key)).toEqual(['a', 'e', 'b', 'f', 'c', 'd']);
  for (const [i, f] of r.shown.entries()) {
    const d = f.derivation;
    if (!d) throw new Error(f.key);
    expect(r.snapshots.owner({ ...d, parents: [f.key] })).toBe(i + 1);
  }
});
