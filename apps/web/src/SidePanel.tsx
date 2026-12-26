import { CloseButton } from './CloseButton';
import { PanelResize } from './PanelResize';
import type { Workspace } from './workspace';
import { CLAIM_TESTING } from './features';
import type { ClaimBoxHost } from './ClaimBox';
import { memo, type ReactNode } from 'react';
import { HeaderIcon } from './HeaderIcon';
import type { EditorState } from '@geomira/editor/state';
import { assertNever } from '@geomira/num/assert';
import type { Scene } from '@geomira/scene/types';
import type { Size } from '@geomira/scene/viewport';
import type { Box } from './card-place';
import { ClaimsPanel } from './panels/ClaimsPanel';
import { HelpPanel } from './panels/HelpPanel';
import { LayersPanel } from './panels/LayersPanel';
import { ObjectsPanel } from './panels/ObjectsPanel';
import { WriteUpPanel } from './panels/WriteUpPanel';
import { recordedPlacement } from './contest-placement';
import { TextPanel } from './panels/TextPanel';
import { useSettled } from './settled';
import type { EditorStore } from './store';
import type { TextApplier } from './text-apply';
import type { DiscoveryRuns } from './discovery-runs';
import type { TestRuns } from './test-runs';
import { keepPanelFocusVisible } from './panel-focus';

/** The tabs; styles are edited in the style card of each object (ADR-0029), not in a tab. */
import type { Tab } from './panel-types';
export type { Tab } from './panel-types';
export const TABS: readonly Tab[] = CLAIM_TESTING
  ? ['Text', 'Objects', 'Layers', 'Claims', 'Write-up', 'Help']
  : ['Text', 'Objects', 'Layers', 'Write-up', 'Help'];

function PanelCompact({ workspace }: { workspace: Workspace | undefined }) {
  if (workspace === undefined) return null;
  return (
    <button
      type="button"
      className="sheet-compact"
      title={workspace.prefs.compact ? 'Expand panel' : 'Compact panel'}
      aria-label={workspace.prefs.compact ? 'Expand panel' : 'Compact panel'}
      onClick={() => {
        workspace.update({ compact: !workspace.prefs.compact });
      }}
    >
      <HeaderIcon name={workspace.prefs.compact ? 'up' : 'down'} />
    </button>
  );
}

export interface SidePanelProps {
  readonly placement?: ReactNode;
  readonly workspace?: Workspace;
  readonly store: EditorStore;
  readonly state: EditorState;
  readonly scene: Scene;
  readonly size?: Size | null;
  /** Ids of the curves not drawable at the current zoom (ADR-0023). */
  readonly undrawable: readonly number[];
  readonly runs: TestRuns;
  /** The discovery jobs (ADR-0035, ADR-0036), shown in the Claims panel. */
  readonly discovery: DiscoveryRuns;
  readonly tab: Tab;
  /** Shows a tab (on a phone this also opens the drawer). */
  readonly onTab: (t: Tab) => void;
  /** On a phone: whether the drawer is open. */
  readonly open: boolean;
  readonly onClose: () => void;
  readonly claimBox: ClaimBoxHost;
  /** Opens an object's style card (a right-click on its row; ADR-0029). Stable. */
  readonly onStyle: (id: number, anchor: Box) => void;
  /** Rings objects on the canvas while an object's row is hovered (ADR-0275). Stable. */
  readonly onRelated?: (ids: readonly number[]) => void;
}

type BodyProps = Pick<
  SidePanelProps,
  | 'tab'
  | 'store'
  | 'state'
  | 'runs'
  | 'discovery'
  | 'claimBox'
  | 'undrawable'
  | 'onStyle'
  | 'onRelated'
> & {
  readonly coincident: number;
  readonly size: Size | null;
  readonly applier: TextApplier;
  readonly wrapScript: boolean;
  readonly showDiscovery: boolean;
};

function PanelWriteUp({ store, tab }: Pick<SidePanelProps, 'store' | 'tab'>) {
  const { openCount, writeUp, state } = store.getSnapshot();
  const placement = recordedPlacement(state.doc.meta, store.env.registry)?.example;
  return (
    <WriteUpPanel
      key={openCount}
      store={store}
      source={writeUp}
      placement={placement}
      active={tab === 'Write-up'}
    />
  );
}

/** The tab's panel; memoised, so a drag frame (with the settled state unchanged) skips it. */
const Body = memo(function Body({
  tab,
  store,
  state,
  runs,
  discovery,
  claimBox,
  coincident,
  size,
  applier,
  wrapScript,
  showDiscovery,
  undrawable,
  onStyle,
  onRelated,
}: BodyProps) {
  switch (tab) {
    case 'Write-up':
      return null;
    case 'Text':
      return <TextPanel state={state} applier={applier} wrapScript={wrapScript} />;
    case 'Objects':
      return (
        <ObjectsPanel
          store={store}
          state={state}
          {...(showDiscovery ? { discovery } : {})}
          undrawable={undrawable}
          onStyle={onStyle}
          {...(onRelated === undefined ? {} : { onRelated })}
        />
      );
    case 'Layers':
      return <LayersPanel store={store} state={state} coincident={coincident} size={size} />;
    case 'Claims':
      if (!CLAIM_TESTING)
        return <TextPanel state={state} applier={applier} wrapScript={wrapScript} />;
      return (
        <ClaimsPanel
          store={store}
          state={state}
          runs={runs}
          discovery={discovery}
          showDiscovery={showDiscovery}
          claimBox={claimBox}
        />
      );
    case 'Help':
      return <HelpPanel />;
    default:
      return assertNever(tab, 'tab');
  }
});

/**
 * The panels (SPEC §15; Geomdraw's right column): Text, Objects, Layers, Claims and Help as
 * tabs (styles: the style card, ADR-0029). On a phone the tab row sits above the tool strip
 * and a tab opens the panel as a drawer over the canvas. During a drag they show the state from before it and update at drag
 * end (settled.ts, note F of Run 9a). The text panel's draft is kept here while another tab is
 * shown (Run 10 audit, W4), with its pending apply (ADR-0047).
 */
export function SidePanel(props: SidePanelProps) {
  const { store, scene, runs, discovery, onTab, open } = props;
  const tab = !CLAIM_TESTING && props.tab === 'Claims' ? 'Text' : props.tab;
  const state = useSettled(props.state);
  return (
    <aside
      className={`side${open ? ' open' : ''}${props.workspace?.prefs.compact === true ? ' compact' : ''}`}
      aria-label="Figure"
      onFocusCapture={keepPanelFocusVisible}
    >
      {props.workspace !== undefined && <PanelResize workspace={props.workspace} />}
      {props.placement}
      <div className="panel-heading">
        <PanelTabs tab={tab} onTab={onTab} />
        <PanelCompact workspace={props.workspace} />
        <CloseButton
          className="drawer-close"
          label="Hide panels"
          title="Hide the panels"
          onClick={props.onClose}
        />
      </div>
      <p className="panel-scroll-hint">
        Scroll up for the figure; down for tools and the command bar.
      </p>
      <div id="figure-panel-body" className="tab-body" role="tabpanel" aria-label={`${tab} panel`}>
        <PanelWriteUp store={store} tab={tab} />
        <Body
          tab={tab}
          store={store}
          state={state}
          runs={runs}
          discovery={discovery}
          claimBox={props.claimBox}
          coincident={scene.coincident.length}
          size={props.size ?? null}
          applier={store.textDraft}
          wrapScript={props.workspace?.prefs.wrapScript ?? true}
          showDiscovery={props.workspace?.prefs.discoveryBeta ?? false}
          undrawable={props.undrawable}
          onStyle={props.onStyle}
          {...(props.onRelated === undefined ? {} : { onRelated: props.onRelated })}
        />
      </div>
    </aside>
  );
}

function PanelTabs({ tab, onTab }: Pick<SidePanelProps, 'tab' | 'onTab'>) {
  return (
    <div className="tabs" role="tablist" aria-label="Panels">
      {TABS.map((t) => (
        <button
          key={t}
          type="button"
          role="tab"
          aria-selected={tab === t}
          onClick={() => {
            onTab(t);
          }}
        >
          {t}
        </button>
      ))}
    </div>
  );
}
