/** ADR-0111. Exercise the discovery-only boundary before the release capability is enabled. */
import { afterEach, expect, it, vi } from 'vitest';
import { parse } from '@geomira/lang/parse';
import { DiscoveryRuns } from '../src/discovery-runs';
import { TestRuns } from '../src/test-runs';
import { EditorStore } from '../src/store';
import { TestHost } from '../src/worker/host';
import { InlineRunner } from '../src/worker/inline-runner';
import type { FromWorker, ToWorker } from '../src/worker/protocol';
import { CLAIM_TESTING, CLAIMS_UNAVAILABLE } from '../src/features';
import { registry } from './helpers';

vi.mock('../src/features', async (original) => ({
  ...(await original<typeof import('../src/features')>()),
  DISCOVERY: true,
}));

const TEXT = 'A=(0,0)\nB=(3,0)\nM=midpoint(A,B)\nclaim AM = MB\nassume greater(dist(A,B),1)\n';
const doc = parse(TEXT, registry).doc;
const claim = doc.claims[0]?.id ?? 0;
const find = { kind: 'find', seed: 1, doc } as const;
const hunt = { kind: 'hunt', seed: 2, doc } as const;
const tested = { kind: 'testClaim', claim, regime: 'local', seed: 3, n: 1, doc } as const;
const fix = { ...tested, kind: 'branchFix' } as const;

afterEach(() => {
  vi.unstubAllGlobals();
});

function setup() {
  const postMessage = vi.fn<(m: ToWorker) => void>();
  const createWorker = vi.fn(() => ({
    postMessage,
    addEventListener: vi.fn(),
    terminate: vi.fn(),
  }));
  const setTimer = vi.fn(() => vi.fn());
  const later = vi.fn();
  const inline = new InlineRunner({ registry }, { now: () => 0, later });
  const host = new TestHost({ createWorker, setTimer, inline: () => inline });
  const callbacks = { progress: vi.fn(), result: vi.fn(), error: vi.fn() };
  return { host, createWorker, setTimer, postMessage, callbacks, later, inline };
}

it('observes figure edits only, without warming, subscribing to tests or starting fixes', () => {
  expect(CLAIM_TESTING).toBe(false);
  const { host, createWorker, setTimer, postMessage, callbacks } = setup();
  const store = new EditorStore({ registry }, callbacks.error);
  store.openText(TEXT, 'link');
  const figure = store.current().doc;
  const tests = new TestRuns(host, callbacks.error);
  const signals = vi.fn();
  const listen = vi.spyOn(tests, 'subscribe');
  const onClear = vi.spyOn(tests, 'onClear');
  const runs = new DiscoveryRuns(host, setTimer, callbacks.error);
  const stop = runs.follow(store, tests);
  expect(listen).not.toHaveBeenCalled();
  expect(onClear).not.toHaveBeenCalled();
  tests.subscribe(signals);
  tests.onClear(signals);
  tests.warm();
  host.warm();
  tests.start(figure, claim, 'local');
  tests.start(figure, claim, 'global');
  tests.clear();
  runs.branchFix(figure, claim, 'local');
  expect(signals).not.toHaveBeenCalled();
  expect(createWorker).not.toHaveBeenCalled();
  expect(setTimer).not.toHaveBeenCalled();
  expect(runs.getSnapshot().fixes.size).toBe(0);
  const heard = vi.fn();
  const unsubscribe = runs.subscribe(heard);
  runs.find(figure);
  runs.hunt(figure);
  expect(heard).toHaveBeenCalledTimes(2);
  expect(postMessage.mock.calls.map(([m]) => m.type === 'discover' && m.job.kind)).toEqual([
    'find',
    'hunt',
  ]);
  store.command('claim A = B');
  expect(runs.getSnapshot().find).toMatchObject({ status: 'cancelled', stale: true });
  expect(runs.getSnapshot().hunt).toMatchObject({ status: 'cancelled', stale: true });
  expect(heard).toHaveBeenCalledTimes(4);
  unsubscribe();
  stop();
  expect(heard).toHaveBeenCalledTimes(4);
  expect(callbacks.error).not.toHaveBeenCalled();
});

it('rejects retired and mismatched jobs before sending or queuing a page task', () => {
  const { host, createWorker, callbacks, later, inline } = setup();
  for (const target of [host, inline]) {
    for (const regime of ['local', 'global'] as const) {
      expect(target.start({ ...tested, regime }, callbacks)).toBe(0);
      expect(target.startDiscovery({ ...fix, regime }, callbacks)).toBe(0);
    }
    for (const bad of [
      null,
      undefined,
      {},
      tested,
      { ...find, kind: 'future' },
      { ...find, doc: {} },
      { ...hunt, seed: NaN },
      { ...find, budget: { n: '100' } },
      { ...find, budget: { n: 0 } },
    ])
      expect(target.startDiscovery(bad as never, callbacks)).toBe(0);
  }
  expect(callbacks.error).toHaveBeenCalledWith(CLAIMS_UNAVAILABLE);
  expect(callbacks.progress).not.toHaveBeenCalled();
  expect(callbacks.result).not.toHaveBeenCalled();
  expect(later).not.toHaveBeenCalled();
  expect(createWorker).not.toHaveBeenCalled();
  expect(host.runner()).toEqual({ kind: 'idle' });
});

it('the page fallback can run both searches without the retired actions', () => {
  const { callbacks } = setup();
  const tasks: (() => void)[] = [];
  const inline = new InlineRunner({ registry }, { now: () => 0, later: (f) => tasks.push(f) });
  const host = new TestHost({ createWorker: () => null, inline: () => inline, setTimer: vi.fn() });
  host.startDiscovery(find, callbacks);
  host.startDiscovery(hunt, callbacks);
  expect(host.runner().kind).toBe('page');
  expect(callbacks.result).not.toHaveBeenCalled();
  while (tasks.length) tasks.shift()?.();
  expect(callbacks.error).not.toHaveBeenCalled();
  expect(callbacks.result).toHaveBeenCalledWith(expect.objectContaining({ kind: 'found' }));
  expect(callbacks.result).toHaveBeenCalledWith(expect.objectContaining({ kind: 'positions' }));
});

it('the actual worker accepts only discovery searches, including for untyped messages', async () => {
  const events = new EventTarget();
  const output: FromWorker[] = [];
  vi.stubGlobal('addEventListener', events.addEventListener.bind(events));
  vi.stubGlobal('postMessage', (m: FromWorker) => output.push(m));
  await import('../src/worker/test-worker');
  expect(output).toEqual([{ type: 'ready', id: 0 }]);
  const send = (data: unknown) => events.dispatchEvent(new MessageEvent('message', { data }));
  for (const m of [
    null,
    { type: 'run', id: 3, job: find },
    { type: 'discover', id: 4, job: tested },
    { type: 'discover', id: 5, job: null },
    { type: 'discover', id: NaN, job: hunt },
    { type: 'discover', id: 6, job: { ...hunt, kind: 'future' } },
    { type: 'discover', id: 7, job: { ...find, doc: {} } },
    { type: 'discover', id: 8, job: { ...hunt, seed: 'wrong' } },
    { type: 'discover', id: 9, job: { ...find, budget: 'wrong' } },
    { type: 'discover', id: 12, job: { ...find, budget: { n: 0 } } },
  ])
    send(m);
  send({ type: 'run', id: 10, job: tested });
  send({ type: 'discover', id: 11, job: fix });
  for (const id of [10, 11])
    expect(output).toContainEqual({ type: 'error', id, message: CLAIMS_UNAVAILABLE });
  send({ type: 'discover', id: 1, job: find });
  send({ type: 'discover', id: 2, job: hunt });
  await vi.waitFor(() => {
    expect(output.filter((m) => m.type === 'found')).toHaveLength(2);
  });
  for (const m of output) {
    if (m.type === 'ready' || m.type === 'error') continue;
    expect([1, 2]).toContain(m.id);
    expect(['found-progress', 'found']).toContain(m.type);
    if (m.type === 'found') expect(m.result.kind).toBe(m.id === 1 ? 'found' : 'positions');
  }
});

/** ADR-0245. The queued worker never sends ready. All work moves to a real page runner. */
function silentWorker() {
  const tasks: (() => void)[] = [];
  const events = new EventTarget();
  const worker = {
    postMessage: vi.fn<(message: ToWorker) => void>(),
    terminate: vi.fn(),
    addEventListener(type: 'message' | 'error', f: (e: never) => void) {
      events.addEventListener(type, f as EventListener);
    },
  };
  let expire: () => void = vi.fn();
  const inline = new InlineRunner({ registry }, { now: () => 0, later: (f) => tasks.push(f) });
  const host = new TestHost({
    createWorker: () => worker,
    inline: () => inline,
    setTimer: (f) => {
      expire = f;
      return vi.fn();
    },
  });
  const fail = () =>
    events.dispatchEvent(Object.assign(new Event('error'), { message: 'Startup failed' }));
  const finish = () => {
    while (tasks.length) tasks.shift()?.();
    expect(worker.terminate).toHaveBeenCalledTimes(1);
    expect(host.runner().kind).toBe('page');
  };
  return {
    host,
    worker,
    expire: () => {
      expire();
    },
    fail,
    finish,
  };
}

it.each([find, hunt])('retains cancellation and stop for separate queued $kind jobs', (job) => {
  const { host, expire, finish, worker } = silentWorker();
  const start = () => {
    const callbacks = { error: vi.fn(), progress: vi.fn(), result: vi.fn() };
    const id = host.startDiscovery(job, callbacks);
    return { ...callbacks, id };
  };
  const cancelled = start();
  const stopped = start();
  const both = start();
  const live = start();
  host.cancel(cancelled.id);
  host.stop(cancelled.id);
  host.stop(stopped.id);
  host.stop(both.id);
  host.cancel(both.id);
  expire();
  finish();
  for (const cb of [cancelled, stopped, both, live]) {
    expect(cb.error).not.toHaveBeenCalled();
    expect(cb.result).toHaveBeenCalledTimes(1);
  }
  for (const cb of [cancelled, both]) {
    expect(cb.result).toHaveBeenCalledWith({ kind: 'cancelled' });
    expect(cb.progress).not.toHaveBeenCalled();
  }
  const kind = job.kind === 'find' ? 'found' : 'positions';
  expect(stopped.result).toHaveBeenCalledWith(expect.objectContaining({ kind, stopped: true }));
  expect(live.result).toHaveBeenCalledWith(expect.objectContaining({ kind, stopped: false }));
  for (const [m] of worker.postMessage.mock.calls)
    expect(m.type === 'discover' ? m.job.kind : m.type).toMatch(/^(find|hunt|stop|cancel)$/);
});

it('ignores errors from a terminated worker during fallback', () => {
  const { host, fail, finish } = silentWorker();
  const callbacks = { progress: vi.fn(), result: vi.fn(), error: vi.fn() };
  const id = host.startDiscovery(find, callbacks);
  host.cancel(id);
  fail();
  fail();
  finish();
  expect(callbacks.error).not.toHaveBeenCalled();
  expect(callbacks.result).toHaveBeenCalledExactlyOnceWith({ kind: 'cancelled' });
});
