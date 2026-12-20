import { expect, it } from 'vitest';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { screenFigure } from '@geomira/claims/screen';
import { knowledgeSteps } from '../src/derive';
import { begin } from '../src/find-state';
import { drain } from '../src/ticking';
import { DEFAULT_FIND_BUDGET } from '../src/types';
import { REGISTRY as registry, triangle } from './helpers';

it('allocates independent pattern limits alongside the existing search and local budgets', () => {
  const b = DEFAULT_FIND_BUDGET;
  expect(b).toMatchObject({
    candidatesPerKind: 20000,
    n: 200,
    tests: 60,
    results: 50,
    firstLook: 1000,
  });
  expect(b.triangleLimit).toBeGreaterThan(0);
  expect(b.centerLimit).toBe(b.triangleLimit * 215);
  for (const n of [b.matchLimit, b.patternLimit, b.factLimit, b.probeLimit, b.inlineLimit])
    expect(Number.isSafeInteger(n) && n > 0).toBe(true);
});

it('the search and its limits belong to this job alone', () => {
  const { doc } = triangle(),
    kinds = claimKindRegistry(),
    screen = screenFigure(doc, registry, 10);
  if ('reason' in screen) throw new Error(screen.reason);
  const k = drain(knowledgeSteps(doc, registry, kinds, { values: screen.values }));
  const open = () => begin(doc, DEFAULT_FIND_BUDGET, kinds, screen, k);
  const first = open();
  first.caps.push('limit');
  first.tags.set('q', undefined);
  expect(open().caps).toHaveLength(0);
  expect(open().tags.size).toBe(0);
  expect(first.pools.point).toContain(doc.objects[0]?.id);
});
