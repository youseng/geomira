/** Run the real freshness and dispatch guards with a controlled finder result. */
import type { DiscoveryJob } from '@geomira/discovery/job';
import { DEFAULT_FIND_BUDGET, type FindResult, type Fact } from '@geomira/discovery/types';
import { parse } from '@geomira/lang/parse';
import { DiscoveryRuns, type DiscoveryHost } from '../src/discovery-runs';
import { EditorStore } from '../src/store';
import type { DiscoveryCallbacks } from '../src/worker/host';
import { registry } from './helpers';

export const FIGURE = parse(
  `@version 1
A=(1,5)
B=(-3,0)
C=(4,1)
O=circumcenter(A,B,C)
H=orthocenter(A,B,C)
G=centroid(A,B,C)
M=midpoint(B,C)`,
  registry,
).doc;

export function fact(kind: string, ...objects: number[]): Fact {
  const key = kind + '(' + objects.map((x) => '#' + String(x)).join('|') + ')';
  return { key, kind, args: objects.map((id) => ({ id })), objects };
}

export function finder(fields: Partial<FindResult> = {}) {
  const fail = (reason: string): never => {
    throw new Error(reason);
  };
  const store = new EditorStore({ registry }, fail);
  store.open(FIGURE, 'example');
  const jobs: { job: DiscoveryJob; cb: DiscoveryCallbacks }[] = [];
  const host: DiscoveryHost = {
    startDiscovery: (job, cb) => jobs.push({ job, cb }),
    stop: () => fail('unexpected stop'),
    cancel: () => fail('unexpected cancellation'),
  };
  const discovery = new DiscoveryRuns(host, () => () => undefined, fail);
  discovery.follow(store);
  const again = () => {
    discovery.find(store.current().doc);
    const h = jobs.at(-1);
    if (!h || h.job.kind !== 'find') throw new Error('missing finder request');
    h.cb.result({
      kind: 'found',
      budget: DEFAULT_FIND_BUDGET,
      seed: h.job.seed,
      facts: [],
      beyondResults: 0,
      construction: { count: 0, shown: [] },
      unconfirmed: [],
      untested: 0,
      kinds: [],
      notSearched: [],
      stopped: false,
      caps: [],
      ...fields,
    });
    const run = discovery.getSnapshot().find;
    if (run?.status !== 'done') throw new Error('expected a finished finder');
    return run;
  };
  return { store, discovery, again, jobs, run: again() };
}
