import { claimToolKinds, stepsOf } from '@geomira/editor/machine';
import { toolValue } from '@geomira/editor/claim-tool';
import { useState } from 'react';
import { toolPrompt } from '@geomira/editor/prompt';
import type { EditorState } from '@geomira/editor/state';
import { activeTool, ownNumbers } from '@geomira/editor/own-tool';
import type { ToolUI } from '@geomira/editor/tools';
import { OwnNumbers } from './OwnNumbers';
import { ToolValueFields } from './ToolValueFields';
import type { EditorStore } from './store';
import './tool-controls-phone.css';

export { Palette } from './Palette';

interface ToolBarProps {
  readonly store: EditorStore;
  readonly state: EditorState;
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
 * A map tool's switch (Run 13, ADR-0031): build the transformation itself (`f = reflect(l)`),
 * to apply it later or to make a layer from it, instead of one object's image.
 */
function MapOnlyField({ store, state, tool }: ToolBarProps & { tool: ToolUI }) {
  if (tool.map !== true) return null;
  return (
    <label className="tool-value map-only" title="Build the transformation for later use">
      <input
        type="checkbox"
        aria-label="Transformation only"
        checked={state.toolState.mapOnly === true}
        onChange={(e) => {
          store.apply({ kind: 'toolMapOnly', on: e.target.checked });
        }}
      />
      <span className="full-label">Transformation only</span>
      <span className="short-label" aria-hidden="true">
        Map only
      </span>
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
      {tool !== undefined && <ToolValueFields store={store} ts={ts} tool={tool} />}
      {tool !== undefined && <MapOnlyField store={store} state={state} tool={tool} />}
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
          className="tb small-tb cancel-picks"
          aria-label="Cancel picks"
          title="Cancel picks"
          onClick={() => {
            store.input({ kind: 'cancel' });
          }}
        >
          <span className="full-label">Cancel picks</span>
          <span className="short-label" aria-hidden="true">
            ×
          </span>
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
