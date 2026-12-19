/** Operation counts make the scheduling bounds independent of wall-clock speed. */
import { expect, it, vi } from 'vitest';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { Figure, REGISTRY } from '../../claims/test/helpers/build';
import { buildClosure, closureSteps } from '../src/closure';
import { relate } from '../src/closure-merge';
import { midpointRules } from '../src/closure-mid';
import { Reasons } from '../src/provenance';
import { TICK, type Ticking } from '../src/ticking';

const KINDS = claimKindRegistry();

/** Record completed work between two opportunities for the caller to interrupt. */
function batches(g: Ticking<unknown>, take: () => number): number[] {
  const counts: number[] = [];
  for (;;) {
    const result = g.next();
    counts.push(take());
    if (result.done === true) return counts;
  }
}

it('distributes provenance registration across closure steps', () => {
  const f = new Figure().point('A', 0, 0).point('B', 5, 1);
  for (let i = 1; i <= 16; i++) {
    const name = 'P' + String(i);
    f.point(name, i, i + 1).def('c' + String(i), 'circle', name, 'A', 'B');
  }
  const seeds = vi.spyOn(Reasons.prototype, 'seed');
  try {
    const steps = closureSteps(f.doc, REGISTRY, KINDS, { trace: true });
    const counts = batches(steps, () => {
      const size = seeds.mock.calls.length;
      seeds.mockClear();
      return size;
    });
    expect(counts.reduce((a, b) => a + b, 0)).toBeGreaterThan(TICK);
    expect(Math.max(...counts)).toBeLessThanOrEqual(TICK);
  } finally {
    seeds.mockRestore();
  }
});

it('compares at most two other segments per ratio in each bounded batch', () => {
  const f = new Figure().point('A', 0, 0).point('B', 1, 1);
  const c = buildClosure(f.doc, REGISTRY, KINDS, { trace: true });
  for (let i = 0; i <= 3 * TICK; ++i) c.ratios.add('P|' + String(i) + '&A|B&q2');
  const recorded = vi.spyOn(Reasons.prototype, 'put');
  try {
    const counts = batches(midpointRules(c, new Map()), () => {
      const size = recorded.mock.calls.filter(([, name]) => name === 'Equal length ratios').length;
      recorded.mockClear();
      return size;
    });
    expect(counts.reduce((a, b) => a + b, 0)).toBe(3 * TICK);
    expect(Math.max(...counts)).toBeLessThanOrEqual(2 * TICK);
  } finally {
    recorded.mockRestore();
  }
});

it('bounds cheap scans separately from actual relation work on each rebuild', () => {
  const f = new Figure().point('A', 0, 0).point('B', 1, 1);
  const c = buildClosure(f.doc, REGISTRY, KINDS, { trace: true });
  const unrelated = Array.from({ length: 8 * TICK }, () => ({ claim: 'on', args: ['P', 'l'] }));
  const scans = [...relate(c, unrelated)];
  expect(scans.length).toBeGreaterThan(0);
  expect(scans.length).toBeLessThanOrEqual(2);
  const relevant = Array.from({ length: 3 * TICK }, () => ({
    claim: 'length',
    args: ['A', 'P', 'B', 'Q', 'q1'],
  }));
  const recorded = vi.spyOn(Reasons.prototype, 'put');
  try {
    const counts = batches(relate(c, relevant), () => {
      const size = recorded.mock.calls.filter(
        ([, rule]) => rule === 'Substitute equal terms',
      ).length;
      recorded.mockClear();
      return size;
    });
    expect(counts.reduce((a, b) => a + b, 0)).toBe(3 * TICK);
    expect(Math.max(...counts)).toBeLessThanOrEqual(TICK);
  } finally {
    recorded.mockRestore();
  }
});
