/**
 * Runs a job's generator in time slices (SPEC §16), for the Web Worker (test-worker.ts) and
 * for the page itself when workers are unavailable (inline-runner.ts, Run 12): one loop, so
 * both run a job identically.
 *
 * A slice runs generator steps until the next step would end past `sliceMs`, judged by the
 * longest of the last RECENT_STEPS steps (a step is one figure of the tester; the first step
 * also prepares the job and is not used for the prediction, the last also forms the verdict);
 * it always runs at least one step. Then it yields to
 * the event loop through `later`, so messages (a cancel) and, on the page, input and drawing
 * get their turn. So a slice is at most `sliceMs`, unless a single step is longer than the
 * recent ones (then by at most that step). Progress is reported at most every `progressMs`; a cancel is read between two
 * steps and answered by the generator itself (`next('cancel')`).
 */
import type { JobProgress, JobResult } from '@geomira/claims/job';

/**
 * Where a job's reports go (the worker host's callbacks, re-exported by host.ts): a claim
 * test's by default, a discovery job's (ADR-0035) with its own progress and outcome.
 */
export interface JobCallbacks<P = JobProgress, R = JobResult> {
  readonly progress: (p: P) => void;
  readonly result: (r: R) => void;
  readonly error: (message: string) => void;
}

/** The clock and the scheduler of a slice loop (the platform's, or a fake in tests). */
export interface SliceClock {
  /** Milliseconds, monotonic. */
  readonly now: () => number;
  /** Runs `f` in a later task of the event loop. */
  readonly later: (f: () => void) => void;
}

/** ADR-0254. Schedule each continuation in its own task. Nested timers
 * impose a delay on every slice, even on a dedicated worker. Use one
 * channel per clock and preserve FIFO order across simultaneous jobs. */
export function taskClock(): SliceClock {
  const queue: (() => void)[] = [];
  const channel = new MessageChannel();
  channel.port1.onmessage = () => {
    queue.shift()?.();
  };
  return {
    now: () => performance.now(),
    later: (f) => {
      queue.push(f);
      channel.port2.postMessage(0);
    },
  };
}

export interface SliceOptions {
  readonly sliceMs: number;
  readonly progressMs: number;
  /** True once the job should stop (read between two steps). */
  readonly cancelled?: () => boolean;
  /**
   * True once the host's time budget is over (a discovery job, ADR-0035 decision 10): the
   * generator is sent `stop` and finishes with what it has confirmed.
   */
  readonly stopped?: () => boolean;
}

/** How many recent steps predict the next one. */
export const RECENT_STEPS = 16;

/** What the loop sends a generator between two steps. */
export type SliceCommand = 'cancel' | 'stop' | undefined;

export type JobGenerator<P = JobProgress, R = JobResult> = Generator<P, R, SliceCommand>;

/**
 * Starts the slice loop; the first slice runs now unless `deferStart`. A claim test's generator
 * (its commands: `cancel`) is never sent `stop`: only a job given `stopped` is.
 */
export function runSliced<P, R>(
  it: JobGenerator<P, R>,
  options: SliceOptions,
  clock: SliceClock,
  sink: JobCallbacks<P, R>,
  start: { readonly deferStart?: boolean } = {},
): void {
  const cancelled = options.cancelled ?? (() => false);
  const stopped = options.stopped ?? (() => false);
  let lastPost: number | null = null;
  let first = true;
  const recent: number[] = [];
  const predicted = () => Math.max(0, ...recent);
  let stopSent = false;
  const step = (cmd?: SliceCommand): IteratorResult<P, R> => {
    const t0 = clock.now();
    const r = it.next(cmd);
    if (!first) recent.push(clock.now() - t0);
    if (recent.length > RECENT_STEPS) recent.shift();
    first = false;
    return r;
  };
  const slice = (): void => {
    try {
      const begin = clock.now();
      let r = step();
      while (
        r.done !== true &&
        !cancelled() &&
        (stopSent || !stopped()) &&
        clock.now() - begin + predicted() <= options.sliceMs
      )
        r = step();
      if (r.done !== true && cancelled()) r = step('cancel');
      else if (r.done !== true && !stopSent && stopped()) {
        stopSent = true;
        r = step('stop');
      }
      if (r.done === true) {
        sink.result(r.value);
        return;
      }
      const now = clock.now();
      if (lastPost === null || now - lastPost >= options.progressMs) {
        lastPost = now;
        sink.progress(r.value);
      }
      clock.later(slice);
    } catch (e) {
      sink.error(e instanceof Error ? e.message : String(e));
    }
  };
  if (start.deferStart === true) clock.later(slice);
  else slice();
}
