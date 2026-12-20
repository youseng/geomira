import { expect, it, vi } from 'vitest';
import { parse } from '@geomira/lang/parse';
import { DiscoveryRuns, type DiscoveryHost } from '../src/discovery-runs';
import type { DiscoveryCallbacks } from '../src/worker/host';
import { registry } from './helpers';

const doc = parse('A=(1, 0)\nB=(-1, 0)\nC=(0, 2)\nclaim AC = BC\n', registry).doc;
function trial() {
  const jobs: DiscoveryCallbacks[] = [];
  const cancel = vi.fn();
  const timer = vi.fn();
  const error = vi.fn();
  const host: DiscoveryHost = { startDiscovery: (_, cb) => jobs.push(cb), cancel, stop: vi.fn() };
  const runs = new DiscoveryRuns(host, () => timer, error);
  return { runs, jobs, cancel, timer, error };
}

it('turning discovery off forgets searches, cancels clocks and ignores late results', () => {
  const { runs, jobs, cancel, timer, error } = trial();
  runs.find(doc);
  runs.hunt(doc);
  runs.highlight([1, 2]);
  expect(runs.getCanvas().highlight).toHaveLength(2);
  runs.setSearchEnabled(false);
  expect(cancel.mock.calls).toEqual([[1], [2]]);
  expect(timer).toHaveBeenCalledTimes(2);
  expect(runs.getSnapshot().find).toBeUndefined();
  expect(runs.getSnapshot().hunt).toBeUndefined();
  expect(runs.getCanvas()).toEqual({ highlight: [], view: null });
  runs.find(doc);
  runs.hunt(doc);
  expect(jobs).toHaveLength(2);
  runs.setSearchEnabled(true);
  expect(jobs).toHaveLength(2);
  runs.hunt(doc);
  jobs[1]?.error('late');
  expect(error).not.toHaveBeenCalled();
  expect(runs.getSnapshot().hunt).toMatchObject({ status: 'running', job: 3 });
});

it('the internal branch diagnosis stays independent of the beta', () => {
  const { runs, jobs, cancel } = trial();
  const id = doc.claims[0]?.id;
  if (id === undefined) throw new Error('Missing test claim');
  runs.branchFix(doc, id, 'local');
  runs.find(doc);
  runs.setSearchEnabled(false);
  expect(cancel.mock.calls).toEqual([[2]]);
  expect(runs.getSnapshot().fixes.get(id)).toMatchObject({ status: 'running', job: 1 });
  runs.hunt(doc);
  expect(jobs).toHaveLength(2);
  runs.branchFix(doc, id, 'global');
  expect(jobs).toHaveLength(3);
});
