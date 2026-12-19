/** ADR-0237. A stop in either part of the scan must be final for both. */
import { expect, it } from 'vitest';
import { interleave } from '../src/interleave';
import type { DiscoveryCommand, DiscoveryProgress } from '../src/types';

type Work = Generator<DiscoveryProgress, string, DiscoveryCommand>;

function* steps(phase: string, total: number, calls: string[]): Work {
  calls.push(phase);
  for (let done = 0; done < total; ++done) {
    const cmd = yield { kind: 'progress', job: 'find', phase, done, total };
    if (cmd) return phase + cmd;
  }
  return phase + 'done';
}

function check(order: string, stop: number, cmd: NonNullable<DiscoveryCommand>) {
  const calls: string[] = [];
  const count = (p: string) => order.split(p).length - 1;
  const run = interleave(steps('A', count('A'), calls), steps('B', count('B'), calls));
  let x = run.next();
  let i = 0;
  while (!x.done) {
    expect(x.value.phase).toBe(order[i++]);
    x = run.next(i === stop ? cmd : undefined);
    if (i === stop) expect(x.done).toBe(true);
  }
  expect(i).toBe(stop || order.length);
  expect(calls).toEqual(stop === 1 && order.startsWith('A') ? ['A'] : ['A', 'B']);
  const result = (name: string) => {
    if (!calls.includes(name)) return undefined;
    // A job returns normally on the next turn after its final yield.
    const last = order.lastIndexOf(name) + 1;
    const finished = !stop || !last || stop > last + 1;
    return name + (finished ? 'done' : cmd);
  };
  expect(x.value).toEqual({ scan: result('A'), other: result('B') });
}

it('takes turns until either job finishes, then drains the other', () => {
  for (const order of ['', 'AA', 'BB', 'AB', 'ABAB', 'ABAA', 'ABABB', 'ABAAA']) {
    for (let i = 0; i <= order.length; ++i) {
      check(order, i, 'stop');
      check(order, i, 'cancel');
    }
  }
});

it('rejects a generator that continues after an interruption', () => {
  function* broken(): Work {
    for (;;) yield { kind: 'progress', job: 'find', phase: 'A', done: 0, total: 1 };
  }
  const run = interleave(broken(), steps('B', 1, []));
  run.next();
  expect(() => run.next('stop')).toThrow('continued after an interruption');
});
