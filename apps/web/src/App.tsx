import {
  Component,
  memo,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type { Undrawable } from '@geomira/scene/types';
import type { Size } from '@geomira/scene/viewport';
import { AboutContext } from './about';
import { DEFAULT_PEN, PenControls } from './DrawTool';
import { Board } from './Board';
import { useDiscover } from './discovery-commands';
import { useDiscoveryCanvas } from './discovery-view';
import { CommandBar } from './CommandBar';
import { PointDialog } from './ConditionDialog';
import { MoveSuchThat } from './MoveSuchThat';
import { TraceTool } from './TraceTool';
import { ConditionStatus } from './ConditionStatus';
import { ClaimFeedback } from './claim-results';
import { DialogView } from './DialogView';
import { Header, type HeaderProps } from './Header';
import { DocumentFiles } from './DocumentFiles';
import { PersistencePanel } from './PersistencePanel';
import { useAutosave, useFitOnOpen, useInternalErrors, useStartup } from './hooks';
import { useFit, useHeader, usePageShortcuts, usePage, type Dialog } from './page';
import { SidePanel } from './SidePanel';
import { useSettled } from './settled';
import { SelectionBar } from './SelectionBar';
import { DevBox, Stage } from './Stage';
import { StyleCard, usePreviewScene, useStyleCard } from './StyleCard';
import { StatusLine, ToolHint } from './ToolBar';
import { ToolCardView, ToolsView } from './ToolsView';
import { FloatingNotice } from './FloatingNotice';
import { useToolUi } from './use-tool-ui';
import { usePanels, useWorkspace } from './workspace';
import { ToolSearch } from './ToolSearch';
import { WorkspaceActions } from './WorkspaceActions';
import { GettingStarted } from './GettingStarted';
import { WorkspaceNotices } from './WorkspaceNotices';

/** Catches render errors: the page shows them as internal errors with the debug report. */
class Boundary extends Component<
  { readonly children: ReactNode; readonly onError: (m: string) => void },
  { failed: boolean }
> {
  override state = { failed: false };
  static getDerivedStateFromError(): { failed: boolean } {
    return { failed: true };
  }
  override componentDidCatch(error: Error): void {
    this.props.onError(error.message);
  }
  override render(): ReactNode {
    return this.state.failed ? (
      <p className="muted">This panel failed to draw (see the error above).</p>
    ) : (
      this.props.children
    );
  }
}

/** The bars do not change during a drag: they render the settled state (note F of Run 9a). */
const Hint = memo(ToolHint);
const Status = memo(StatusLine);
const Commands = memo(CommandBar);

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

/** The page's state, effects and actions. */
function useApp() {
  const page = usePage();
  const { store, snap, sceneOf, onInternal } = page;
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const commandRef = useRef<HTMLInputElement>(null);
  const [size, setSize] = useState<Size | null>(null);
  const [ready, setReady] = useState(false);
  const workspace = useWorkspace();
  const [pen, setPen] = useState(DEFAULT_PEN);
  const panels = usePanels(workspace);
  const discover = useDiscover(
    store,
    page.discovery,
    panels.showTab,
    workspace.dismissGuide,
    workspace.prefs.discoveryBeta,
  );
  const searchRef = useRef<HTMLInputElement>(null);
  const tools = useToolUi(store, workspace, useSettled(snap.state));
  const { choose } = tools;
  useEffect(() => {
    workspace.setPan(false);
  }, [workspace.setPan, snap.state.toolState]);
  const [dialog, setDialog] = useState<Dialog>(null);
  const onReady = useCallback(() => {
    setReady(true);
  }, []);
  useStartup(store, page.runs, onReady);
  useAutosave(store, snap, ready, commandRef);
  useFitOnOpen(store, snap.fits, size, sceneOf);
  useInternalErrors(onInternal);
  const fit = useFit(store, size, sceneOf);
  usePageShortcuts(store, fit, commandRef, panels.toggleHelp, choose);
  const canvas = useCallback(() => canvasRef.current, []);
  const header = useHeader({
    ...{ store, runs: page.runs, snap, size, ready, fit, canvas, setDialog },
    showTab: panels.showTab,
    showProblem: panels.showProblem,
  });
  const claimBox = useClaimBox(header.props.claimBox);
  const style = useStyleCard(store);
  const { state } = snap;
  // The canvas previews the style card's draft (ADR-0029): a render override, not an edit.
  const styled = usePreviewScene(
    page.scene,
    state.doc,
    state.values.values,
    style.card,
    store.env.registry,
  );
  // A viewed special position or branch fix replaces it, a draft too (ADR-0035, ADR-0036).
  const found = useDiscoveryCanvas(page.discovery, store, styled, state.doc);
  return {
    ...{ page, canvasRef, commandRef, setSize, panels, dialog, setDialog, header, size },
    ...{ workspace, searchRef, choose, discover, tools, pen, setPen },
    ...useUndrawable(),
    ...{ claimBox, style, shown: found.scene, highlight: found.highlight },
  };
}

/** First-use guide anchored inside the drawing area. */
function CanvasGuide({ app }: { app: ReturnType<typeof useApp> }) {
  return (
    <GettingStarted
      workspace={app.workspace}
      canvasHeight={app.size?.height ?? 200}
      fit={app.header.props.onFit}
      store={app.page.store}
      choose={app.choose}
      search={app.searchRef}
      text={() => {
        app.panels.showTab('Text');
      }}
      exportFigure={() => {
        app.setDialog({ kind: 'export', format: 'svg' });
      }}
    />
  );
}

/** The canvas: the figure, with the style card's draft previewed over it (ADR-0029). */
function Canvas({ app }: { app: ReturnType<typeof useApp> }) {
  const { state } = app.page.snap;
  return (
    <Board
      canvasRef={app.canvasRef}
      pan={app.workspace.pan}
      pen={app.pen}
      store={app.page.store}
      scene={app.shown}
      viewport={state.viewport}
      hover={state.hover}
      selection={state.selection}
      highlight={app.highlight}
      targets={app.tools.targets}
      ghost={app.tools.ghost}
      toolState={state.toolState}
      onSize={app.setSize}
      onUndrawable={app.onUndrawable}
      onStyle={app.style.open}
    />
  );
}

/** The style card of the object it was opened on, if any (ADR-0029). */
function StyleCardView({ app }: { app: ReturnType<typeof useApp> }) {
  const { style, page } = app;
  if (style.card === null) return null;
  return (
    <StyleCard
      key={style.card.id}
      store={page.store}
      state={page.snap.state}
      card={style.card}
      onDraft={style.setDraft}
      onName={style.setName}
      onClose={style.close}
    />
  );
}

function PageHeader({
  app,
  recoveryHost,
}: {
  app: ReturnType<typeof useApp>;
  recoveryHost: HTMLElement | null;
}) {
  return (
    <Header
      {...app.header.props}
      panels={{
        expanded: app.panels.expanded,
        toggle: () => {
          if (app.panels.expanded) app.panels.close();
          else app.panels.showTab(app.panels.tab);
        },
      }}
      search={
        <ToolSearch
          inputRef={app.searchRef}
          onChoose={app.choose}
          onRecipe={app.tools.chooseRecipe}
          onDiscover={app.discover}
          recent={app.workspace.prefs.recent}
        />
      }
      workspaceActions={(close) => (
        <WorkspaceActions
          workspace={app.workspace}
          close={close}
          hidePanels={app.panels.close}
          showPanels={() => {
            app.panels.showTab(app.panels.tab);
          }}
        />
      )}
      documents={<DocumentFiles store={app.page.store} />}
      persistence={
        <PersistencePanel
          outlet={recoveryHost}
          store={app.page.store}
          onRestore={() => {
            app.page.runs.clear();
          }}
        />
      }
    />
  );
}

function PanelView({ app }: { app: ReturnType<typeof useApp> }) {
  const { store, snap } = app.page;
  return (
    <ClaimFeedback openCount={snap.openCount} doc={snap.state.doc} registry={store.env.registry}>
      <Commands
        store={store}
        size={app.size}
        inputRef={app.commandRef}
        onApplied={app.workspace.dismissGuide}
        onDiscover={app.discover}
      />
      <Boundary onError={app.page.onInternal}>
        <SidePanel
          store={store}
          workspace={app.workspace}
          state={snap.state}
          scene={app.page.scene}
          undrawable={app.undrawable}
          runs={app.page.runs}
          discovery={app.page.discovery}
          tab={app.panels.tab}
          onTab={app.panels.showTab}
          open={app.panels.open}
          onClose={app.panels.close}
          claimBox={app.claimBox}
          onStyle={app.style.open}
        />
      </Boundary>
    </ClaimFeedback>
  );
}

function StageFooter({ app }: { app: ReturnType<typeof useApp> }) {
  const { page, header, size } = app;
  const { snap, store } = page;
  const settled = useSettled(snap.state);
  return (
    <div className="stage-footer">
      {settled.tool === 'draw' && !app.workspace.pan && (
        <PenControls pen={app.pen} change={app.setPen} />
      )}
      <Hint store={store} state={header.settled} />
      <ConditionStatus
        state={snap.state}
        store={store}
        canvas={app.canvasRef.current}
        size={size}
      />
      <SelectionBar
        store={store}
        state={header.settled}
        onProperties={app.style.open}
        build={{
          ...{ suggestions: app.tools.suggestions, onBuild: app.tools.build },
          onPreview: app.tools.preview,
        }}
      />
      <Status state={settled} />
    </div>
  );
}
/**
 * Geomira (SPEC §15) in Geomdraw's layout (Run 9b): the top bar, the tool palette, the canvas
 * with its tool controls, status line and brief claim feedback, the command line, the panels
 * and an object's style card (ADR-0029); over packages/editor (every change is an edit),
 * packages/scene (drawing, hit-testing) and packages/claims (badges here, tests in a Web
 * Worker).
 */
export function App() {
  const app = useApp();
  const { page, commandRef, dialog, setDialog, header, size, tools, workspace } = app;
  const { store, snap, scene } = page;
  const settled = useSettled(snap.state);
  const [recoveryHost, setRecoveryHost] = useState<HTMLDivElement | null>(null);
  return (
    <AboutContext.Provider value={page.about}>
      <div
        className={`app${app.workspace.prefs.collapsed ? ' panel-collapsed' : ''}${app.workspace.view.height < 450 ? ` short-workspace${app.workspace.toolsExpanded ? ' show-palette' : ''}` : ''}`}
        style={app.workspace.style}
      >
        <PageHeader app={app} recoveryHost={recoveryHost} />
        <WorkspaceNotices
          page={page}
          command={commandRef}
          onRecoveryHost={setRecoveryHost}
          showTab={app.panels.showTab}
        />
        <ToolsView {...{ store, tools, workspace }} state={settled} onDiscover={app.discover} />
        <Stage>
          <Canvas app={app} />
          <FloatingNotice
            notice={snap.notice}
            onClose={() => {
              store.setNotice(null);
            }}
          />
          <MoveSuchThat state={snap.state} store={store} size={size} />
          {snap.state.tool === 'trace' && <TraceTool state={snap.state} store={store} />}
          <CanvasGuide app={app} />
          <DevBox
            scene={scene}
            undrawable={app.undrawable.length}
            stats={header.stats}
            times={header.times}
          />
          <StageFooter app={app} />
        </Stage>
        <PanelView app={app} />
        <StyleCardView app={app} />
        <ToolCardView tools={app.tools} workspace={app.workspace} />
        <PointDialog store={store} active={snap.state.tool === 'condition_point'} />
        <DialogView
          dialog={dialog}
          store={store}
          size={size}
          onError={page.onInternal}
          onClose={() => {
            setDialog(null);
          }}
        />
      </div>
    </AboutContext.Provider>
  );
}
