/** ADR-0106. Exercise retained handlers and canvas state, even while the panel is closed. */
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { newCollector, type Verdict } from '@geomira/claims/verdict';
import type { TestClaimJob } from '@geomira/claims/job';
import type { DiscoveryJob } from '@geomira/discovery/job';
import type { Fix } from '@geomira/discovery/branch-fix';
import { DEFAULT_HUNT_BUDGET, type Position } from '@geomira/discovery/hunt';
import { DEFAULT_FIND_BUDGET, type Fact, type FoundFact } from '@geomira/discovery/types';
import { assertNever } from '@geomira/num/assert';
import { ref } from '@geomira/kernel/expr';
import { parse } from '@geomira/lang/parse';
import { print } from '@geomira/lang/print';
import {
  addFact,
  applyFix,
  openPosition,
  previewFix,
  viewPosition,
} from '../src/discovery-actions';
import { DISCOVERY_N, DiscoveryRuns, type DiscoveryHost } from '../src/discovery-runs';
import { BranchFixes } from '../src/panels/BranchFixes';
import { DiscoverySection } from '../src/panels/DiscoveryPanel';
import { EditorStore } from '../src/store';
import { TestRuns, type JobHost, type Regime } from '../src/test-runs';
import type { DiscoveryCallbacks, JobCallbacks } from '../src/worker/host';
import { registry } from './helpers';

const TEXT = `O=(0,0)
A=(-7,1/10)
B=(7,1/10)
P=(1/50,4)
k=circle(O,5)
l=line(A,B)
X=intersect(l,k,near(P))
S=intersect(l,k,along(-))
R=other(l,k,S)
claim X = R`;
const DOC = parse(TEXT, registry).doc;
const CLAIM = DOC.claims[0]?.id ?? -1;
const id = (name: string) => DOC.objects.find((o) => o.name === name)?.id ?? -1;

function line(...names: string[]): Fact {
  const objects = names.map(id);
  return { kind: 'collinear', key: names.join(','), args: objects.map((id) => ({ id })), objects };
}

/** Fake worker messages. The browser flows exercise the real searches. */
function verdict(kind: Verdict['kind'], regime: Regime = 'local'): Verdict {
  return {
    kind,
    regime,
    text: kind,
    seed: 1,
    n: DISCOVERY_N,
    tested: DISCOVERY_N,
    attempts: DISCOVERY_N,
    tally: { ...newCollector().tally, true: DISCOVERY_N },
    rungs: { numeric: DISCOVERY_N },
    current: { value: 'true', rung: 'numeric' },
    reasons: [],
  };
}

const FACT: FoundFact = {
  ...line('A', 'B', 'S'),
  verdict: verdict('holds'),
  rungs: 'numeric, 200/200',
  exact: false,
  chain: [line('A', 'B', 'S'), line('A', 'B', 'R')],
};
const target = line('A', 'B', 'O');
const POSITION: Position = {
  target,
  facts: [target],
  doc: parse(TEXT.replace('O=(0,0)', 'O=(0,1/10)'), registry).doc,
  object: id('O'),
  path: [],
  rung: 'exact over Q',
};

function fixOf(): Fix {
  const doc = parse(TEXT.replace('near(P)', 'along(+)'), registry).doc;
  const x = doc.objects.find((o) => o.name === 'X');
  if (x === undefined) throw new Error('missing intersection');
  return {
    doc,
    edits: [{ id: x.id, def: x.def }],
    repeats: [],
    moves: [],
    flipped: [],
    verdict: verdict('holds'),
    rungs: 'numeric, 200/200',
  };
}
const FIX = fixOf();

class Host implements DiscoveryHost, JobHost {
  readonly requests: { job: DiscoveryJob; cb: DiscoveryCallbacks }[] = [];
  readonly cancelled: number[] = [];
  readonly stopped: number[] = [];
  readonly tests: JobCallbacks[] = [];
  startDiscovery(job: DiscoveryJob, cb: DiscoveryCallbacks): number {
    return this.requests.push({ job, cb });
  }
  start(_job: TestClaimJob, cb: JobCallbacks): number {
    return this.tests.push(cb) + 100;
  }
  cancel(job: number) {
    this.cancelled.push(job);
  }
  stop(job: number) {
    this.stopped.push(job);
  }
  warm() {}
  finish() {
    const request = this.requests.at(-1);
    if (request === undefined) throw new Error('missing request');
    const { job, cb } = request;
    const seed = job.seed;
    switch (job.kind) {
      case 'find':
        cb.result({
          kind: 'found',
          seed,
          budget: DEFAULT_FIND_BUDGET,
          facts: [FACT],
          beyondResults: 0,
          construction: { count: 0, shown: [] },
          unconfirmed: [],
          untested: 0,
          kinds: [],
          notSearched: [],
          stopped: false,
          caps: [],
        });
        return;
      case 'hunt':
        cb.result({
          kind: 'positions',
          seed,
          budget: DEFAULT_HUNT_BUDGET,
          positions: [POSITION],
          targets: 1,
          falseCandidates: 1,
          stopped: false,
          skipped: { hypotheses: 0, degenerate: 0, notFound: 0, repeated: 0 },
        });
        return;
      case 'branchFix':
        cb.result({
          kind: 'fixes',
          seed,
          regime: job.regime,
          sites: [id('X')],
          fixes: [FIX],
          checked: 2,
          total: 2,
        });
        return;
      default:
        return assertNever(job, 'job');
    }
  }
}

function setup() {
  const host = new Host();
  const errors: string[] = [];
  const error = (message: string) => errors.push(message);
  const timers: (() => void)[] = [];
  const store = new EditorStore({ registry }, error);
  store.open(DOC, 'example');
  const discovery = new DiscoveryRuns(
    host,
    (f) => {
      timers.push(f);
      return () => undefined;
    },
    error,
  );
  const tests = new TestRuns(host, error);
  discovery.follow(store, tests);
  tests.start(DOC, CLAIM, 'local');
  host.tests[0]?.result({ kind: 'verdict', verdict: verdict('mixed') });
  return { store, discovery, host, errors, timers, tests };
}

function ready() {
  const state = setup();
  const { discovery, store, host } = state;
  discovery.find(DOC);
  host.finish();
  discovery.hunt(DOC);
  host.finish();
  discovery.branchFix(DOC, CLAIM, 'local');
  host.finish();
  const { find, hunt, fixes } = discovery.getSnapshot();
  const fix = fixes.get(CLAIM);
  if (find?.status !== 'done' || hunt?.status !== 'done' || fix?.status !== 'done')
    throw new Error('expected all three searches to finish');
  return {
    ...state,
    find: { store, discovery, run: find },
    hunt: { store, discovery, run: hunt },
    fix: { store, discovery, run: fix, claim: CLAIM, regime: 'local' as const },
  };
}

function change(store: EditorStore, kind: 'claim' | 'assumption') {
  const objects = store.current().doc.objects;
  const edit =
    kind === 'claim'
      ? store.apply({
          kind: 'addClaim',
          claim: { kind: 'equal', args: [ref(id('A')), ref(id('B'))] },
        })
      : store.apply({
          kind: 'addAssumption',
          assumption: { kind: 'acute', args: ['A', 'B', 'P'].map(id).map(ref) },
        });
  expect(edit.ok).toBe(true);
  expect(store.current().doc.objects).toBe(objects);
}

function presentation(store: EditorStore, discovery: DiscoveryRuns, regime: Regime = 'local') {
  const props = { store, discovery, state: store.current() };
  return renderToStaticMarkup(
    <>
      <DiscoverySection {...props} />
      <BranchFixes {...props} claim={CLAIM} regime={regime} />
    </>,
  );
}

function style(store: EditorStore) {
  expect(store.apply({ kind: 'style', id: id('O'), style: { color: 'red' } }).ok).toBe(true);
}

describe.each(['claim', 'assumption'] as const)('%s-only change', (kind) => {
  it('invalidates the panels, draft, hover and each already captured action', () => {
    const { store, discovery, find, hunt, fix } = ready();
    discovery.highlight(FACT.objects, find.run.request);
    viewPosition(hunt, POSITION);
    expect(discovery.getCanvas().highlight).toEqual(FACT.objects);
    expect(discovery.getCanvas().view?.label).toBe('special position 1');
    change(store, kind);
    expect(discovery.getCanvas()).toEqual({ highlight: [], view: null });
    const html = presentation(store, discovery);
    expect(html.match(/class="stale-note"/gu)).toHaveLength(3);
    for (const label of ['Add as claims', 'View', 'Open as new figure', 'Preview', 'Apply'])
      expect(html).toContain('disabled="">' + label + '</button>');
    const edited = store.getSnapshot();
    viewPosition(hunt, POSITION);
    openPosition(hunt, POSITION);
    addFact(find, FACT);
    previewFix(fix, FIX);
    applyFix(fix, FIX);
    discovery.highlight(FACT.objects, find.run.request);
    expect(store.getSnapshot()).toBe(edited);
    expect(discovery.getCanvas()).toEqual({ highlight: [], view: null });
    expect(store.apply({ kind: 'undo' }).ok).toBe(true);
    expect(presentation(store, discovery)).not.toContain('stale-note');
    expect(discovery.getCanvas().view).toBeNull();
  });

  it('cancels pending work and drops late progress, results, errors and timers even after undo', () => {
    const { discovery, store, host, timers, errors } = setup();
    discovery.find(DOC);
    discovery.hunt(DOC);
    discovery.branchFix(DOC, CLAIM, 'local');
    style(store);
    expect(host.cancelled).toHaveLength(0);
    change(store, kind);
    expect(host.cancelled).toEqual([1, 2, 3]);
    const cancelled = discovery.getSnapshot();
    expect(cancelled.find).toMatchObject({ status: 'cancelled', stale: true });
    expect(cancelled.hunt).toMatchObject({ status: 'cancelled', stale: true });
    expect(cancelled.fixes.get(CLAIM)).toMatchObject({ status: 'cancelled', stale: true });
    expect(store.apply({ kind: 'undo' }).ok).toBe(true);
    for (const { job, cb } of host.requests) {
      cb.progress({ kind: 'progress', job: job.kind, phase: 'late', done: 1, total: 1 });
      cb.result({ kind: 'invalid', reason: 'late' });
      cb.error('late');
    }
    for (const stop of timers) stop();
    expect(host.stopped).toHaveLength(0);
    expect(errors).toEqual([]);
    expect(discovery.getSnapshot()).toBe(cancelled);
  });
});

describe('current requests and the live document', () => {
  it('keeps styles in a viewed and opened position, then clears the old figure’s searches', () => {
    const { store, discovery, hunt } = ready();
    viewPosition(hunt, POSITION);
    style(store);
    const view = discovery.getCanvas().view;
    expect(view?.doc.objects[0]?.style.color).toBe('red');
    expect(view?.doc.objects[0]?.def).toEqual(POSITION.doc.objects[0]?.def);
    expect(presentation(store, discovery)).not.toContain('stale-note');
    const old = store.getSnapshot().openCount;
    openPosition(hunt, POSITION);
    expect(store.getSnapshot().openCount).toBe(old + 1);
    expect(store.current().doc).toEqual(view?.doc);
    expect(discovery.getSnapshot()).toEqual({ fixes: new Map(), highlight: [], view: null });
  });

  it('adds a class or applies a fix in one edit, exactly once, retaining newer styles', () => {
    const { store, discovery, find, fix } = ready();
    style(store);
    const styled = store.current();
    addFact(find, FACT);
    addFact(find, FACT);
    expect(store.current().doc.claims.length).toBe(DOC.claims.length + 2);
    expect(store.current().history.past.length).toBe(styled.history.past.length + 1);
    expect(store.apply({ kind: 'undo' }).state.doc).toBe(styled.doc);
    previewFix(fix, FIX);
    expect(discovery.getCanvas().view?.doc.objects[0]?.style.color).toBe('red');
    applyFix(fix, FIX);
    applyFix(fix, FIX);
    expect(print(store.current().doc)).not.toContain('near(P)');
    expect(store.current().doc.objects[0]?.style.color).toBe('red');
    expect(store.current().history.past.length).toBe(styled.history.past.length + 1);
    expect(store.apply({ kind: 'undo' }).state.doc).toBe(styled.doc);
  });

  it('a global verdict supersedes a local fix, including its preview and pending callbacks', () => {
    const { store, discovery, tests, host, fix } = ready();
    previewFix(fix, FIX);
    expect(discovery.getCanvas().view).not.toBeNull();
    tests.start(DOC, CLAIM, 'global');
    host.tests[1]?.result({ kind: 'verdict', verdict: verdict('orientation-dependent', 'global') });
    expect(discovery.getCanvas().view).toBeNull();
    expect(presentation(store, discovery, 'global')).toContain('disabled="">Preview</button>');
    previewFix(fix, FIX);
    applyFix(fix, FIX);
    expect(store.current().doc).toBe(DOC);
    expect(discovery.getCanvas().view).toBeNull();
    discovery.branchFix(DOC, CLAIM, 'global');
    const last = host.requests.at(-1);
    tests.start(DOC, CLAIM, 'local');
    last?.cb.error('late');
    expect(discovery.getSnapshot().fixes.get(CLAIM)).toMatchObject({
      status: 'cancelled',
      stale: true,
    });
  });

  it('a new search cancels its own draft or highlight and an old deferred Open', () => {
    const { store, discovery, find, hunt } = ready();
    const deferred: (() => void)[] = [];
    vi.spyOn(store, 'beforeBrowse').mockImplementation((f) => {
      deferred.push(f);
    });
    discovery.highlight(FACT.objects, find.run.request);
    viewPosition(hunt, POSITION);
    openPosition(hunt, POSITION);
    expect(deferred).toHaveLength(1);
    discovery.find(DOC);
    expect(discovery.getCanvas().view).not.toBeNull();
    expect(discovery.getCanvas().highlight).toEqual([]);
    discovery.hunt(DOC);
    expect(discovery.getCanvas().view).toBeNull();
    deferred[0]?.();
    viewPosition(hunt, POSITION);
    addFact(find, FACT);
    expect(discovery.getCanvas().view).toBeNull();
    expect(store.current().doc).toBe(DOC);
  });

  it('does not reopen stale results after replacing a figure with identical input', () => {
    const { store, discovery, hunt, find } = ready();
    store.open(DOC, 'new');
    viewPosition(hunt, POSITION);
    addFact(find, FACT);
    expect(store.current().doc).toBe(DOC);
    expect(discovery.getCanvas().view).toBeNull();
    expect(discovery.getSnapshot().find).toBeUndefined();
  });

  it('keeps the names of an earlier figure when object ids are renamed', () => {
    const { store, discovery } = ready();
    expect(store.apply({ kind: 'rename', id: id('A'), name: 'D' }).ok).toBe(true);
    const html = presentation(store, discovery);
    expect(html).toContain('collinear(A, B, S)');
    expect(html).not.toContain('collinear(D, B, S)');
  });
});
