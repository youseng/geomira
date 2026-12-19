import { expect, it } from 'vitest';
import { Figure } from '../../claims/test/helpers/build';
import { find } from '../src/find';
import { hiddenAt, inspectHidden, type HiddenLocation } from '../src/inspect';
import { drain } from '../src/ticking';
import type { Fact, FindResult } from '../src/types';
import { REGISTRY as registry, triangle } from './helpers';

function setup() {
  const { doc } = triangle();
  const result = find({ kind: 'find', doc, seed: 2, budget: { n: 12, tests: 8 } }, { registry });
  if (result.kind !== 'found') throw new Error(result.kind);
  const inspect = (at: HiddenLocation, r: FindResult = result) =>
    drain(inspectHidden(doc, r, at, { registry }));
  return { doc, result, inspect };
}

it('checks the actual item in a continuation before returning any statement', () => {
  const { result, inspect } = setup();
  const at = { owner: 'construction' as const, index: result.construction.shown.length };
  const raw = hiddenAt(result, at);
  expect(raw).toBe(result.construction.remaining?.[0]);
  expect(raw).toBeDefined();
  const checked = inspect(at);
  if ('reason' in checked) throw new Error(checked.reason);
  expect(checked.inspection.source).toBe(raw);
  expect(checked.derivation?.steps.at(-1)?.output).toBe(raw?.key);
  expect(checked.key).toBe(raw?.key);
  expect(checked.verdict).toMatchObject({
    kind: 'holds',
    regime: 'local',
    tested: 12,
    current: { value: 'true' },
  });
  expect(checked.verdict.example).toBeUndefined();
  expect(checked.rungs).toContain('12/12');
  expect(checked.parents).toEqual([]);
});

it('looks up consequences under the correct owner, including the source and rule', () => {
  const { result, inspect } = setup();
  const owner = result.facts.findIndex((f) => (f.consequences?.count ?? 0) > 0);
  expect(owner).toBeGreaterThanOrEqual(0);
  const f = result.facts[owner];
  const at = { owner, index: 0 };
  expect(hiddenAt(result, at)).toBe(f?.consequences?.shown[0]);
  const checked = inspect(at);
  if ('reason' in checked) throw new Error(checked.reason);
  expect(checked.parents).toContain(f?.key);
  expect(checked.derivation?.steps.at(-1)?.output).toBe(checked.key);
  expect(checked.verdict.kind).toBe('holds');
  expect(checked.inspection.source).toBe(f?.consequences?.shown[0]);
});

it('does not announce a statement for an invalid location or a failed local check', () => {
  const { result, inspect } = setup();
  for (const loc of [
    { owner: 0, index: -1 },
    { owner: 873, index: 0 },
    { owner: 0, index: 0.5 },
  ])
    expect(inspect(loc)).toEqual({ reason: 'No such entry in this result.' });
  const f = new Figure().point('A', 0, 1).point('B', 0, 2);
  const x: Fact = {
    kind: 'equal',
    key: 'invalid',
    args: [{ id: f.id('A') }, { id: f.id('B') }],
    objects: [f.id('A'), f.id('B')],
  };
  const rejected = drain(
    inspectHidden(
      f.doc,
      { ...result, construction: { count: 1, shown: [x] } },
      { owner: 'construction', index: 0 },
      { registry },
    ),
  );
  expect(rejected).toEqual({ reason: 'false' });
});
