/** ADR-0187. Do not spend every available local test on routine
 * auxiliary parallels with an existing short construction explanation. */
import { expect, it } from 'vitest';
import { find } from '../src/find';
import { REGISTRY as registry, triangle } from './helpers';

it('uses a small allowance to surface configuration members ahead of construction parallels', () => {
  const { doc } = triangle();
  const before = structuredClone(doc);
  for (const seed of [1, 7, 61]) {
    const r = find(
      { kind: 'find', doc, seed, budget: { n: 10, tests: 3, results: 1, candidatesPerKind: 20 } },
      { registry },
    );
    if (r.kind !== 'found') throw Error(r.kind);
    expect(r.testsRun).toBe(3);
    expect(r.facts).toHaveLength(1);
    expect(r.facts[0]?.standard?.name).toBeTruthy();
    expect(r.facts[0]?.verdict.kind).toBe('holds');
    expect(r.beyondResults).toBeGreaterThan(0);
    expect(r.untested).toBeGreaterThan(0);
    expect(r.construction.count).toBeGreaterThan(0);
  }
  expect(doc).toEqual(before);
}, 60000);
