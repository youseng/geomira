/** ADR-0254. A worker must yield between slices without a chain of nested timers. */
import { afterEach, expect, it, vi } from 'vitest';
import { parse } from '@geomira/lang/parse';
import { createRegistry } from '@geomira/kernel/registry';
import type { FromWorker, ToWorker } from '../src/worker/protocol';

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

it('gives stop and cancel separate turns while nested timers are clamped', async () => {
  const tasks: (() => void)[] = [];
  const output: FromWorker[] = [];
  const events = new EventTarget();
  const send = (data: ToWorker) => events.dispatchEvent(new MessageEvent('message', { data }));
  class TestChannel {
    port1 = { onmessage: undefined as (() => void) | undefined };
    port2 = { postMessage: () => tasks.push(() => this.port1.onmessage?.()) };
  }
  const { doc } = parse('A=(0,0)\nB=(4,0)\nC=(1,3)\nH=orthocenter(A,B,C)\n', createRegistry());
  vi.stubGlobal('addEventListener', events.addEventListener.bind(events));
  vi.stubGlobal('MessageChannel', TestChannel);
  vi.stubGlobal('postMessage', (m: FromWorker) => output.push(m));
  await import('../src/worker/test-worker');
  let now = 0;
  vi.spyOn(performance, 'now').mockImplementation(() => (now += 20));
  const timer = vi.spyOn(globalThis, 'setTimeout').mockImplementation(vi.fn());
  const job = { kind: 'find', doc, seed: 254 } as const;
  send({ type: 'discover', id: 1, job });
  send({ type: 'discover', id: 2, job });
  expect(tasks).toHaveLength(2);
  expect(output.some((m) => m.type === 'found')).toBe(false);
  tasks.shift()?.();
  expect(tasks).toHaveLength(2);
  send({ type: 'stop', id: 1 });
  send({ type: 'cancel', id: 2 });
  for (let i = 0; i < 8 && tasks.length; i++) tasks.shift()?.();
  expect(tasks).toHaveLength(0);
  expect(timer).not.toHaveBeenCalled();
  expect(output.filter((m) => m.type === 'error')).toEqual([]);
  expect(output.filter((m) => m.type === 'found')).toMatchObject([
    { id: 2, result: { kind: 'cancelled' } },
    { id: 1, result: { kind: 'found', stopped: true, testsRun: 0 } },
  ]);
});
