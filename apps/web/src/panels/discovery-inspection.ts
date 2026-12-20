/** ADR-0114. Only open pages request checks. An unchecked entry has no display text. */
import { inspectHidden, type HiddenLocation, type InspectedFact } from '@geomira/discovery/inspect';
import type { FindResult } from '@geomira/discovery/types';
import { cryptoSource } from '@geomira/num/rng';
import type { DiscoveryRuns, DoneRun } from '../discovery-runs';
import type { EditorStore } from '../store';
import { MAIN_SLICE_MS } from '../worker/inline-runner';
import { runSliced, type SliceClock } from '../worker/slicer';

export const PAGE_SIZE = 6;

export function inspectionPage(count: number, page: number): number[] {
  const start = page * PAGE_SIZE;
  const length = Math.max(0, Math.min(PAGE_SIZE, count - start));
  return Array.from({ length }, (_, i) => start + i);
}

interface Source {
  readonly discovery: DiscoveryRuns;
  readonly store: EditorStore;
  readonly run: DoneRun<FindResult>;
}

type Entry = InspectedFact | { readonly reason: string };

const clock: SliceClock = {
  now: () => performance.now(),
  later: (f) => setTimeout(f, 0),
};

/** Scoped to one list in one result. Fold, page or undo without rechecking a finished entry. */
export class Inspections {
  private readonly checked = new Map<number, Entry>();
  private stop: (() => void) | undefined;
  readonly count: number;

  constructor(
    private readonly source: Source,
    private readonly owner: HiddenLocation['owner'] | readonly HiddenLocation[],
    private readonly timer: SliceClock = clock,
  ) {
    const r = source.run.result;
    this.count =
      typeof owner === 'object'
        ? owner.length
        : owner === 'construction'
          ? r.construction.count
          : (r.facts[owner]?.consequences?.count ?? 0);
  }

  readonly snapshot = () => this.checked.size;

  read(index: number): Entry | undefined {
    return this.checked.get(index);
  }

  /**
   * Guard every scheduled task, including delivery. Observe changes synchronously too, so
   * undoing an edit between two slices cannot revive an abandoned check (ADR-0106).
   */
  start(page: number, notify: (index: number) => void): () => void {
    this.stop?.();
    const { discovery, run, store } = this.source;
    const indices = inspectionPage(this.count, page).filter((i) => !this.checked.has(i));
    const fresh = () => discovery.fresh(run, store.current().doc);
    if (!indices.length || !fresh()) return () => undefined;
    let active = true;
    const stale = () => {
      if (!fresh()) close();
    };
    const unedit = store.subscribe(stale);
    const unrun = discovery.subscribe(stale);
    const close = () => {
      if (!active) return;
      active = false;
      unedit();
      unrun();
      this.stop = undefined;
    };
    this.stop = close;
    const later = (f: () => void) => {
      this.timer.later(() => {
        if (active && fresh()) f();
        else close();
      });
    };
    const timer = { now: this.timer.now, later };
    const next = () => {
      const index = indices.shift();
      if (index === undefined) {
        close();
        return;
      }
      this.check(index, timer, (answer) => {
        this.checked.set(index, answer);
        notify(index);
        if (active) next();
      });
    };
    next();
    return close;
  }

  private check(index: number, timer: SliceClock, save: (answer: Entry) => void): void {
    const { store, run } = this.source;
    const loc = typeof this.owner === 'object' ? this.owner[index] : { owner: this.owner, index };
    if (!loc) throw new Error('Missing inspection address');
    const gen = inspectHidden(run.doc, run.result, loc, {
      registry: store.env.registry,
      entropy: cryptoSource((b) => crypto.getRandomValues(b)),
    });
    const deliver = (answer: Entry) => {
      timer.later(() => {
        save(answer);
      });
    };
    runSliced(
      gen,
      { sliceMs: MAIN_SLICE_MS, progressMs: MAIN_SLICE_MS },
      timer,
      {
        progress: () => undefined,
        result: deliver,
        error: () => {
          deliver({ reason: 'The check could not finish.' });
        },
      },
      { deferStart: true },
    );
  }
}
