import { useEffect, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { flushSync } from 'react-dom';
import { useArchivePending } from './ArchivePending';
import { CONSTRUCTIONS, previewOf } from './construction-variants';
import { ExampleHeading } from './LessonNavigation';
import { ExampleFooter, Preview, Statement } from './ExamplePreview';
import {
  catalogue,
  browse,
  collectionChange,
  inCollection,
  lessonCollection,
  searchChange,
  type Entry,
  type Filters,
} from './example-index';
import { exampleLink, initial, shortlist } from './example-links';
import { collections } from './regional-examples';
import { usePresent } from './present/Host';
import { Modal } from './Modal';
import './example-browser.css';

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
        placeholder={
          lessonCollection(filters.collection)
            ? 'Lesson topic or code (IMO 2025 P2)'
            : 'Topic or code (IGO 2025 E1)'
        }
        onKeyDown={navigate}
        onChange={(e) => {
          change(searchChange(e.target.value, filters));
        }}
      />
      <select
        aria-label="Collection"
        value={lessonCollection(filters.collection) ? 'lesson' : filters.collection}
        onChange={(e) => {
          change(collectionChange(e.target.value, filters, all));
        }}
      >
        <option value="">All examples</option>
        <option value="isl">IMO Shortlist</option>
        <option value="imo">IMO</option>
        {collections.map(([id, label]) => (
          <option key={id} value={id}>
            {label}
          </option>
        ))}
        <option value="lesson">Lessons</option>
        <option value="other">Others</option>
      </select>
      <NumberFilters all={all} filters={filters} change={change} />
    </div>
  );
}
function numberLabel(collection: string, n: string) {
  if (!collection || collection === 'lesson') return 'No. ' + n;
  if (collection === 'isl' || collection === 'lesson-isl') return 'G' + n;
  const paper = collection.replace(/^lesson-/u, '');
  if (paper === 'igo-a') return 'A' + n;
  if (paper === 'igo-i') return 'I' + n;
  if (paper === 'igo-e') return 'E' + n;
  return 'P' + n;
}

function NumberFilters({ filters, change, all }: ControlProps) {
  const collection = all.filter((e) => inCollection(e, filters.collection));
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
          data-collection={entry.collection}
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

function linked() {
  return typeof location === 'undefined' ? undefined : exampleLink(location.hash);
}

/** The link opens a catalogue, leaving the student's autosaved work on the canvas. */
export function useExampleBrowser(onExample: (id: string) => void) {
  const [shown, setShown] = useState(() => Boolean(linked()));
  const [filters, setFilters] = useState(() => linked() ?? shortlist);
  const [current, select] = useState(0);
  useEffect(() => {
    const navigate = () => {
      const destination = linked();
      if (destination) {
        setFilters(destination);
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

function useCatalogue(shown: boolean, filters: Filters, current: number) {
  const all = useMemo(() => (shown ? catalogue() : []), [shown]);
  const items = useMemo(() => browse(all, filters), [filters, all]);
  const entry = items[current];
  const [choice, choose] = useState('');
  useLayoutEffect(() => {
    choose('');
  }, [entry]);
  const options = CONSTRUCTIONS.filter((v) => v.problem === entry?.id);
  const selected = options.find((v) => v.id === choice);
  const preview = entry && previewOf(entry, selected);
  return { all, items, entry, options, selected, preview, choice, choose };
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
  const [reading, setReading] = useState(false);
  const hold = usePresent()?.hold;
  useLayoutEffect(() => (shown ? hold?.() : undefined), [shown, hold]);
  const pending = useArchivePending(shown, close);
  const { all, items, entry, selected, preview, ...picker } = useCatalogue(
    shown && !pending,
    filters,
    current,
  );
  if (pending) return pending;
  if (!shown) return null;
  function open(example: Entry) {
    // Close the native dialog and finish its focus restoration before focusing the canvas.
    flushSync(close);
    onExample(selected?.problem === example.id ? selected.id : example.id);
  }
  const navigate = searchKeys({ items, current, select, open });
  return (
    <Modal title="Examples" className="example-browser" onClose={close}>
      <ExampleHeading close={close} entry={entry} filters={filters} all={all} change={change} />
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
      {preview ? (
        <div className="example-body" data-single={items.length === 1}>
          <Results items={items} current={current} select={select} open={open} />
          {reading && preview.year ? (
            <Statement key={preview.id} entry={preview} />
          ) : (
            <Preview entry={preview} />
          )}
        </div>
      ) : (
        <div className="example-empty">
          No matches. Try a year, a topic or a code such as 2025 G1.
        </div>
      )}
      <ExampleFooter entry={entry} open={open} close={close} {...picker} />
    </Modal>
  );
}
