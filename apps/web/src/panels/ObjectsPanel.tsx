import { useMemo } from 'react';
import type { Box } from '../card-place';
import { LongPress, timeout } from '../long-press';
import { objectsByLayer, type ObjectRow } from '@geomira/editor/panels';
import { selectionEdit } from '@geomira/editor/selection-actions';
import type { EditorState } from '@geomira/editor/state';
import { assertNever } from '@geomira/num/assert';
import type { EditorStore } from '../store';
import { EyeIcon } from '../SelectionBar';
import type { DiscoveryRuns } from '../discovery-runs';
import { DISCOVERY } from '../features';
import { DiscoverySection } from './DiscoveryPanel';
import { ClaimList } from '../claim-results';
import { MeasurementsList } from './MeasurementsList';

export interface ObjectsPanelProps {
  readonly store: EditorStore;
  readonly state: EditorState;
  readonly discovery?: DiscoveryRuns;
  /** Ids of the curves the canvas cannot place at its zoom (ADR-0023). */
  readonly undrawable: readonly number[];
  /** Opens an object's style card next to its row (ADR-0029). */
  readonly onStyle: (id: number, anchor: Box) => void;
}

function statusText(r: ObjectRow): string {
  switch (r.status) {
    case 'ok':
      return r.note ?? r.kind;
    case 'undefined':
      return `undefined: ${r.reason ?? ''}`;
    case 'inexact':
      return `not representable: ${r.reason ?? ''}`;
    default:
      return assertNever(r.status, 'object status');
  }
}

/**
 * A click on an object's name: a tool waiting for a pick takes the object (transforms are
 * picked here: maps are not drawn); otherwise the object is selected. When the tool refuses
 * the object, its reason stays shown after the selection (ADR-0028).
 */
export function pickObject(store: EditorStore, id: number): void {
  const refusal = store.current().tool === 'move' ? null : store.input({ kind: 'object', id });
  if (refusal?.ok === true) return;
  const notice = store.getSnapshot().notice;
  store.apply({ kind: 'select', ids: [id], mode: 'replace' });
  if (refusal !== null && notice !== null && store.getSnapshot().notice !== notice)
    store.setNotice(notice);
}

/** The eye of a row (ADR-0060): hides or shows its object (one style edit), selected or not. */
function Eye({ row, store, state }: { row: ObjectRow; store: EditorStore; state: EditorState }) {
  return (
    <button
      type="button"
      className={`tb object-eye${row.hidden ? ' off' : ''}`}
      aria-label={`${row.hidden ? 'Show' : 'Hide'} ${row.name}`}
      title={`${row.hidden ? 'Hidden: show it' : 'Visibility enabled: hide it'}${row.visibilityNote === undefined ? '' : `. ${row.visibilityNote}`}`}
      onClick={() => {
        const r = selectionEdit(state, { kind: row.hidden ? 'show' : 'hide' }, [row.id]);
        if (r.ok) store.apply(r.edit);
      }}
    >
      <EyeIcon open={!row.hidden} />
    </button>
  );
}

function Row(p: { row: ObjectRow } & ObjectsPanelProps) {
  const { row, store, state, undrawable, onStyle } = p;
  const selected = state.selection.includes(row.id);
  const press = useMemo(() => new LongPress(timeout), []);
  // Shift or Ctrl adds the object to the selection or takes it out (ADR-0060).
  const pick = (extend: boolean) => {
    if (extend) store.apply({ kind: 'select', ids: [row.id], mode: 'toggle' });
    else pickObject(store, row.id);
  };
  const style = (el: Element) => {
    onStyle(row.id, el.getBoundingClientRect());
  };
  return (
    <li
      className={`object-row status-${row.status}${selected ? ' selected' : ''}`}
      // A right-click, or a long press, opens the object's style card (ADR-0029).
      onContextMenu={(e) => {
        e.preventDefault();
        style(e.currentTarget);
      }}
      onPointerDown={(e) => {
        const el = e.currentTarget;
        press.down(e.clientX, e.clientY, e.pointerType !== 'mouse', () => {
          style(el);
        });
      }}
      onPointerMove={(e) => {
        press.move(e.clientX, e.clientY);
      }}
      onPointerUp={() => {
        press.stop();
      }}
      onPointerCancel={() => {
        press.stop();
      }}
      onClickCapture={(e) => {
        if (press.takeClick()) e.stopPropagation();
      }}
    >
      <button
        type="button"
        className="object-name"
        aria-pressed={selected}
        onClick={(e) => {
          pick(e.shiftKey || e.ctrlKey || e.metaKey);
        }}
      >
        {row.name}
      </button>
      <code className="object-def">{row.definition}</code>
      <span className="object-status">
        {statusText(row)}
        {row.hidden ? ' · hidden' : ''}
        {row.visibilityNote === undefined ? '' : ` · ${row.visibilityNote}`}
        {row.managed ? ' · image' : ''}
        {undrawable.includes(row.id) ? ' · not drawable at this zoom' : ''}
      </span>
      <Eye row={row} store={store} state={state} />
    </li>
  );
}

/**
 * Objects by layer (SPEC §15): every object with its definition and its value's kind; an
 * Undefined or Inexact value is listed with its reason (shown as undefined, never as a
 * wrong figure), and a curve the canvas cannot place at its zoom as "not drawable at this
 * zoom" (ADR-0023). A click selects the object, or gives it to a tool that waits for a pick
 * (with Shift or Ctrl it joins or leaves the selection, ADR-0060); the eye hides or shows it;
 * a right-click or a long press opens its style card (ADR-0029). Current claim results and
 * measurements (ADR-0048) appear above the layers.
 */
export function ObjectsPanel({ store, state, discovery, undrawable, onStyle }: ObjectsPanelProps) {
  const groups = useMemo(() => objectsByLayer(state), [state]);
  return (
    <div className="objects">
      <ClaimList>
        {DISCOVERY && discovery ? (
          <DiscoverySection store={store} state={state} discovery={discovery} />
        ) : null}
      </ClaimList>
      <MeasurementsList
        store={store}
        state={state}
        onStyle={onStyle}
        onPick={(id) => {
          pickObject(store, id);
        }}
      />
      {groups.map((g) => (
        <section key={g.id} className="object-group">
          <h3>
            {g.name}
            {g.derived ? ' (derived)' : ''}
          </h3>
          {g.rows.length === 0 ? (
            <p className="muted">No objects.</p>
          ) : (
            <ul>
              {g.rows.map((r) => (
                <Row
                  key={r.id}
                  row={r}
                  store={store}
                  state={state}
                  undrawable={undrawable}
                  onStyle={onStyle}
                />
              ))}
            </ul>
          )}
        </section>
      ))}
    </div>
  );
}
