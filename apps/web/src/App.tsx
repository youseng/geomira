import { memo, useMemo, useState } from 'react';
import { AboutContext } from './about';
import { Board } from './Board';
import { Boundary } from './Boundary';
import { CommandBar } from './CommandBar';
import { PointDialog } from './ConditionDialog';
import { MoveSuchThat } from './MoveSuchThat';
import { TraceTool } from './TraceTool';
import { ClaimFeedback } from './claim-results';
import { DraftReadout } from './discovery-readout';
import { placementIssue } from './contest-placement';
import { PlacementWarning } from './PlacementWarning';
import { DialogView } from './DialogView';
import { PageHeader, ToolFinder } from './PageHeader';
import { StageFooter } from './StageFooter';
import { SchemeContext, useSchemeState } from './scheme';
import { SidePanel } from './SidePanel';
import { useSettled } from './settled';
import { DevBox, Stage } from './Stage';
import { ToolCardView, ToolsView } from './ToolsView';
import { FloatingNotice } from './FloatingNotice';
import { GettingStarted } from './GettingStarted';
import { StyleCard } from './StyleCard';
import { useApp, type AppState } from './use-app';
import { PresentationHost } from './present/Host';
import { WorkspaceNotices } from './WorkspaceNotices';

/** The bars do not change during a drag: they render the settled state (note F of Run 9a). */
const Commands = memo(CommandBar);

/** First-use guide anchored inside the drawing area. */
function CanvasGuide({ app }: { app: AppState }) {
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
function Canvas({ app }: { app: AppState }) {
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
function StyleCardView({ app }: { app: AppState }) {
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

function PanelView({ app }: { app: AppState }) {
  const { store, snap } = app.page;
  const { doc, values } = app.draft ?? snap.state;
  const { drag } = snap.state;
  const { registry } = store.env;
  const issue = useMemo(() => placementIssue(doc, registry, values), [doc, registry, values]);
  const warning = issue && <PlacementWarning issue={issue} store={store} dragging={!!drag} />;
  const dock = app.phone && app.panels.open;
  return (
    <ClaimFeedback
      openCount={snap.openCount}
      doc={doc}
      registry={registry}
      issue={issue}
      onJudged={app.onJudged}
    >
      {!dock && warning}
      <Commands
        store={store}
        size={app.size}
        inputRef={app.commandRef}
        onApplied={app.workspace.dismissGuide}
        onDiscover={app.discover}
      />
      <Boundary part="panel" onError={app.page.onInternal}>
        <SidePanel
          placement={dock && warning}
          store={store}
          size={app.size}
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
          onRelated={app.setRelated}
        />
      </Boundary>
    </ClaimFeedback>
  );
}

/** The dialog that is open, over the page. */
function AppDialog({ app }: { app: AppState }) {
  const { page, setDialog } = app;
  return (
    <DialogView
      dialog={app.dialog}
      store={page.store}
      shelf={page.shelf}
      onUseTool={app.own.use}
      size={app.size}
      onError={page.onInternal}
      onClose={() => {
        setDialog(null);
      }}
    />
  );
}

/**
 * Geomira (SPEC §15) in Geomdraw's layout (Run 9b): the top bar, the tool palette, the canvas
 * with its tool controls, status line and brief claim feedback, the command line, the panels
 * and an object's style card (ADR-0029); over packages/editor (every change is an edit),
 * packages/scene (drawing, hit-testing) and packages/claims (badges here, tests in a Web
 * Worker).
 */
function Workspace() {
  const app = useApp();
  return (
    <PresentationHost store={app.page.store} ready={app.ready} phone={app.phone}>
      <Editor app={app} />
    </PresentationHost>
  );
}

function Editor({ app }: { app: AppState }) {
  const { page, commandRef, header, size, tools, workspace } = app;
  const { store, snap, scene } = page;
  const settled = useSettled(snap.state);
  const [recoveryHost, setRecoveryHost] = useState<HTMLDivElement | null>(null);
  return (
    <AboutContext.Provider value={page.about}>
      <div
        className={`app${app.panels.expanded ? '' : ' panel-collapsed'}${app.workspace.view.height < 450 ? ` short-workspace${app.workspace.toolsExpanded ? ' show-palette' : ''}` : ''}`}
        style={app.workspace.style}
      >
        <PageHeader app={app} recoveryHost={recoveryHost} />
        <WorkspaceNotices
          page={page}
          command={commandRef}
          onRecoveryHost={setRecoveryHost}
          showTab={app.panels.showTab}
        />
        <ToolsView
          {...{ store, tools, workspace }}
          own={app.own}
          state={settled}
          onDiscover={app.discover}
        />
        <Stage>
          <Boundary part="canvas" onError={page.onInternal} retry={snap.state.doc}>
            <Canvas app={app} />
          </Boundary>
          <FloatingNotice
            choose={tools.choose}
            tool={snap.state.tool}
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
        <DraftReadout.Provider value={app.draft}>
          <PanelView app={app} />
        </DraftReadout.Provider>
        {app.phone && <ToolFinder app={app} />}
        <StyleCardView app={app} />
        <ToolCardView tools={app.tools} workspace={app.workspace} />
        <PointDialog store={store} active={snap.state.tool === 'condition_point'} />
        <AppDialog app={app} />
      </div>
    </AboutContext.Provider>
  );
}

/** The page under the reader's choice of light or dark (ADR-0277). */
export function App() {
  return (
    <SchemeContext.Provider value={useSchemeState()}>
      <Workspace />
    </SchemeContext.Provider>
  );
}
