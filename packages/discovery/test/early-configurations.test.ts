/** ADR-0237. A long angular scan should not starve an already drawn configuration. */
import { expect, it } from 'vitest';
import { runFind } from '../src/find';
import type { DiscoveryProgress, DiscoveryCommand } from '../src/types';
import { ninePointFigure } from './figures';
import { REGISTRY as registry } from './helpers';

const budget = { n: 4, tests: 32, firstLook: 12, candidatesPerKind: 900 };

function run(stop: (p: DiscoveryProgress) => DiscoveryCommand) {
  const doc = ninePointFigure().doc;
  const job = runFind({ kind: 'find', doc, seed: 237, budget }, { registry });
  let step = job.next();
  while (!step.done) {
    const cmd = stop(step.value);
    step = job.next(cmd);
    if (cmd) expect(step.done, 'no further work after an interruption').toBe(true);
  }
  return step.value;
}

it('returns the checked nine points if the angle scan runs out of time', () => {
  const r = run((p) => (p.phase.startsWith('screening angle_sum beyond') ? 'stop' : undefined));
  if (r.kind !== 'found') throw new Error(r.kind);
  expect(r.stopped).toBe(true);
  expect(r.testsRun).toBeLessThanOrEqual(budget.tests);
  expect(r.kinds.find((k) => k.kind === 'angle_sum')?.stop).toBe('time');
  const nine = r.facts.filter((f) => f.kind === 'concyclic' && f.objects.length === 9);
  expect(nine).toHaveLength(1);
  expect(nine[0]).toMatchObject({
    tier: 4,
    standard: { name: 'Nine-point circle' },
    verdict: { kind: 'holds' },
  });
  expect(nine[0]?.rankingIncomplete).toBeUndefined();
}, 60000);

it('ends both searches on interruption and lists only completed checks', () => {
  const at = (p: DiscoveryProgress) => p.phase === 'matching standard configurations';
  const partial = run((p) => (at(p) ? 'stop' : undefined));
  if (partial.kind !== 'found') throw new Error(partial.kind);
  expect(partial.stopped).toBe(true);
  expect(partial.facts.every((f) => f.verdict.kind === 'holds')).toBe(true);
  expect(partial.facts.some((f) => f.standard !== undefined)).toBe(false);
  expect(partial.kinds.some((k) => k.stop === 'time')).toBe(true);
  expect(run((p) => (at(p) ? 'cancel' : undefined))).toEqual({ kind: 'cancelled' });
}, 60000);

it('keeps the same circle once after all comparisons without exceeding the test budget', () => {
  const r = run(() => undefined);
  if (r.kind !== 'found') throw new Error(r.kind);
  expect(r.stopped).toBe(false);
  expect(r.testsRun).toBeLessThanOrEqual(budget.tests);
  expect(new Set(r.facts.map((f) => f.key)).size).toBe(r.facts.length);
  expect(r.facts.some((f) => f.rankingIncomplete)).toBe(false);
  const nine = r.facts.filter((f) => f.kind === 'concyclic' && f.objects.length === 9);
  expect(nine).toHaveLength(1);
  expect(nine[0]?.standard?.name).toBe('Nine-point circle');
}, 60000);
