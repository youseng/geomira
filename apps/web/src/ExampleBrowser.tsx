import { useEffect, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { flushSync } from 'react-dom';
import { CloseButton } from './CloseButton';
import { Preview, Statement } from './ExamplePreview';
import { catalogue, browse, type Entry, type Filters } from './example-index';
import { Modal } from './Modal';
import './example-browser.css';

const initial: Filters = { q: '', collection: '', year: '', problem: '' };

interface ControlProps {
  filters: Filters;
  change: (f: Partial<Filters>) => void;
  all: readonly Entry[];
}
function Controls({
  filters,
  change,
  all,
  navigate,
}: ControlProps & { navigate: (e: KeyboardEvent) => void }) {
  const search = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (!matchMedia('(pointer: coarse)').matches) search.current?.focus({ preventScroll: true });
  }, []);
  return (
    <div className="example-filters">
      <input
        ref={search}
        type="search"
        aria-label="Search examples"
        value={filters.q}
        placeholder="Topic or code, e.g. 2022 G5"
        onKeyDown={navigate}
        onChange={(e) => {
          change({ q: e.target.value });
        }}
      />
      <select
        aria-label="Collection"
        value={filters.collection}
        onChange={(e) => {
          const collection = e.target.value;
          const keep = all.some(
            (item) =>
              (!collection || item.collection === collection) &&
              (!filters.year || item.year === filters.year) &&
              (!filters.problem || item.problem === filters.problem),
          );
          change(keep ? { collection } : { collection, year: '', problem: '' });
        }}
      >
        <option value="">All examples</option>
        <option value="isl">IMO Shortlist</option>
        <option value="imo">IMO</option>
        <option value="other">Others</option>
      </select>
      <NumberFilters all={all} filters={filters} change={change} />
    </div>
  );
}
function numberLabel(collection: string, n: string) {
  if (collection === 'imo') return 'P' + n;
  if (collection === 'isl' || Number(n) > 6) return 'G' + n;
  return 'No. ' + n;
}

function NumberFilters({ filters, change, all }: ControlProps) {
  const collection = all.filter((e) => !filters.collection || e.collection === filters.collection);
  const years = Array.from(new Set(collection.map((e) => e.year).filter(Boolean)))
    .sort()
    .reverse();
  const numbers = Array.from(new Set(collection.map((e) => e.problem).filter(Boolean))).sort(
    (a, b) => Number(a) - Number(b),
  );
  return (
    <>
      <select
        aria-label="Year"
        value={filters.year}
        disabled={!years.length}
        onChange={(e) => {
          const year = e.target.value;
          change({
            year,
            problem: collection.some(
              (item) => (!year || item.year === year) && item.problem === filters.problem,
            )
              ? filters.problem
              : '',
          });
        }}
      >
        <option value="">Year</option>
        {years.map((y) => (
          <option key={y}>{y}</option>
        ))}
      </select>
      <select
        aria-label="Problem number"
        value={filters.problem}
        disabled={!numbers.length}
        onChange={(e) => {
          change({ problem: e.target.value });
        }}
      >
        <option value="">Number</option>
        {numbers.map((n) => (
          <option
            value={n}
            key={n}
            disabled={
              Boolean(filters.year) &&
              !collection.some((e) => e.year === filters.year && e.problem === n)
            }
          >
            {numberLabel(filters.collection, n)}
          </option>
        ))}
      </select>
    </>
  );
}

interface ResultsProps {
  readonly items: readonly Entry[];
  readonly current: number;
  readonly select: (i: number) => void;
  readonly open: (entry: Entry) => void;
}
function searchKeys({ items, current, select, open }: ResultsProps) {
  return (e: KeyboardEvent) => {
    const entry = items[current];
    if (!entry || e.nativeEvent.isComposing) return;
    if (e.key === 'Enter' && items.length === 1) {
      e.preventDefault();
      open(entry);
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      e.currentTarget.closest('dialog')?.querySelector<HTMLElement>('[role="listbox"]')?.focus();
      select(
        e.key === 'ArrowDown' ? Math.min(current + 1, items.length - 1) : Math.max(current - 1, 0),
      );
    }
  };
}
function Results({ items, current, select, open }: ResultsProps) {
  const list = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const box = list.current;
    const selected = box?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (!selected || !box) return;
    if (current === 0) box.scrollTop = 0;
    else selected.scrollIntoView({ block: 'nearest' });
  }, [current, items]);
  function move(e: KeyboardEvent) {
    const keys: Record<string, number> = {
      Home: 0,
      End: items.length - 1,
      ArrowDown: current + 1,
      ArrowUp: current - 1,
      PageDown: current + 5,
      PageUp: current - 5,
    };
    const next = keys[e.key];
    if (next !== undefined) {
      e.preventDefault();
      select(Math.min(items.length - 1, Math.max(0, next)));
    } else if (e.key === 'Enter' && items[current]) {
      e.preventDefault();
      open(items[current]);
    }
  }
  return (
    <div
      className="example-list"
      ref={list}
      role="listbox"
      aria-label="Matching examples"
      tabIndex={0}
      aria-activedescendant={items[current]?.id}
      onKeyDown={move}
    >
      {items.map((entry, i) => (
        <div
          role="option"
          id={entry.id}
          key={entry.id}
          aria-selected={i === current}
          onClick={() => {
            select(i);
            list.current?.focus({ preventScroll: true });
          }}
          onDoubleClick={() => {
            open(entry);
          }}
        >
          <strong>{entry.title}</strong>
          {entry.caption && <span>{entry.caption}</span>}
        </div>
      ))}
    </div>
  );
}

function Heading({ close }: { close: () => void }) {
  return (
    <div className="example-heading">
      <h2>Examples</h2>
      <CloseButton label="Close examples" onClick={close} />
    </div>
  );
}
interface SummaryProps {
  count: number;
  contest: boolean;
  reading: boolean;
  toggle: () => void;
  reset: () => void;
}
function Summary({ count, contest, reading, toggle, reset }: SummaryProps) {
  return (
    <div className="example-count">
      <span role="status">
        {count} {count === 1 ? 'example' : 'examples'}
      </span>
      <button type="button" className="btn-ghost" onClick={reset}>
        Clear filters
      </button>
      {contest && (
        <div className="segmented" role="group" aria-label="Preview">
          <button
            type="button"
            aria-pressed={!reading}
            onClick={() => {
              if (reading) toggle();
            }}
          >
            Diagram
          </button>
          <button
            type="button"
            aria-pressed={reading}
            onClick={() => {
              if (!reading) toggle();
            }}
          >
            Statement
          </button>
        </div>
      )}
    </div>
  );
}

function Footer({ entry, open }: { entry: Entry | undefined; open: (e: Entry) => void }) {
  return (
    <div className="example-footer">
      <span>{entry?.year ? 'The problem opens in Write-up.' : ''}</span>
      <button
        className="btn-primary"
        type="button"
        disabled={!entry}
        onClick={() => {
          if (entry) open(entry);
        }}
      >
        Open example
      </button>
    </div>
  );
}

function linked() {
  return typeof location !== 'undefined' && location.hash === '#shortlist';
}
const shortlist = { ...initial, collection: 'isl' };

/** The link opens a catalogue, leaving the student's autosaved work on the canvas. */
export function useExampleBrowser(onExample: (id: string) => void) {
  const [shown, setShown] = useState(linked);
  const [filters, setFilters] = useState(shortlist);
  const [current, select] = useState(0);
  useEffect(() => {
    const navigate = () => {
      if (linked()) {
        setFilters(shortlist);
        select(0);
        setShown(true);
      } else setShown(false);
    };
    window.addEventListener('hashchange', navigate);
    return () => {
      window.removeEventListener('hashchange', navigate);
    };
  }, []);
  function close() {
    setShown(false);
    if (linked()) history.replaceState(null, '', location.pathname + location.search);
  }
  function change(next: Partial<Filters>) {
    setFilters({ ...filters, ...next });
    select(0);
  }
  return {
    browse: () => {
      setShown(true);
    },
    dialog: (
      <ExampleBrowser
        shown={shown}
        close={close}
        onExample={onExample}
        current={current}
        select={select}
        filters={filters}
        change={change}
      />
    ),
  };
}
interface BrowserProps
  extends Pick<ControlProps, 'filters' | 'change'>, Pick<ResultsProps, 'current' | 'select'> {
  shown: boolean;
  close: () => void;
  onExample: (id: string) => void;
}

/** Keep the last selection while the workspace is open. Closed browsers do no parsing. */
function ExampleBrowser({
  shown,
  close,
  onExample,
  current,
  select,
  filters,
  change,
}: BrowserProps) {
  const all = useMemo(() => (shown ? catalogue() : []), [shown]);
  const [reading, setReading] = useState(false);
  const items = useMemo(() => browse(all, filters), [filters, all]);
  if (!shown) return null;
  const entry = items[current];
  function open(example: Entry) {
    // Close the native dialog and finish its focus restoration before focusing the canvas.
    flushSync(close);
    onExample(example.id);
  }
  const navigate = searchKeys({ items, current, select, open });
  return (
    <Modal title="Examples" className="example-browser" onClose={close}>
      <Heading close={close} />
      <Controls all={all} filters={filters} change={change} navigate={navigate} />
      <Summary
        count={items.length}
        contest={Boolean(entry?.year)}
        reading={reading}
        toggle={() => {
          setReading(!reading);
        }}
        reset={() => {
          change(initial);
        }}
      />
      {entry ? (
        <div className="example-body">
          <Results items={items} current={current} select={select} open={open} />
          {reading && entry.year ? (
            <Statement key={entry.id} entry={entry} />
          ) : (
            <Preview entry={entry} />
          )}
        </div>
      ) : (
        <div className="example-empty">
          No matches. Try a year, a topic or a code such as 2025 G1.
        </div>
      )}
      <Footer entry={entry} open={open} />
    </Modal>
  );
}
