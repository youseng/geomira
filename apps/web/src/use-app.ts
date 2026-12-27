import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { Undrawable } from '@geomira/scene/types';
import type { Size } from '@geomira/scene/viewport';
import { DEFAULT_PEN } from './DrawTool';
import { useDiscover } from './discovery-commands';
import { useDiscoveryCanvas } from './discovery-view';
import type { HeaderProps } from './Header';
import { useClaimStandings } from './claim-standings';
import { FittedViews, useFitNew } from './fit-new';
import { fitMargin, useAutosave, useFitOnOpen, useInternalErrors, useStartup } from './hooks';
import { useFit, useHeader, usePageShortcuts, usePage, type Dialog } from './page';
import { useSettled } from './settled';
import { usePreviewScene, useStyleCard } from './StyleCard';
import { useOwnTools } from './use-own-tools';
import { useToolUi } from './use-tool-ui';
import { PHONE_MAX, usePanels, useWorkspace } from './workspace';

/** A callback with a stable identity that always calls the latest `f` (memoised panels keep). */
function useStable<A extends unknown[], R>(f: (...a: A) => R): (...a: A) => R {
  const ref = useRef(f);
  ref.current = f;
  return useCallback((...a: A) => ref.current(...a), []);
}

/**
 * The ids of the curves the board cannot place at its zoom (ADR-0023), kept as the same array
 * while they do not change, so the memoised panels are not redrawn on every frame.
 */
function useUndrawable() {
  const [ids, setIds] = useState<readonly number[]>([]);
  const onUndrawable = useCallback((u: readonly Undrawable[]) => {
    setIds((prev) =>
      prev.length === u.length && u.every((x, i) => x.id === prev[i]) ? prev : u.map((x) => x.id),
    );
  }, []);
  return { undrawable: ids, onUndrawable };
}

function useClaimBox(props: HeaderProps['claimBox']) {
  const test = useStable(props.test);
  const complete = useStable(props.complete);
  return useMemo(() => ({ test, complete }), [test, complete]);
}

/** Every automatic fit (opening, a new point off screen) and the Fit command. */
function useFits(
  { store, snap, sceneOf }: ReturnType<typeof usePage>,
  size: Size | null,
  draft: ReturnType<typeof useDiscoveryCanvas>['draft'],
) {
  const fitted = useRef(new FittedViews());
  useFitOnOpen(store, snap.fits, size, sceneOf, fitted);
  const fit = useFit(store, size, sceneOf, fitted, draft?.scene);
  useFitNew({
    ...{ store, size, fitted, sceneOf },
    ...{ openCount: snap.openCount, state: snap.state, margin: fitMargin },
  });
  return fit;
}

/** The scene as the canvas draws it: with a style draft, a viewed position and the verdicts. */
function useCanvasScene(page: ReturnType<typeof usePage>, style: ReturnType<typeof useStyleCard>) {
  const { store, snap, scene, discovery } = page;
  const { doc, values } = snap.state;
  // The canvas previews the style card's draft (ADR-0029): a render override, not an edit.
  const styled = usePreviewScene(scene, doc, values.values, style.card, store.env.registry);
  // A viewed special position or branch fix replaces it, a draft too (ADR-0035, ADR-0036).
  const found = useDiscoveryCanvas(discovery, store, styled, doc);
  const draft = found.draft;
  const claims = useClaimStandings(found.scene, draft?.doc ?? doc, snap.openCount, draft?.doc);
  return { claims, highlight: found.highlight, draft };
}

/** The page's state, effects and actions. */
export function useApp() {
  const page = usePage();
  const { store, snap, onInternal } = page;
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const commandRef = useRef<HTMLInputElement>(null);
  const [size, setSize] = useState<Size | null>(null);
  const [ready, setReady] = useState(false);
  const workspace = useWorkspace();
  const [related, setRelated] = useState<readonly number[]>([]);
  const [pen, setPen] = useState(DEFAULT_PEN);
  const panels = usePanels(workspace);
  // The rows are only hidden with the panel, and WebKit sends no pointerleave then.
  useEffect(() => {
    if (!panels.expanded) setRelated([]);
  }, [panels.expanded]);
  const discover = useDiscover(
    store,
    page.discovery,
    panels.showTab,
    workspace.dismissGuide,
    workspace.prefs.discoveryBeta,
  );
  const searchRef = useRef<HTMLInputElement>(null);
  const settled = useSettled(snap.state);
  const tools = useToolUi(store, workspace, settled);
  useEffect(() => {
    workspace.setPan(false);
  }, [workspace.setPan, snap.state.toolState]);
  const [dialog, setDialog] = useState<Dialog>(null);
  const own = useOwnTools({ ...{ store, shelf: page.shelf, workspace, settled }, setDialog });
  const onReady = useCallback(() => {
    setReady(true);
  }, []);
  useStartup(store, page.runs, onReady);
  useAutosave(store, snap, ready, commandRef);
  const style = useStyleCard(store);
  const { claims, highlight, draft } = useCanvasScene(page, style);
  const fit = useFits(page, size, draft);
  useInternalErrors(onInternal);
  usePageShortcuts(store, fit, commandRef, panels.toggleHelp, tools.choose);
  const canvas = useCallback(() => canvasRef.current, []);
  const header = useHeader({
    ...{ store, runs: page.runs, snap, size, ready, fit, canvas, setDialog },
    showTab: panels.showTab,
    showProblem: panels.showProblem,
  });
  const claimBox = useClaimBox(header.props.claimBox);
  return {
    ...{ ready, page, canvasRef, commandRef, setSize, panels, dialog, setDialog, header, size },
    phone: workspace.view.width <= PHONE_MAX,
    ...{ workspace, searchRef, choose: tools.choose, discover, tools, own, pen, setPen },
    ...useUndrawable(),
    ...{ claimBox, style, draft, ...claims, setRelated },
    // A discovery result under the pointer goes before the row the pointer was on.
    highlight: highlight.length > 0 ? highlight : related,
  };
}

export type AppState = ReturnType<typeof useApp>;
