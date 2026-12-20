import { CLAIM_TESTING, DISCOVERY } from './features';
/**
 * The discovery jobs of the page (ADR-0035, ADR-0036): "What is special?" (find), "Special
 * positions" (hunt) and the branch fixes of a claim (branchFix), each run by the worker host
 * (host.ts) with a fresh seed and stopped at a time budget (`stop`: the job ends with what it
 * has confirmed). A small external store, like test-runs.ts: progress re-renders the Claims
 * panel only. It also holds what the canvas shows for discovery: the objects of a hovered fact
 * (highlighted) and the document being viewed as a draft (a position or a branch fix: a render
 * override, never a document edit, ADR-0024, ADR-0029). Only the CURRENT job of a slot writes
 * it; every job's result keeps the document it ran on, so a result about an earlier figure is
 * marked as such and its edits are not offered.
 */
import type { BranchFixResult } from '@geomira/discovery/branch-fix';
import type { HuntResult } from '@geomira/discovery/hunt';
import type { DiscoveryJob, DiscoveryOutcome } from '@geomira/discovery/job';
import type { DiscoveryProgress, FindResult } from '@geomira/discovery/types';
import type { Document } from '@geomira/kernel/document';
import { assertNever } from '@geomira/num/assert';
import {
  claimOf,
  fixSlot,
  slotOf,
  type Slot,
  matchesRequest,
  sameFigure,
  withDraftDefinitions,
} from './discovery-identity';
import type { EditorStore } from './store';
import { branchRegime, type Regime, type TestRuns } from './test-runs';
import type { DiscoveryCallbacks } from './worker/host';

export { sameFigure } from './discovery-identity';

/** What runs the jobs: the worker host, or a fake in tests. */
export interface DiscoveryHost {
  startDiscovery(job: DiscoveryJob, callbacks: DiscoveryCallbacks): number;
  cancel(id: number): void;
  stop(id: number): void;
}

/** A timer; returns its cancel (the browser's setTimeout, or a fake in tests). */
export type SetTimer = (f: () => void, ms: number) => () => void;

/** The time budget of each job (ms): then the page sends `stop` (ADR-0035 decision 10). */
export const FIND_MS = 20_000;
export const HUNT_MS = 20_000;
export const BRANCH_FIX_MS = 20_000;

/** Figures per local test of a found fact or a branch fix (the Test button's n). */
export const DISCOVERY_N = 200;

/** The immutable request object distinguishes even identical searches with reused host ids. */
interface Source {
  readonly request: DiscoveryJob;
  readonly doc: Document;
}

export type JobRun<R> = Source &
  (
    | {
        readonly status: 'running';
        readonly job: number;
        readonly phase: string;
        readonly done: number;
        readonly total: number;
      }
    | { readonly status: 'done'; readonly result: R }
    | { readonly status: 'cancelled'; readonly stale?: boolean }
    | { readonly status: 'failed'; readonly message: string }
  );

export type DoneRun<R> = Extract<JobRun<R>, { status: 'done' }>;

/** A document the canvas draws instead of the current one, until the view is closed. */
export interface DraftView {
  readonly source: DiscoveryJob;
  readonly doc: Document;
  /** What is viewed ("special position: A moves", "branch fix 1"). */
  readonly label: string;
  /** The objects to highlight in it. */
  readonly objects: readonly number[];
}

export interface DiscoverySnapshot {
  readonly find?: JobRun<FindResult>;
  readonly hunt?: JobRun<HuntResult>;
  /** Branch fixes per claim id. */
  readonly fixes: ReadonlyMap<number, JobRun<BranchFixResult>>;
  /** The objects of the hovered fact (the canvas rings them). */
  readonly highlight: readonly number[];
  readonly view: DraftView | null;
}

const EMPTY: DiscoverySnapshot = { fixes: new Map(), highlight: [], view: null };

/** What the canvas draws of discovery: a snapshot that changes only with the view or the rings. */
export interface CanvasSnapshot {
  readonly highlight: readonly number[];
  readonly view: DraftView | null;
}

const EMPTY_CANVAS: CanvasSnapshot = { highlight: EMPTY.highlight, view: null };

/** A fresh seed for each job (carried by its result). */
function freshSeed(): number {
  return crypto.getRandomValues(new Uint32Array(1))[0] ?? 0;
}

export class DiscoveryRuns {
  private snapshot: DiscoverySnapshot = EMPTY;
  private readonly listeners = new Set<() => void>();
  /** The current job of each slot, and the cancel of its time budget. */
  private readonly current = new Map<Slot, { id: number; source: Source; untime: () => void }>();
  private searchEnabled = DISCOVERY;
  private figure: EditorStore | undefined;
  private tests: TestRuns | undefined;

  constructor(
    private readonly host: DiscoveryHost,
    private readonly setTimer: SetTimer,
    private readonly onError: (message: string) => void,
  ) {}

  /** Follow edits synchronously, even with the discovery panel closed or showing settled state. */
  follow(store: EditorStore, internal?: TestRuns): () => void {
    if (!DISCOVERY) return () => undefined;
    const tests = CLAIM_TESTING ? internal : undefined;
    this.figure = store;
    this.tests = tests;
    let previous = store.getSnapshot();
    const unedit = store.subscribe(() => {
      const before = previous;
      previous = store.getSnapshot();
      if (before.openCount !== previous.openCount) this.clear();
      else if (before.state.doc !== previous.state.doc) this.refresh(true);
    });
    const untest = tests?.subscribe(() => {
      this.refresh(false);
    });
    const unclear = tests?.onClear(() => {
      this.clear();
    });
    return () => {
      unedit();
      untest?.();
      unclear?.();
      this.figure = undefined;
      this.tests = undefined;
      this.clear();
    };
  }

  /** ADR-0272. Drop searches and their previews while retaining internal branch work. */
  setSearchEnabled(enabled: boolean): void {
    if (this.searchEnabled === enabled) return;
    this.searchEnabled = DISCOVERY && enabled;
    if (this.searchEnabled) return;
    this.cancelFind();
    this.cancelHunt();
    const { fixes, view } = this.snapshot;
    this.snapshot = EMPTY;
    this.set({ fixes, view: view?.source.kind === 'branchFix' ? view : null });
  }

  private accepts(request: DiscoveryJob): boolean {
    if (request.kind === 'branchFix' ? !CLAIM_TESTING : !this.searchEnabled) return false;
    const doc = this.figure?.current().doc ?? request.doc;
    if (!sameFigure(request.doc, doc)) return false;
    return (
      request.kind !== 'branchFix' ||
      this.tests === undefined ||
      branchRegime(this.tests.getSnapshot().get(request.claim), doc) === request.regime
    );
  }

  /** Compare with both the rendered document and the live request before taking an action. */
  fresh(run: DoneRun<unknown>, doc: Document, regime?: Regime): boolean {
    const job = run.request;
    return (
      this.runOf(slotOf(job)) === run &&
      sameFigure(job.doc, doc) &&
      (regime === undefined || (job.kind === 'branchFix' && job.regime === regime)) &&
      this.accepts(job)
    );
  }

  private refresh(edited: boolean): void {
    for (const [slot, task] of this.current)
      if (!this.accepts(task.source.request)) this.cancel(slot, true);
    const { find, highlight, view } = this.snapshot;
    if (highlight.length && (find === undefined || !this.accepts(find.request))) this.highlight([]);
    if (view === null) return;
    if (!this.accepts(view.source)) this.setView(null);
    else if (edited) this.setView(view);
  }

  readonly subscribe = (listener: () => void): (() => void) => {
    if (!DISCOVERY) return () => undefined;
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  readonly getSnapshot = (): DiscoverySnapshot => this.snapshot;

  /**
   * The canvas's part (the view and the rings): a job's progress does not change it, so the
   * page and its canvas do not re-render with every progress report.
   */
  readonly getCanvas = (): CanvasSnapshot => this.canvas;

  private canvas: CanvasSnapshot = EMPTY_CANVAS;

  private set(patch: Partial<DiscoverySnapshot>): void {
    this.snapshot = { ...this.snapshot, ...patch };
    const { highlight, view } = this.snapshot;
    if (highlight !== this.canvas.highlight || view !== this.canvas.view)
      this.canvas = { highlight, view };
    for (const l of this.listeners) l();
  }

  private setFix(claim: number, run: JobRun<BranchFixResult>): void {
    const fixes = new Map(this.snapshot.fixes);
    fixes.set(claim, run);
    this.set({ fixes });
  }

  /** Writes a run every slot can hold (running, cancelled, failed). */
  private writeAny(slot: Slot, run: JobRun<never>): void {
    if (slot === 'find') this.set({ find: run });
    else if (slot === 'hunt') this.set({ hunt: run });
    else this.setFix(claimOf(slot), run);
  }

  private run(request: DiscoveryJob, ms: number): void {
    if (!this.accepts(request)) return;
    const slot = slotOf(request);
    this.cancel(slot);
    if (slot === 'find') this.highlight([]);
    const view = this.snapshot.view;
    if (view !== null && slotOf(view.source) === slot) this.setView(null);
    const source = { request, doc: request.doc };
    const mine = () => this.current.get(slot)?.source === source;
    const finish = () => {
      this.current.get(slot)?.untime();
      this.current.delete(slot);
    };
    const id = this.host.startDiscovery(request, {
      progress: (p) => {
        if (mine() && p.job === request.kind)
          this.writeAny(slot, { status: 'running', job: id, ...source, ...phaseOf(p) });
      },
      result: (r) => {
        if (!mine()) return;
        finish();
        this.settle(source, r);
      },
      error: (message) => {
        if (!mine()) return;
        finish();
        this.writeAny(slot, { status: 'failed', ...source, message });
        this.onError(`a discovery job failed: ${message}`);
      },
    });
    const untime = this.setTimer(() => {
      if (mine()) this.host.stop(id);
    }, ms);
    this.current.set(slot, { id, source, untime });
    this.writeAny(slot, {
      status: 'running',
      job: id,
      ...source,
      phase: 'starting',
      done: 0,
      total: 1,
    });
  }

  private settle(source: Source, result: DiscoveryOutcome): void {
    const slot = slotOf(source.request);
    if (!matchesRequest(source.request, result)) {
      this.writeAny(slot, {
        ...source,
        status: 'failed',
        message: 'result for a different request',
      });
      return;
    }
    switch (result.kind) {
      case 'cancelled':
        this.writeAny(slot, { ...source, status: 'cancelled' });
        return;
      case 'invalid':
        this.writeAny(slot, { ...source, status: 'failed', message: result.reason });
        return;
      case 'found':
        this.set({ find: { ...source, status: 'done', result } });
        return;
      case 'positions':
        this.set({ hunt: { ...source, status: 'done', result } });
        return;
      case 'fixes':
        if (source.request.kind === 'branchFix')
          this.setFix(source.request.claim, { ...source, status: 'done', result });
        return;
      default:
        assertNever(result, 'discovery result');
    }
  }

  find(doc: Document): void {
    if (!this.searchEnabled) return;
    this.run({ kind: 'find', doc, seed: freshSeed(), budget: { n: DISCOVERY_N } }, FIND_MS);
  }

  hunt(doc: Document): void {
    if (!this.searchEnabled) return;
    this.run({ kind: 'hunt', doc, seed: freshSeed() }, HUNT_MS);
  }

  branchFix(doc: Document, claim: number, regime: Regime): void {
    if (!CLAIM_TESTING) return;
    this.run(
      { kind: 'branchFix', doc, claim, regime, seed: freshSeed(), n: DISCOVERY_N },
      BRANCH_FIX_MS,
    );
  }

  /** Cancels a running find (nothing is reported). */
  cancelFind(request?: DiscoveryJob): void {
    this.cancel('find', false, request);
  }

  cancelHunt(request?: DiscoveryJob): void {
    this.cancel('hunt', false, request);
  }

  cancelFix(claim: number, request?: DiscoveryJob): void {
    this.cancel(fixSlot(claim), false, request);
  }

  private cancel(slot: Slot, stale = false, request?: DiscoveryJob): void {
    const c = this.current.get(slot);
    if (c === undefined || (request !== undefined && c.source.request !== request)) return;
    c.untime();
    this.current.delete(slot);
    this.host.cancel(c.id);
    this.writeAny(slot, { status: 'cancelled', ...c.source, stale });
  }

  private runOf(slot: Slot) {
    if (slot === 'find') return this.snapshot.find;
    if (slot === 'hunt') return this.snapshot.hunt;
    return this.snapshot.fixes.get(claimOf(slot));
  }

  /** The objects to ring on the canvas (a hovered fact), or none. */
  highlight(objects: readonly number[], source?: DiscoveryJob): void {
    if (!this.searchEnabled) return;
    if (
      objects.length &&
      this.figure !== undefined &&
      (source === undefined || this.snapshot.find?.status !== 'done')
    )
      return;
    if (source !== undefined && (source !== this.snapshot.find?.request || !this.accepts(source)))
      return;
    const h = this.snapshot.highlight;
    if (h.length === objects.length && h.every((x, i) => x === objects[i])) return;
    this.set({ highlight: objects });
  }

  /** Draws `view` on the canvas instead of the figure (null: the figure again). */
  setView(view: DraftView | null): void {
    if (!DISCOVERY) return;
    if (view === null) {
      if (this.snapshot.view !== null) this.set({ view });
      return;
    }
    const run = this.runOf(slotOf(view.source));
    if (run?.status !== 'done' || run.request !== view.source || !this.accepts(view.source)) return;
    const doc = withDraftDefinitions(this.figure?.current().doc ?? run.doc, view.doc);
    this.set({ view: { ...view, doc } });
  }

  /** Forgets every job and view (another figure was opened). */
  clear(): void {
    for (const slot of [...this.current.keys()]) this.cancel(slot);
    this.snapshot = EMPTY;
    this.canvas = EMPTY_CANVAS;
    for (const l of this.listeners) l();
  }
}

function phaseOf(p: DiscoveryProgress) {
  return { phase: p.phase, done: p.done, total: Math.max(1, p.total) };
}
