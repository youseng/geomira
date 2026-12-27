import { portable } from './session-document';
import { applyValidDraft } from './file-actions';
import { CLAIM_TESTING, CLAIMS_UNAVAILABLE, DISCOVERY } from './features';
/**
 * The page's state and actions (host code over packages/editor): the long-lived objects
 * (editor store, test worker host and runs), the scene of the current figure, and what the
 * header's buttons and the keyboard shortcuts do. Every change is an edit of the store.
 */
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type RefObject,
} from 'react';
import { selectableIds, selectionEdit } from '@geomira/editor/selection-actions';
import type { ToolId } from '@geomira/editor/tool-state';
import { claimCompletions } from '@geomira/editor/claim-bar';
import type { ClaimFeedback } from './ClaimBox';
import { cycleView } from '@geomira/editor/views';
import type { ExportFormat } from '@geomira/export/formats';
import type { KeyAction } from '@geomira/editor/keymap';
import { debugReport } from '@geomira/editor/report';
import { VERSION } from '@geomira/kernel';
import { createRegistry } from '@geomira/kernel/registry';
import { printPortable } from '@geomira/lang/portable';
import { buildScene } from '@geomira/scene/build';
import type { Scene } from '@geomira/scene/types';
import { fitViewport, zoomViewport, type Size } from '@geomira/scene/viewport';
import { sceneBounds } from '@geomira/scene/bounds';
import { measureFrames, type FrameTimes } from './bench';
import { BUILD } from './build-info';
import { browserPwa, startPwa } from './pwa-browser';
import { CONSTRUCTIONS } from './construction-variants';
import { EXAMPLES, CONTEST_EXAMPLES, LESSONS, WALKTHROUGHS } from './examples';
import type { FittedViews } from './fit-new';
import { figureOf, viewportFor } from './figure';
import { fitMargin, useShortcuts } from './hooks';
import type { HeaderProps } from './Header';
import type { RestorePrevious } from './FileMenu';
import { LIGHT_THEME } from './render';
import { useSettled } from './settled';
import { EditorStore, useSnapshot, type Snapshot } from './store';
import { TestRuns } from './test-runs';
import { ToolShelf, withShelf } from './my-tools';
import type { ToolsStart } from './ToolsDialog';
import { DiscoveryRuns } from './discovery-runs';
import { TestHost } from './worker/host';

const BENCH_FRAMES = 120;

/** The test worker starts this long after the page (ms). */
const WARM_MS = 300;

export type Dialog =
  | { readonly kind: 'handout'; readonly problem?: string }
  | { readonly kind: 'share'; readonly problem?: string }
  | { readonly kind: 'report'; readonly text: string }
  | { readonly kind: 'export'; readonly format: ExportFormat }
  | { readonly kind: 'tools'; readonly start: ToolsStart }
  | null;

/** Developer readouts are on from the start with `?dev=1` in the address (Run 9b). */
export function devFlag(): boolean {
  return typeof location !== 'undefined' && new URLSearchParams(location.search).get('dev') === '1';
}

export function reportOf(store: EditorStore): string {
  const agent = typeof navigator === 'undefined' ? 'unknown' : navigator.userAgent;
  // The build id tells which copy a report comes from (an offline copy may be old; Run 12).
  return debugReport(store.current(), {
    appVersion: `${VERSION} (build ${BUILD})`,
    userAgent: agent,
  });
}

/** The page's long-lived objects and the current snapshot and scene. */
export function usePage() {
  const [internal, setInternal] = useState<string | null>(null);
  const onInternal = useCallback((m: string) => {
    setInternal(m);
  }, []);
  const shelf = useMemo(() => new ToolShelf(createRegistry()), []);
  const store = useMemo(() => new EditorStore(withShelf(shelf), onInternal), [shelf, onInternal]);
  const host = useMemo(() => new TestHost(), []);
  const runs = useMemo(() => new TestRuns(host, onInternal), [host, onInternal]);
  const discovery = useMemo(
    () => new DiscoveryRuns(host, browserTimer, onInternal),
    [host, onInternal],
  );
  useEffect(
    () => (DISCOVERY ? discovery.follow(store, runs) : undefined),
    [runs, discovery, store],
  );
  const pwa = useMemo(browserPwa, []);
  useEffect(() => startPwa(pwa, window, document), [pwa]);
  useEffect(() => {
    if (!CLAIM_TESTING) return;
    // Off the critical path: the worker is ready before the first Test click.
    const id = setTimeout(() => {
      runs.warm();
    }, WARM_MS);
    return () => {
      clearTimeout(id);
    };
  }, [runs]);
  const snap = useSnapshot(store);
  const scene = useMemo(
    () => buildScene(snap.state.doc, snap.state.values.values, snap.state.values.registry),
    [snap.state.doc, snap.state.values],
  );
  const sceneRef = useRef<Scene>(scene);
  sceneRef.current = scene;
  const sceneOf = useCallback(() => sceneRef.current, []);
  const about = useMemo(() => ({ pwa, host }), [pwa, host]);
  return {
    ...{ internal, setInternal, onInternal, store, shelf, runs, discovery },
    ...{ snap, scene, sceneOf, about },
  };
}

/** The browser's timer for the discovery jobs' time budgets. */
function browserTimer(f: () => void, ms: number): () => void {
  const id = setTimeout(f, ms);
  return () => {
    clearTimeout(id);
  };
}

/** Fits the current figure into the canvas. */
export function useFit(
  store: EditorStore,
  size: Size | null,
  sceneOf: () => Scene,
  views: RefObject<FittedViews>,
  draftScene?: Scene,
) {
  return useCallback(() => {
    if (size === null) return;
    const viewport = draftScene
      ? fitViewport(sceneBounds(draftScene), size, fitMargin())
      : viewportFor({ doc: store.current().doc, scene: sceneOf() }, size, fitMargin());
    store.apply({ kind: 'viewport', viewport: views.current.add(viewport, size) });
  }, [size, store, sceneOf, views, draftScene]);
}

/** What a keyboard shortcut does (the keymap is packages/editor's data). */
export function useKeyActions(
  store: EditorStore,
  fit: () => void,
  command: () => void,
  help: () => void,
  choose: (id: ToolId) => void,
) {
  return useCallback(
    (a: KeyAction) => {
      const s = store.current();
      switch (a.kind) {
        case 'tool':
          // The selection becomes the tool's picks (ADR-0064).
          choose(a.tool);
          return;
        case 'undo':
        case 'redo':
          store.apply({ kind: a.kind });
          return;
        case 'cancel':
          if (s.drag !== null) store.apply({ kind: 'dragCancel' });
          else store.input({ kind: 'cancel' });
          return;
        case 'finish':
          store.input({ kind: 'finish' });
          return;
        case 'delete': {
          // One batch; an object a selected source's removal takes with it is not named twice.
          const r = selectionEdit(s, { kind: 'remove' });
          if (r.ok) store.apply(r.edit);
          return;
        }
        case 'selectAll':
          store.apply({ kind: 'select', ids: selectableIds(s), mode: 'replace' });
          return;
        case 'command':
          command();
          return;
        case 'help':
          help();
          return;
        case 'fit':
          fit();
          return;
        case 'view':
          store.run((st, env) => cycleView(st, a.step, env));
          return;
      }
    },
    [store, fit, command, help, choose],
  );
}

/** Keyboard tool choices use the same workspace path as search and the palette. */
export function usePageShortcuts(
  store: EditorStore,
  fit: () => void,
  commandRef: RefObject<HTMLInputElement | null>,
  help: () => void,
  choose: (id: ToolId) => void,
) {
  const focusCommand = useCallback(() => commandRef.current?.focus(), [commandRef]);
  useShortcuts(useKeyActions(store, fit, focusCommand, help, choose));
}

export interface HeaderEnv {
  readonly store: EditorStore;
  readonly runs: TestRuns;
  readonly snap: Snapshot;
  readonly size: Size | null;
  readonly ready: boolean;
  readonly fit: () => void;
  readonly canvas: () => HTMLCanvasElement | null;
  readonly setDialog: (d: Dialog) => void;
  readonly showTab: (tab: 'Claims' | 'Help') => void;
  readonly showProblem: () => void;
}

/**
 * The claim box: adds `claim …` as one edit and starts its local test (SPEC §10.5); null when
 * added, else what it could not read (shown in the box, and as the notice).
 */
function testClaim(env: HeaderEnv, text: string): ClaimFeedback | null {
  if (!CLAIM_TESTING) return { reason: CLAIMS_UNAVAILABLE, diagnostics: [] };
  if (text.trim() === '') return { reason: 'type a claim', diagnostics: [] };
  const r = env.store.claim(text);
  if (r === undefined) return { reason: 'internal error', diagnostics: [] };
  if (r.kind === 'error') {
    env.store.setNotice({ tone: 'refusal', text: r.reason, diagnostics: r.diagnostics });
    return { reason: r.reason, diagnostics: r.diagnostics };
  }
  const doc = r.result.state.doc;
  const claim = doc.claims[doc.claims.length - 1];
  if (claim !== undefined) env.runs.start(doc, claim.id, 'local');
  env.showTab('Claims');
  return null;
}

/** Zooms about the canvas's centre. */
function zoomBy(env: HeaderEnv, factor: number): void {
  const { store, size } = env;
  if (size === null) return;
  const centre = { x: size.width / 2, y: size.height / 2 };
  const viewport = zoomViewport({ viewport: store.current().viewport, size }, centre, factor);
  store.apply({ kind: 'viewport', viewport });
}

/** Times drag and pan frames of the current figure on the canvas (Settings, ?dev=1). */
function measure(env: HeaderEnv): FrameTimes | null {
  const { store, size } = env;
  const state = store.current();
  const ctx = env.canvas()?.getContext('2d');
  if (ctx === null || ctx === undefined || size === null) return null;
  const registry = store.env.registry;
  const bench = { ctx, registry, size, viewport: state.viewport, dpr: devicePixelRatio };
  const times = measureFrames(
    figureOf(state.doc, registry),
    { ...bench, theme: LIGHT_THEME },
    BENCH_FRAMES,
  );
  // Redraw the figure the measurement drew over.
  store.apply({ kind: 'viewport', viewport: { ...state.viewport } });
  return times;
}

/** The header's actions that keep no state of their own. */
function actions(env: HeaderEnv) {
  const { store } = env;
  return {
    claimBox: {
      test: (text: string) => testClaim(env, text),
      complete: (text: string, cursor: number) =>
        claimCompletions(env.store.current(), text, cursor),
    },
    onHelp: () => {
      env.showTab('Help');
    },
    onFit: env.fit,
    onUndo: () => store.apply({ kind: 'undo' }),
    onRedo: () => store.apply({ kind: 'redo' }),
    onShare: () => {
      try {
        applyValidDraft(store);
        env.setDialog({ kind: 'share' });
      } catch (e) {
        env.setDialog({ kind: 'share', problem: e instanceof Error ? e.message : String(e) });
      }
    },
    onTools: () => {
      env.setDialog({ kind: 'tools', start: {} });
    },
    onHandout: () => {
      try {
        applyValidDraft(store);
        env.setDialog({ kind: 'handout' });
      } catch (error) {
        env.setDialog({
          kind: 'handout',
          problem: error instanceof Error ? error.message : String(error),
        });
      }
    },
    onReport: () => {
      env.setDialog({ kind: 'report', text: reportOf(store) });
    },
    onExport: (format: ExportFormat) => {
      env.setDialog({ kind: 'export', format });
    },
  };
}

/**
 * Opens example `id`: its test runs start afresh, and it is not autosaved before its first
 * edit, so browsing examples never pushes the user's own figure out (ADR-0028). False when
 * there is no such example.
 */
export function openExample(
  store: EditorStore,
  runs: { clear(): void },
  id: string,
  showProblem?: () => void,
): boolean {
  const problem =
    CONTEST_EXAMPLES.find((x) => x.id === id) ?? CONSTRUCTIONS.find((x) => x.id === id);
  const e =
    problem ??
    EXAMPLES.find((x) => x.id === id) ??
    LESSONS.find((x) => x.id === id) ??
    WALKTHROUGHS.find((x) => x.id === id);
  if (e === undefined) return false;
  // The lesson chooser holds the blur apply until Open (not Present) is chosen.
  if (store.textDraft.pending()) store.textDraft.leave();
  store.beforeBrowse(() => {
    runs.clear();
    store.openText(e.text, 'example');
    if (problem) showProblem?.();
  });
  return true;
}

/** The header's state and actions. */
export function useHeader(env: HeaderEnv) {
  const { store, runs, snap, ready } = env;
  const state = snap.state;
  const [times, setTimes] = useState<FrameTimes | null>(null);
  const [stats, setStats] = useState(devFlag);
  // The text of the settled state: a drag frame does not print the document (note F).
  const settled = useSettled(state);
  const printed = useMemo(
    () => printPortable(portable(settled.doc, { writeUp: snap.writeUp, handout: snap.handout })),
    [settled.doc, snap.writeUp, snap.handout],
  );
  // Re-render when the autosave writes the slots: "Restore previous figure" depends on them.
  const { subscribe, getVersion } = store.autosave;
  useSyncExternalStore(subscribe, getVersion, getVersion);
  const props: HeaderProps = {
    canUndo: state.history.past.length > 0,
    canRedo: state.history.future.length > 0,
    stats,
    onExample: (id) => {
      if (!openExample(store, runs, id, env.showProblem)) return;
      setTimes(null);
      // Resume canvas shortcuts after choosing a figure (ADR-0028, ADR-0104).
      env.canvas()?.focus({ preventScroll: true });
    },
    onStats: setStats,
    ...actions(env),
    onMeasure: () => {
      const t = measure(env);
      if (t !== null) setTimes(t);
    },
  };
  const zoom = (factor: number) => {
    zoomBy(env, factor);
  };
  const restore: RestorePrevious = {
    ready: ready && store.autosave.canRestore(printed),
    run: () => {
      void store.restoreRevision().then((restored) => {
        if (!restored) return;
        setTimes(null);
        runs.clear();
      });
    },
  };
  return { props, zoom, restore, times, stats, settled };
}
