import { useEffect, useMemo, useState, type HTMLAttributes } from 'react';
import type { Box } from '../card-place';
import { useReadout } from '../discovery-readout';
import { LongPress, timeout } from '../long-press';
import { objectsByLayer, searchObjects, type ObjectRow } from '@geomira/editor/panels';
import { SrOnly } from '../icons';
import { useScreenColour } from '../theme';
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
  /** Rings objects on the canvas: a hovered row's object and its parents; [] ends it. Stable. */
  readonly onRelated?: (ids: readonly number[]) => void;
}

function statusText(r: ObjectRow): string {
  switch (r.status) {
    case 'ok':
      return r.note ?? '';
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

/** What a row has to say besides its definition; empty for an ordinary object. */
function remark(row: ObjectRow, drawable: boolean): string {
  return [
    statusText(row),
    row.hidden ? 'hidden' : '',
    row.visibilityNote ?? '',
    row.managed ? 'image' : '',
    drawable ? '' : 'not drawable at this zoom',
  ]
    .filter((t) => t !== '')
    .join(' · ');
}

/** The row's mark: the object's shape in its colour, then an arrow cross when it drags. */
function Mark({ row }: { row: ObjectRow }) {
  const screen = useScreenColour();
  return (
    <span className="object-mark" style={{ color: screen(row.colour) }}>
      <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false">
        <MarkShape kind={row.kind} />
      </svg>
      <SrOnly>{row.kind}</SrOnly>
    </span>
  );
}

function MarkShape({ kind }: { kind: string }) {
  const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8 };
  switch (kind) {
    case 'point':
      return <circle cx="8" cy="8" r="3.6" fill="currentColor" />;
    case 'line':
      return <path d="M2 13 14 3" {...stroke} strokeLinecap="round" />;
    case 'circle':
      return <circle cx="8" cy="8" r="5.6" {...stroke} />;
    case 'conic':
      return <ellipse cx="8" cy="8" rx="6.4" ry="4" {...stroke} />;
    case 'polygon':
      return <path d="M2.5 13 7 3l6.5 10Z" {...stroke} strokeLinejoin="round" />;
    default:
      // A map, a mark, a text or an undefined value has no shape of its own.
      return <rect x="4" y="4" width="8" height="8" rx="2" {...stroke} />;
  }
}

function Movable() {
  return (
    <span className="object-movable" title="The Move tool can drag it">
      <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true" focusable="false">
        <path
          d="M8 1.5v13M1.5 8h13M6 3.5l2-2 2 2M6 12.5l2 2 2-2M3.5 6l-2 2 2 2M12.5 6l2 2-2 2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.3"
        />
      </svg>
      <SrOnly>can be dragged</SrOnly>
    </span>
  );
}

/** A right-click, or a long press, opens the object's style card (ADR-0029). */
function useRowPress(style: (el: Element) => void): HTMLAttributes<HTMLLIElement> {
  const press = useMemo(() => new LongPress(timeout), []);
  const stop = () => {
    press.stop();
  };
  return {
    onContextMenu: (e) => {
      e.preventDefault();
      style(e.currentTarget);
    },
    onPointerDown: (e) => {
      const el = e.currentTarget;
      press.down(e.clientX, e.clientY, e.pointerType !== 'mouse', () => {
        style(el);
      });
    },
    onPointerMove: (e) => {
      press.move(e.clientX, e.clientY);
    },
    onPointerUp: stop,
    onPointerCancel: stop,
    onClickCapture: (e) => {
      if (press.takeClick()) e.stopPropagation();
    },
  };
}

function Row(p: { row: ObjectRow } & ObjectsPanelProps) {
  const { row, store, state, undrawable, onStyle, onRelated } = p;
  const note = remark(row, !undrawable.includes(row.id));
  const ring = () => onRelated?.([row.id, ...row.parents]);
  const unring = () => onRelated?.([]);
  const selected = state.selection.includes(row.id);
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
      {...useRowPress(style)}
      onPointerEnter={ring}
      onPointerLeave={unring}
      onFocus={ring}
      onBlur={unring}
    >
      <Mark row={row} />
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
      {row.movable && <Movable />}
      <code className="object-def" title={row.definition}>
        {row.definition}
      </code>
      {note !== '' && <span className="object-status">{note}</span>}
      <Eye row={row} store={store} state={state} />
    </li>
  );
}

/** A figure with this many objects gets the search field. */
const SEARCH_FROM = 8;

function Search({ query, change }: { query: string; change: (q: string) => void }) {
  return (
    <input
      type="search"
      className="object-search"
      aria-label="Find an object"
      placeholder="Find an object, e.g. circle or midpoint"
      value={query}
      onChange={(e) => {
        change(e.target.value);
      }}
    />
  );
}

/**
 * Objects by layer (SPEC §15), one line each (ADR-0275): its shape in its colour, its name, a
 * mark when it can be dragged, and its definition. Hovering a row rings the object and the ones
 * its definition names on the canvas. A longer list has a search field. An
 * Undefined or Inexact value is listed with its reason (shown as undefined, never as a
 * wrong figure), and a curve the canvas cannot place at its zoom as "not drawable at this
 * zoom" (ADR-0023). A click selects the object, or gives it to a tool that waits for a pick
 * (with Shift or Ctrl it joins or leaves the selection, ADR-0060); the eye hides or shows it;
 * a right-click or a long press opens its style card (ADR-0029). Current claim results and
 * measurements (ADR-0048) appear above the layers.
 */
export function ObjectsPanel(props: ObjectsPanelProps) {
  const { store, state, discovery, onStyle, onRelated } = props;
  const shown = useReadout(state);
  const all = useMemo(() => objectsByLayer(shown), [shown]);
  const [query, setQuery] = useState('');
  const groups = useMemo(() => searchObjects(all, query), [all, query]);
  // Rows leave without a pointerleave when the panel closes under the pointer.
  useEffect(() => () => onRelated?.([]), [onRelated]);
  return (
    <div className="objects">
      <ClaimList>
        {DISCOVERY && discovery ? (
          <DiscoverySection store={store} state={state} discovery={discovery} />
        ) : null}
      </ClaimList>
      <MeasurementsList
        store={store}
        state={shown}
        onStyle={onStyle}
        onPick={(id) => {
          pickObject(store, id);
        }}
      />
      {(query !== '' || all.reduce((n, g) => n + g.rows.length, 0) >= SEARCH_FROM) && (
        <Search query={query} change={setQuery} />
      )}
      {groups.length === 0 && (
        <p className="muted" role="status">
          No object matches.
        </p>
      )}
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
                <Row key={r.id} row={r} {...props} />
              ))}
            </ul>
          )}
        </section>
      ))}
    </div>
  );
}
