import { useId, useRef } from 'react';
import { askFirst, duplicateOpenedView, setViewLayer, useViewFraming } from '@geomira/editor/views';
import type { Layer, View } from '@geomira/kernel/document';
import type { Size } from '@geomira/scene/viewport';
import type { EditorStore } from '../store';

interface Row {
  readonly store: EditorStore;
  readonly view: View;
}

/** Keep the editor as the only source of text, including after Undo. A focus session
 * spans keystrokes in this field alone. The editor counts Unicode code points. */
function Writing({
  store,
  view,
  field,
  placeholder,
}: Row & {
  field: 'ask' | 'note';
  placeholder: string;
}) {
  const live = useRef(false);
  const id = useId();
  const value = view[field] ?? '';
  const question = field === 'ask';
  return (
    <div className="view-writing">
      <div>
        <label htmlFor={id}>{question ? 'Question' : 'Private note'}</label>
        <span className="muted" id={id + '-count'}>
          {Array.from(value).length} / {question ? 400 : 4000}
        </span>
      </div>
      <textarea
        id={id}
        aria-describedby={id + '-count'}
        rows={question ? 2 : 3}
        value={value}
        placeholder={placeholder}
        onBlur={() => {
          live.current = false;
        }}
        onChange={(e) => {
          const text = e.currentTarget.value;
          const result = store.apply({
            kind: 'liveView',
            name: view.name,
            field,
            value: !question && text === '' ? null : text,
            session: live.current ? 'continue' : 'start',
          });
          if (result.ok) live.current = true;
        }}
      />
    </div>
  );
}

function InheritQuestion({ store, view }: Row) {
  return (
    <label className="view-switch">
      Keep previous question
      <input
        type="checkbox"
        role="switch"
        checked={view.ask === undefined}
        onChange={(e) => {
          store.apply({
            kind: 'updateView',
            name: view.name,
            patch: { ask: e.currentTarget.checked ? null : '' },
          });
        }}
      />
    </label>
  );
}

function LayerSwitches({ store, view, layers }: Row & { layers: readonly Layer[] }) {
  return (
    <div className="view-layers" role="group" aria-label="Layers in this view">
      {layers.map((layer) => (
        <label className="view-switch" key={layer.id}>
          <span>{layer.name}</span>
          <input
            type="checkbox"
            role="switch"
            aria-label={`Show layer ${layer.name} in view ${view.name}`}
            checked={view.layerVisibility[layer.id] === true}
            onChange={(e) => {
              const visible = e.currentTarget.checked;
              store.run((s, env) => setViewLayer(s, view.name, layer.id, visible, env));
            }}
          />
        </label>
      ))}
    </div>
  );
}

interface Fields extends Row {
  readonly index: number;
  readonly follow: (index: number) => void;
  readonly layers: readonly Layer[];
  readonly size: Size | null;
  readonly question: string;
}

function Actions({ store, view, index, follow, size }: Fields) {
  const ask =
    index === 0
      ? 'Choose a view with a drawing before it.'
      : !view.ask?.trim()
        ? 'Write a question for this view first.'
        : null;
  return (
    <div className="actions view-actions">
      <button
        type="button"
        disabled={!size}
        title="Save the current canvas position and zoom in this view"
        onClick={() => {
          if (size) store.run((s, env) => useViewFraming(s, view.name, size, env));
        }}
      >
        Use this framing
      </button>
      <button
        type="button"
        disabled={ask !== null}
        title={ask ?? 'Move this question to a copy of the previous drawing.'}
        onClick={() => {
          if (store.run((s, env) => askFirst(s, view.name, env)).ok) follow(index);
        }}
      >
        Ask first
      </button>
      <button
        type="button"
        title="Copy this view, including its question and private note"
        onClick={() => {
          if (store.run((s, env) => duplicateOpenedView(s, view.name, env)).ok) follow(index + 1);
        }}
      >
        Duplicate
      </button>
    </div>
  );
}

export function ViewFields(p: Fields) {
  const { store, view, question } = p;
  return (
    <div className="view-fields">
      <Writing
        store={store}
        view={view}
        field="ask"
        placeholder={view.ask === '' ? 'No question' : question || 'Write a question…'}
      />
      {p.index > 0 && <InheritQuestion store={store} view={view} />}
      <Writing store={store} view={view} field="note" placeholder="What to try or drag…" />
      <LayerSwitches store={store} view={view} layers={p.layers} />
      <Actions {...p} />
    </div>
  );
}
