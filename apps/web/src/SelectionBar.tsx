import type { ReactNode } from 'react';
import {
  selectionEdit,
  selectionSummary,
  type SelectionAction,
} from '@geomira/editor/selection-actions';
import { showFromView } from '@geomira/editor/views';
import { usesCommand } from '@geomira/kernel/command-expand';
import { refsOf } from '@geomira/kernel/expr';
import { useImageReview } from './ImageReview';
import { CloseButton } from './CloseButton';
import type { Box } from './card-place';
import type { EditorState } from '@geomira/editor/state';
import type { EditorStore } from './store';
import { traceSelection } from '@geomira/editor/trace';
import type { ToolId } from '@geomira/editor/tool-state';
import { SelectionStyle } from './SelectionStyle';
import { SelectionUse } from './SelectionUse';
import type { BarSpot } from './use-selbar';
import { SelectionBuild, type SelectionBuildProps } from './SelectionBuild';

/** An eye, open or struck through: shown or hidden. */
export function EyeIcon({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false">
      <path
        d="M1.5 8 C3.5 4.5 5.7 3.2 8 3.2 S12.5 4.5 14.5 8 C12.5 11.5 10.3 12.8 8 12.8 S3.5 11.5 1.5 8 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <circle cx="8" cy="8" r="2" fill="currentColor" />
      {!open && <path d="M2.5 13.5 L13.5 2.5" stroke="currentColor" strokeWidth="1.4" />}
    </svg>
  );
}

export interface SelectionBarProps {
  readonly store: EditorStore;
  readonly state: EditorState;
  readonly onProperties?: (id: number, anchor: Box) => void;
  /** The tools that build from the selection (ADR-0089), shown after its actions. */
  readonly build?: SelectionBuildProps;
  /** The tools that start with the selection, and choosing one (ADR-0275). */
  readonly use?: { readonly starts: readonly ToolId[]; readonly onUse: (id: ToolId) => void };
  /** Makes a tool that gives the selection (ADR-0280). */
  readonly onMakeTool?: () => void;
  /** Where the bar floats on the canvas; without it, it is in the strip under the drawing. */
  readonly spot?: BarSpot;
}

type Run = (action: SelectionAction) => void;

const ICONS = {
  Properties: 'M4 7h9m5 0h2 M4 17h2m5 0h9 M13 4.5v5 M11 14.5v5',
  Hide: 'M2.5 12C5.5 7 8.5 5 12 5s6.5 2 9.5 7c-3 5-6 7-9.5 7s-6.5-2-9.5-7Z M4 20 20 4',
  Show: 'M2.5 12C5.5 7 8.5 5 12 5s6.5 2 9.5 7c-3 5-6 7-9.5 7s-6.5-2-9.5-7Z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  'Label off': 'M7 19 12 5l5 14 M9 14h6 M4 20 20 4',
  'Label on': 'M7 19 12 5l5 14 M9 14h6',
  'Make a tool': 'M12 3l8 4.5v9L12 21l-8-4.5v-9Z M12 8.5v7 M8.5 12h7',
  Delete: 'M4 7h16 M9 7V4h6v3 M6.5 7l1 13h9l1-13 M10 11v5m4-5v5',
} as const;
type ActionLabel = keyof typeof ICONS;

/** The floating bar shows icons, the strip words; the words are the names in both. */
function BarLabel({ label }: { label: ActionLabel }) {
  return (
    <>
      <svg className="sel-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d={ICONS[label]} />
      </svg>
      <span className="sel-text">{label}</span>
    </>
  );
}

function ActionButton(p: { label: ActionLabel; title: string; action: SelectionAction; run: Run }) {
  return (
    <button
      type="button"
      className="tb small-tb"
      title={p.title}
      onClick={() => {
        p.run(p.action);
      }}
    >
      <BarLabel label={p.label} />
    </button>
  );
}

/** The plain layers the selection can move to (shown once there is more than one). */
function LayerSelect({ state, run }: { state: EditorState; run: Run }) {
  const layers = state.doc.layers.filter((l) => l.rule === undefined);
  if (layers.length < 2) return null;
  return (
    <select
      aria-label="Move the selection to a layer"
      title="Move the selected objects to a layer"
      value=""
      onChange={(e) => {
        if (e.target.value !== '') run({ kind: 'toLayer', layer: e.target.value });
      }}
    >
      <option value="">Layer…</option>
      {layers.map((l) => (
        <option key={l.id} value={l.id}>
          {l.name}
        </option>
      ))}
    </select>
  );
}

function ShowFromView({ store, state }: Pick<SelectionBarProps, 'store' | 'state'>) {
  if (!state.doc.views.length) return null;
  return (
    <select
      className="sel-from-view"
      aria-label="Show from view…"
      title="Show the selection from this view onwards"
      value=""
      onChange={(e) => {
        const name = e.target.value;
        if (name) store.run((s, env) => showFromView(s, name, env));
      }}
    >
      <option value="">Show from view…</option>
      {state.doc.views.map((view, i) => (
        <option key={view.name} value={view.name}>
          {`${String(i + 1)}. ${view.name}`}
        </option>
      ))}
    </select>
  );
}

function ExploreTrace({ store, state }: Pick<SelectionBarProps, 'store' | 'state'>) {
  const id = state.selection[0];
  if (
    state.selection.length !== 1 ||
    id === undefined ||
    state.values.values.get(id)?.kind !== 'trace'
  )
    return null;
  return (
    <button
      type="button"
      className="tb small-tb"
      onClick={() => {
        if (store.apply({ kind: 'tool', tool: 'trace' }).ok) store.run(traceSelection);
      }}
    >
      Explore trace
    </button>
  );
}

/** Whether every selected object is built from others, so that a tool can make it. */
function allBuilt(state: EditorState): boolean {
  return state.selection.every((id) => {
    const o = state.doc.objects.find((x) => x.id === id);
    return o !== undefined && o.managedBy === undefined && refsOf(o.def).length > 0;
  });
}

/** Writes an object made by an own tool out as ordinary objects (ADR-0279). */
function ExpandTool({ store, state }: Pick<SelectionBarProps, 'store' | 'state'>) {
  const [id, ...more] = state.selection;
  const o = state.doc.objects.find((x) => x.id === id);
  if (o === undefined || more.length > 0 || !usesCommand(o.def, state.values.registry)) return null;
  return (
    <button
      type="button"
      className="tb small-tb"
      title="Replace the tool with its steps, as ordinary objects"
      onClick={() => {
        store.apply({ kind: 'expandCommand', id: o.id });
      }}
    >
      Expand to steps
    </button>
  );
}

/** The toolbar: beside the selection when there is a spot for it, else in the strip. */
function Shell({ spot, children }: { spot: BarSpot | undefined; children: ReactNode }) {
  const at = spot?.at ?? null;
  const visibility = spot?.hidden === true ? 'hidden' : 'visible';
  return (
    <div
      ref={spot?.ref}
      className={`selbar${at === null ? '' : ' floating'}`}
      role="toolbar"
      aria-label="Selection"
      {...(at === null ? {} : { style: { left: at.x, top: at.y, visibility } })}
    >
      {children}
    </div>
  );
}

/** The style card of a single selected object. */
function Properties(p: {
  state: EditorState;
  open: NonNullable<SelectionBarProps['onProperties']>;
}) {
  const [id, ...more] = p.state.selection;
  if (id === undefined || more.length > 0) return null;
  return (
    <button
      type="button"
      className="tb small-tb"
      title="Every setting of this object"
      onClick={(e) => {
        p.open(id, e.currentTarget.getBoundingClientRect());
      }}
    >
      <BarLabel label="Properties" />
    </button>
  );
}

/**
 * The selection bar, beside the selection or in the stage footer (use-selbar.ts, ADR-0275),
 * shows what is selected and which actions apply to the whole selection (ADR-0060). Each action
 * produces one history entry: colour, line style, hide or show, labels off or on, move to a layer, remove; ✕ clears the selection. The
 * decisions are packages/editor's (selection-actions.ts); a refusal (a locked layer) is the
 * store's notice, as for any edit.
 */
export function SelectionBar(props: SelectionBarProps) {
  const { store, state, onProperties, build, use, spot } = props;
  const { request, dialog } = useImageReview(store);
  const sum = selectionSummary(state);
  if (sum.count === 0) return null;
  const run: Run = (action) => {
    const r = selectionEdit(store.current(), action);
    if (r.ok) request(r.edit);
  };
  const action = (label: ActionLabel, title: string, a: SelectionAction) => (
    <ActionButton label={label} title={title} action={a} run={run} />
  );
  return (
    <Shell spot={spot}>
      {dialog}
      <span className="selbar-what" title="Shift+click or Ctrl+click adds or removes an object">
        {sum.text}
      </span>
      {onProperties !== undefined && <Properties state={state} open={onProperties} />}
      <SelectionStyle sum={sum} run={run} />
      {sum.canHide && action('Hide', 'Hide the selected objects', { kind: 'hide' })}
      <ExploreTrace state={state} store={store} />
      <ExpandTool state={state} store={store} />
      {sum.canShow && action('Show', 'Show the selected objects', { kind: 'show' })}
      {sum.canHideLabels &&
        action('Label off', 'Hide the labels of the selected objects', { kind: 'hideLabels' })}
      {sum.canShowLabels &&
        action('Label on', 'Show the labels of the selected objects', { kind: 'showLabels' })}
      <LayerSelect state={state} run={run} />
      <ShowFromView state={state} store={store} />
      {props.onMakeTool !== undefined && allBuilt(state) && (
        <button
          type="button"
          className="tb small-tb"
          title="Make a tool that builds this"
          onClick={props.onMakeTool}
        >
          <BarLabel label="Make a tool" />
        </button>
      )}
      {action('Delete', 'Remove the selected objects and what is built from them (Delete)', {
        kind: 'remove',
      })}
      {use !== undefined && <SelectionUse {...use} />}
      <CloseButton
        label="Clear the selection"
        title="Clear the selection"
        onClick={() => {
          store.apply({ kind: 'select', ids: [], mode: 'replace' });
        }}
      />
      {build !== undefined && <SelectionBuild key={state.selection.join(' ')} {...build} />}
    </Shell>
  );
}
