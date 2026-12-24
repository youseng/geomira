import { DISCOVERY_ACTIONS, type Discover } from './discovery-commands';
import { DiscoveryPalette } from './DiscoveryPalette';
import { AVAILABLE_GROUPS } from './available-tools';
import { chooseTool } from '@geomira/editor/selection-tool';
import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import type { ToolId } from '@geomira/editor/tool-state';
import { useViewport } from './workspace';
import { claimToolKinds, stepsOf } from '@geomira/editor/machine';
import { toolValue } from '@geomira/editor/claim-tool';
import { toolPrompt } from '@geomira/editor/prompt';
import type { EditorState } from '@geomira/editor/state';
import { keyCap } from '@geomira/editor/tool-groups';
import { activeTool, ownNumbers } from '@geomira/editor/own-tool';
import type { ToolUI } from '@geomira/editor/tools';
import { OwnNumbers } from './OwnNumbers';
import { ToolIcon } from './icons';
import { roveFocus } from './roving';
import type { EditorStore } from './store';
import type { CardHandlers, ToolCardControl } from './tool-card';
import { toolDescription } from './ToolCard';

export interface ToolBarProps {
  readonly store: EditorStore;
  readonly state: EditorState;
  readonly onChoose?: (id: ToolId) => void;
}

export interface PaletteProps extends ToolBarProps {
  /** The tool card's control (ADR-0089); without it the buttons open no card. */
  readonly card?: ToolCardControl;
  /** The quick bar, shown above the tools (ADR-0089). */
  readonly quick?: ReactNode;
  /** The user's own tools (ADR-0280): before the others. */
  readonly own?: ReactNode;
  /** The folded groups' ids (ADR-0091). */
  readonly folded?: readonly string[];
  /** Folds or opens a group; without it the headings are plain text. */
  readonly onFold?: (group: string) => void;
  readonly onDiscover?: Discover | undefined;
  /** Whether each tool shows its name beside its icon (ADR-0275), and changing it. */
  readonly names?: boolean;
  readonly onNames?: () => void;
}

const DISCOVERY_GROUP = { id: 'discovery', label: 'Discover', tools: [] } as const;
type Group = (typeof AVAILABLE_GROUPS)[number] | typeof DISCOVERY_GROUP;

// Keep Measure at the end so scrolling to its last tool reveals the entire phone group.
const WITH_DISCOVERY = AVAILABLE_GROUPS.flatMap<Group>((group) =>
  group.id === 'measure' ? [DISCOVERY_GROUP, group] : [group],
);

/**
 * Quick gains and loses rows as tools enter the recent list. Keep a palette pick at its
 * previous position in the scroller through the same commit, including when other groups
 * fold away their active tool. Only a direct pick sets an anchor. Never scroll the page.
 */
function usePickAnchor(horizontal: boolean) {
  const pending = useRef<{ button: HTMLButtonElement; position: number } | null>(null);
  const position = (button: HTMLButtonElement) => {
    const rect = button.getBoundingClientRect();
    return horizontal ? rect.left : rect.top;
  };
  useLayoutEffect(() => {
    const anchor = pending.current;
    pending.current = null;
    if (anchor === null || !anchor.button.isConnected) return;
    const palette = anchor.button.closest('.palette');
    if (palette === null) return;
    const delta = position(anchor.button) - anchor.position;
    if (horizontal) palette.scrollLeft += delta;
    else palette.scrollTop += delta;
  });
  return (button: HTMLButtonElement) => {
    pending.current = { button, position: position(button) };
  };
}

/**
 * The tool palette (Geomdraw's left column; on a phone a strip along the bottom): the editor's
 * tools in their labelled groups (packages/editor tool-groups), each an icon with its
 * shortcut letter, described by its label, help and key (aria-description, no text in the
 * page) and with a tool card (ADR-0089) on
 * hover, focus, a right click or a held touch; its accessible name is the tool's label. A
 * group folds to its heading (ADR-0091) and then shows only its active tool, if any. The
 * headings and the tools share one tab stop.
 */
export function Palette(p: PaletteProps) {
  const { state, folded = [], onFold } = p;
  const [focus, setFocus] = useState<string>('move');
  const horizontal = useViewport().width <= 760;
  const anchor = usePickAnchor(horizontal);
  const shown = (g: Group) =>
    folded.includes(g.id) ? g.tools.filter((t) => t.id === state.tool) : g.tools;
  const groups = p.onDiscover && DISCOVERY_ACTIONS.length ? WITH_DISCOVERY : AVAILABLE_GROUPS;
  const stops = groups.flatMap((g) => {
    const ids =
      g.id === DISCOVERY_GROUP.id && !folded.includes(g.id)
        ? DISCOVERY_ACTIONS.map((a) => a.id)
        : shown(g).map((t) => t.id);
    return onFold ? [`fold:${g.id}`, ...ids] : ids;
  });
  const stop = stops.includes(focus) ? focus : stops[0];
  return (
    <nav className={`palette${p.names === true ? ' with-names' : ''}`} aria-label="Tool palette">
      {p.onNames && (
        <button type="button" className="names-toggle" onClick={p.onNames}>
          {p.names === true ? 'Icons only' : 'Show names'}
        </button>
      )}
      {p.quick}
      {p.own}
      <div
        role="toolbar"
        aria-label="Tools"
        aria-orientation={horizontal ? 'horizontal' : 'vertical'}
        onKeyDown={(e) => {
          roveFocus(e, horizontal, 'button[data-tool], button[data-fold], button[data-discovery]');
        }}
      >
        {groups.map((g) => (
          <PaletteGroup
            key={g.id}
            group={g}
            tools={shown(g)}
            folded={folded.includes(g.id)}
            stop={stop}
            setFocus={setFocus}
            anchor={anchor}
            props={p}
          />
        ))}
      </div>
    </nav>
  );
}

interface PaletteGroupProps {
  readonly group: Group;
  readonly tools: readonly ToolUI[];
  readonly folded: boolean;
  readonly stop: string | undefined;
  readonly setFocus: (key: string) => void;
  readonly anchor: (button: HTMLButtonElement) => void;
  readonly props: PaletteProps;
}

function PaletteGroup(p: PaletteGroupProps) {
  const { group: g, stop, setFocus } = p;
  const { store, state, onChoose, card, onFold } = p.props;
  return (
    <div className="pgroup" role="group" aria-label={g.label}>
      {onFold === undefined ? (
        <h4 aria-hidden="true">{g.label}</h4>
      ) : (
        <h4>
          <button
            type="button"
            className="pfold"
            data-fold={g.id}
            aria-expanded={!p.folded}
            tabIndex={stop === `fold:${g.id}` ? 0 : -1}
            onFocus={() => {
              setFocus(`fold:${g.id}`);
            }}
            onClick={() => {
              onFold(g.id);
            }}
          >
            {g.label}
          </button>
        </h4>
      )}
      {g.id === DISCOVERY_GROUP.id && !p.folded && p.props.onDiscover && (
        <DiscoveryPalette onDiscover={p.props.onDiscover} stop={stop} setFocus={setFocus} />
      )}
      {p.tools.length > 0 && (
        <div className="pgrid">
          {p.tools.map((t) => (
            <PaletteTool
              key={t.id}
              tool={t}
              state={state}
              focused={stop === t.id}
              handlers={card?.bind(t.id)}
              onFocus={() => {
                setFocus(t.id);
              }}
              onChoose={(button) => {
                if (card?.takeClick() === true) return;
                p.anchor(button);
                if (onChoose !== undefined) onChoose(t.id);
                else store.run((s, env) => chooseTool(s, t.id, env));
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function PaletteTool({
  tool: t,
  state,
  focused,
  handlers,
  onFocus,
  onChoose,
}: {
  readonly tool: ToolUI;
  readonly state: EditorState;
  readonly focused: boolean;
  readonly handlers: CardHandlers | undefined;
  readonly onFocus: () => void;
  readonly onChoose: (button: HTMLButtonElement) => void;
}) {
  return (
    <button
      type="button"
      className="tool"
      data-tool={t.id}
      tabIndex={focused ? 0 : -1}
      aria-pressed={state.tool === t.id}
      aria-description={toolDescription(t)}
      {...handlers}
      onFocus={(e) => {
        onFocus();
        handlers?.onFocus(e);
      }}
      onClick={(e) => {
        onChoose(e.currentTarget);
      }}
    >
      <ToolIcon tool={t.id} />
      <span className="k" aria-hidden="true">
        {keyCap(t.key)}
      </span>
      <span className="sr-only">{t.label}</span>
    </button>
  );
}

function TextInput({ store }: { store: EditorStore }) {
  const [value, setValue] = useState('');
  return (
    <form
      className="tool-text"
      onSubmit={(e) => {
        e.preventDefault();
        if (store.input({ kind: 'text', value }).ok) setValue('');
      }}
    >
      <input
        type="text"
        aria-label="Text to place"
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
        }}
      />
      <button type="submit" className="tb small-tb">
        Place
      </button>
    </form>
  );
}

function ClaimKind({ store, state }: ToolBarProps) {
  return (
    <select
      aria-label="Claim kind"
      value={state.toolState.claimKind}
      onChange={(e) => {
        store.apply({ kind: 'tool', tool: 'claim', claimKind: e.target.value });
      }}
    >
      {claimToolKinds().map((k) => (
        <option key={k} value={k}>
          {k}
        </option>
      ))}
    </select>
  );
}

/**
 * The number a tool asks for (rotate's angle, homothety's ratio, a radius), Geomdraw's prompt
 * as a field: it can be typed before or between the picks; the editor reads it at the last.
 */
function ToolValueField({ store, state, tool }: ToolBarProps & { tool: ToolUI }) {
  const value = toolValue(tool, state.toolState);
  if (value === undefined) return null;
  return (
    <label className="tool-value">
      {value.label}
      <input
        type={value.integerRange ? 'number' : 'text'}
        inputMode={value.integerRange ? 'numeric' : 'decimal'}
        min={value.integerRange?.[0]}
        max={value.integerRange?.[1]}
        step={value.integerRange ? 1 : undefined}
        size={6}
        value={state.toolState.value}
        onChange={(e) => {
          store.apply({ kind: 'toolValue', value: e.target.value });
        }}
      />
    </label>
  );
}

/**
 * A map tool's switch (Run 13, ADR-0031): build the transformation itself (`f = reflect(l)`),
 * to apply it later or to make a layer from it, instead of one object's image.
 */
function MapOnlyField({ store, state, tool }: ToolBarProps & { tool: ToolUI }) {
  if (tool.map !== true) return null;
  return (
    <label className="tool-value">
      <input
        type="checkbox"
        checked={state.toolState.mapOnly === true}
        onChange={(e) => {
          store.apply({ kind: 'toolMapOnly', on: e.target.checked });
        }}
      />
      Transformation only
    </label>
  );
}

/**
 * The active tool's controls in the stage footer include the claim tool's
 * kind, the text tool's string, a map tool's "Transformation only", the tool's number, Finish
 * and Cancel; shown only when the tool has one.
 */
export function ToolHint({ store, state }: ToolBarProps) {
  const tool = activeTool(state);
  const ts = state.toolState;
  const hasRest = tool !== undefined && stepsOf(tool, ts).rest !== undefined;
  const text = tool?.build.kind === 'text' && ts.picks.length > 0;
  const value = (tool !== undefined && toolValue(tool, ts) !== undefined) || tool?.map === true;
  const numbers = ownNumbers(state);
  const cancel = ts.picks.length > 0;
  if (state.tool !== 'claim' && !text && !hasRest && !cancel && !value && numbers.length === 0)
    return null;
  return (
    <div className="tool-hint">
      {state.tool === 'claim' && <ClaimKind store={store} state={state} />}
      {text && <TextInput store={store} />}
      {tool !== undefined && <MapOnlyField store={store} state={state} tool={tool} />}
      {tool !== undefined && <ToolValueField store={store} state={state} tool={tool} />}
      <OwnNumbers numbers={numbers} store={store} />
      {hasRest && (
        <button
          type="button"
          className="tb small-tb"
          onClick={() => {
            store.input({ kind: 'finish' });
          }}
        >
          Finish
        </button>
      )}
      {cancel && (
        <button
          type="button"
          className="tb small-tb"
          onClick={() => {
            store.input({ kind: 'cancel' });
          }}
        >
          Cancel picks
        </button>
      )}
    </div>
  );
}

/** The status line (bottom left of the canvas): the active tool's prompt. */
export function StatusLine({ state }: { state: EditorState }) {
  return (
    <div className="statusbar">
      <span role="status" aria-label="Current tool">
        {toolPrompt(state)}
        {state.toolState.picks.length === 0
          ? ''
          : ` · Picked: ${state.toolState.picks.map((id) => state.doc.objects.find((o) => o.id === id)?.name ?? '?').join(', ')}`}
      </span>
    </div>
  );
}
