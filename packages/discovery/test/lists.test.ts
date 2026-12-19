import { expect, it } from 'vitest';
import { find } from '../src/find';
import { REGISTRY as registry, triangle } from './helpers';

it('every counted construction fact can be inspected once, past the first page', () => {
  const r = find(
    { kind: 'find', doc: triangle().doc, seed: 1, budget: { n: 10, tests: 10 } },
    { registry },
  );
  if (r.kind !== 'found') throw new Error(r.kind);
  const keys = r.construction.shown.map((x) => x.key);
  expect(keys.length).toBeGreaterThan(200);
  expect(new Set(keys).size).toBe(keys.length);
  expect(keys.length).toBe(r.construction.count);
});
