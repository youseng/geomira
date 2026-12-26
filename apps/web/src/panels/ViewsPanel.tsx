import { useId, useMemo, useState } from 'react';
import type { EditorState } from '@geomira/editor/state';
import { presentScene } from '@geomira/editor/present';
import {
  deleteView,
  openView,
  renameView,
  saveView,
  selectedView,
  suggestedViewName,
  viewPreviews,
  type ViewPreview,
} from '@geomira/editor/views';
import type { View } from '@geomira/kernel/document';
import { sceneBounds } from '@geomira/scene/bounds';
import { plainBoxText } from '@geomira/scene/text-box';
import { fitViewport, type Size, type Viewport } from '@geomira/scene/viewport';
import { HeaderIcon } from '../HeaderIcon';
import type { EditorStore } from '../store';
import { ViewFields } from './ViewFields';
import { SAMPLE, ViewThumbnail } from './ViewThumbnail';
import { useViewOrder } from './use-view-order';

export interface ViewsPanelProps {
  readonly store: EditorStore;
  readonly state: EditorState;
  readonly size: Size | null;
}

interface Row extends ViewsPanelProps {
  readonly view: View;
  readonly index: number;
  readonly preview: ViewPreview;
  readonly fit: Viewport;
  readonly shown: boolean;
  readonly opened: boolean;
  readonly setEditing: (editing: boolean) => void;
  readonly order: ReturnType<typeof useViewOrder>;
}

/** A view's name being edited in place. Enter renames, Escape keeps the name. */
function RenameField({ store, view, done }: { store: EditorStore; view: View; done: () => void }) {
  const [name, setName] = useState(view.name);
  return (
    <input
      className="view-rename"
      aria-label={`New name of view ${view.name}`}
      value={name}
      autoFocus
      spellCheck={false}
      onChange={(e) => {
        setName(e.target.value);
      }}
      onKeyDown={(e) => {
        if (e.nativeEvent.isComposing) return;
        if (e.key === 'Enter') {
          if (store.run((s, env) => renameView(s, view.name, name, env)).ok) done();
        } else if (e.key === 'Escape') done();
      }}
      onBlur={done}
    />
  );
}

function RowButton({
  store,
  state,
  size,
  view,
  index,
  preview,
  fit,
  shown,
  opened,
  setEditing,
  order,
}: Row) {
  const id = useId();
  const question = plainBoxText(preview.question);
  return (
    <button
      type="button"
      className={shown ? 'view-name shown' : 'view-name'}
      aria-label={`Show view ${view.name}`}
      aria-pressed={shown}
      aria-expanded={opened}
      aria-describedby={id}
      title={opened ? 'Close this view' : 'Show this view'}
      {...order.handlers(index)}
      onClick={() => {
        if (opened) setEditing(false);
        else if (store.run((s, env) => openView(s, view.name, env)).ok) {
          order.follow(index);
          setEditing(true);
        }
      }}
    >
      <span className="view-grip" title="Drag to reorder">
        <span>{index + 1}</span>
        <ViewThumbnail
          scene={preview.scene}
          viewport={view.viewport ?? fit}
          frame={view.viewport ? (view.frame ?? size ?? undefined) : undefined}
        />
      </span>
      <span className="view-title">
        <strong>{view.name}</strong>
        {question && <span>{question}</span>}
      </span>
      <span className="sr-only" id={id}>
        View {index + 1} of {state.doc.views.length}. {question}
      </span>
    </button>
  );
}

function RowActions({ store, state, view, index, order, rename }: Row & { rename: () => void }) {
  const { name } = view;
  return (
    <>
      {(['up', 'down'] as const).map((direction) => {
        const to = index + (direction === 'up' ? -1 : 1);
        return (
          <button
            key={direction}
            type="button"
            className="btn-ghost btn-icon"
            aria-label={`Move view ${name} ${direction}`}
            title={`Move ${direction}`}
            disabled={to < 0 || to >= state.doc.views.length}
            onClick={(e) => {
              if (store.apply({ kind: 'moveView', name, index: to }).ok)
                order.follow(to, e.currentTarget);
            }}
          >
            <HeaderIcon name={direction} />
          </button>
        );
      })}
      <button
        type="button"
        className="btn-ghost btn-icon"
        title="Rename"
        aria-label={`Rename view ${name}`}
        onClick={rename}
      >
        <HeaderIcon name="edit" />
      </button>
      <button
        type="button"
        className="btn-ghost btn-icon btn-danger"
        title="Delete"
        aria-label={`Delete view ${name}`}
        onClick={() => {
          if (store.run((s, env) => deleteView(s, name, env)).ok) order.follow(index);
        }}
      >
        <HeaderIcon name="trash" />
      </button>
    </>
  );
}

function ViewRow(p: Row) {
  const { store, view, index, order, opened, state, size, preview } = p;
  const [renaming, setRenaming] = useState(false);
  const { marker } = order;
  const drop =
    marker?.to === index && marker.from !== index
      ? marker.from < index
        ? 'after'
        : 'before'
      : undefined;
  return (
    <li className="view-row" data-drop={drop} data-dragging={marker?.from === index}>
      <div className="view-summary">
        {renaming ? (
          <RenameField
            store={store}
            view={view}
            done={() => {
              setRenaming(false);
            }}
          />
        ) : (
          <RowButton {...p} />
        )}
        <RowActions
          {...p}
          rename={() => {
            setRenaming(true);
          }}
        />
      </div>
      {preview.warnings.map((warning) => (
        <p key={warning} className="view-warning muted">
          {warning}
        </p>
      ))}
      {opened && (
        <ViewFields
          store={store}
          view={view}
          index={index}
          follow={order.follow}
          layers={state.doc.layers}
          size={size}
          question={preview.question}
        />
      )}
    </li>
  );
}

function SaveView({ store, state, size }: ViewsPanelProps) {
  const [name, setName] = useState('');
  const suggested = suggestedViewName(state.doc);
  return (
    <form
      className="view-save"
      onSubmit={(e) => {
        e.preventDefault();
        const next = name.trim() || suggested;
        if (store.run((s, env) => saveView(s, next, env, size ?? undefined)).ok) setName('');
      }}
    >
      <input
        aria-label="New view name"
        placeholder={suggested}
        value={name}
        spellCheck={false}
        onChange={(e) => {
          setName(e.target.value);
        }}
      />
      <button type="submit">Save view</button>
    </form>
  );
}

/** One open view. Keep it through a rename, duplicate or Ask first, including a
 * second question on exactly the same drawing. Ordinary layer edits can end a preview. */
function ViewList(p: ViewsPanelProps) {
  const { state } = p;
  const { doc } = state;
  const [editing, setEditing] = useState(false);
  const selected = selectedView(state);
  const order = useViewOrder(p.store);
  const previews = useMemo(() => viewPreviews(state), [doc, state.values]);
  const fit = useMemo(
    () => fitViewport(sceneBounds(presentScene(state, 'unframed')), SAMPLE, 18),
    [doc, state.values],
  );
  return (
    <ul className="view-list" ref={order.list}>
      {previews.map((preview, index) => {
        const view = doc.views[index];
        if (!view) return null;
        const shown =
          selected === view.name &&
          doc.layers.every((l) => l.visible === (view.layerVisibility[l.id] === true));
        const opened = editing && shown && state.activeView === view.name;
        return (
          <ViewRow
            key={view.name}
            {...p}
            view={view}
            index={index}
            preview={preview}
            fit={fit}
            shown={shown}
            opened={opened}
            setEditing={setEditing}
            order={order}
          />
        );
      })}
    </ul>
  );
}

export function ViewsPanel(p: ViewsPanelProps) {
  return (
    <fieldset className="layers views">
      <legend>Views</legend>
      {p.state.doc.views.length === 0 ? (
        <p className="muted layer-note">
          Save a view for each moment of the lesson. <strong>Present</strong> shows them in order.
        </p>
      ) : (
        <ViewList {...p} />
      )}
      <SaveView {...p} />
      <p className="muted layer-note">] and [ switch to the next and previous view.</p>
    </fieldset>
  );
}
