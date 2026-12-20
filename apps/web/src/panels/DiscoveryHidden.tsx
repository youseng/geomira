/** ADR-0114. A numbered entry becomes a statement only after its own local check. */
import { useCallback, useState, useSyncExternalStore } from 'react';
import { grouped } from '@geomira/discovery/text';
import { FactCard, type ResultProps } from './DiscoveryFacts';
import { filterHidden, RELATIONS } from './hidden-filter';
import { inspectionPage, Inspections, PAGE_SIZE } from './discovery-inspection';

interface HiddenProps extends ResultProps {
  readonly book: Inspections;
  readonly construction?: boolean;
}

interface PageProps {
  readonly page: number;
  readonly pages: number;
  readonly change: (page: number) => void;
  readonly fresh: boolean;
}

/** Direct page access also works for a list of thousands of entries. */
function Pages({ page, pages, change, fresh }: PageProps) {
  const [draft, setDraft] = useState<string>();
  const go = (to: number) => {
    setDraft(undefined);
    if (fresh && Number.isInteger(to) && to >= 0 && to < pages) change(to);
  };
  return (
    <form
      className="inspection-pages"
      onSubmit={(e) => {
        e.preventDefault();
        go(Number(draft) - 1);
      }}
    >
      <button
        type="button"
        disabled={!fresh}
        aria-disabled={page === 0}
        onClick={() => {
          go(page - 1);
        }}
      >
        Previous
      </button>
      <label>
        Page{' '}
        <input
          type="number"
          min={1}
          max={pages}
          value={draft ?? String(page + 1)}
          disabled={!fresh}
          onChange={(e) => {
            setDraft(e.currentTarget.value);
          }}
        />{' '}
        of {grouped(pages)}
      </label>
      <button type="submit" disabled={!fresh || draft === undefined}>
        Go
      </button>
      <button
        type="button"
        disabled={!fresh}
        aria-disabled={page + 1 === pages}
        onClick={() => {
          go(page + 1);
        }}
      >
        Next
      </button>
    </form>
  );
}

function CheckedPage({ book, page, ...props }: HiddenProps & { page: number }) {
  const watch = useCallback(
    (redraw: () => void) => (props.fresh ? book.start(page, redraw) : () => undefined),
    [book, page, props.fresh],
  );
  useSyncExternalStore(watch, book.snapshot, book.snapshot);
  const entries = inspectionPage(book.count, page);
  const pending = entries.filter((i) => !book.read(i)).length;
  return (
    <>
      <p className="inspection-status" role="status">
        Entries {grouped(page * PAGE_SIZE + 1)}–{grouped(page * PAGE_SIZE + entries.length)} of{' '}
        {grouped(book.count)}
        {pending > 0 && (props.fresh ? ' · Checking locally…' : ' · Search again to check more.')}
      </p>
      <ol className="inspection-list" start={page * PAGE_SIZE + 1}>
        {entries.map((index) => {
          const answer = book.read(index);
          if (!answer) return null;
          if ('reason' in answer)
            return (
              <li key={index} value={index + 1} className="inspection-failure">
                Entry {grouped(index + 1)} was not confirmed ({answer.reason}).
              </li>
            );
          return <FactCard key={index} {...props} fact={answer} />;
        })}
      </ol>
    </>
  );
}

/** Unmounting an open page unsubscribes it immediately. Completed checks stay with the run. */
export function HiddenFacts({ construction, book, ...props }: HiddenProps) {
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(0);
  const { count } = book;
  const pages = Math.ceil(count / PAGE_SIZE);
  const label = construction
    ? count === 1
      ? 'construction fact hidden'
      : 'construction facts hidden'
    : count === 1
      ? 'consequence'
      : 'consequences';
  if (!count) return null;
  return (
    <details
      className={construction ? 'construction-facts' : 'consequences'}
      onToggle={(e) => {
        if (e.currentTarget === e.target) setOpen(e.currentTarget.open);
      }}
    >
      <summary>
        {grouped(count)} {label}
      </summary>
      {open && (
        <>
          {pages > 1 && <Pages page={page} pages={pages} change={setPage} fresh={props.fresh} />}
          <CheckedPage {...props} book={book} page={page} />
        </>
      )}
    </details>
  );
}

interface Selection {
  readonly run: ResultProps['run'];
  readonly book: Inspections;
  readonly message: string;
}

function FilterFields({ fresh }: { fresh: boolean }) {
  return (
    <>
      <label>
        Object names
        <input
          type="search"
          autoComplete="off"
          spellCheck={false}
          autoCapitalize="none"
          name="objects"
          placeholder="A, B, P"
          disabled={!fresh}
        />
      </label>
      <label>
        Relation
        <select name="relation" disabled={!fresh}>
          <option value="">Any relation</option>
          {RELATIONS.map(([label, value]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>
      <button type="submit" disabled={!fresh}>
        Filter
      </button>
    </>
  );
}

function FilterForm(props: ResultProps) {
  const [selection, select] = useState<Selection>();
  const [page, setPage] = useState(0);
  const result = selection?.run === props.run ? selection : undefined;
  const pages = Math.ceil((result?.book.count ?? 0) / PAGE_SIZE);
  const submit = (data: FormData) => {
    if (!props.fresh || !props.discovery.fresh(props.run, props.store.current().doc)) return;
    const names = data.get('objects'),
      relation = data.get('relation');
    if (typeof names !== 'string' || typeof relation !== 'string') return;
    const { rows, error } = filterHidden(props.run, names, relation);
    select({
      run: props.run,
      book: new Inspections(props, rows),
      message: error ?? 'No matching entries.',
    });
    setPage(0);
  };
  return (
    <>
      <form
        className="hidden-query"
        aria-label="Filter hidden entries"
        onChange={() => {
          select(undefined);
        }}
        onSubmit={(e) => {
          e.preventDefault();
          submit(new FormData(e.currentTarget));
        }}
      >
        <FilterFields fresh={props.fresh} />
      </form>
      {result &&
        (pages === 0 ? (
          <p role="status" className="inspection-status">
            {result.message}
          </p>
        ) : (
          <>
            {pages > 1 && <Pages page={page} pages={pages} change={setPage} fresh={props.fresh} />}
            <CheckedPage {...props} book={result.book} page={page} />
          </>
        ))}
    </>
  );
}

/** Selecting a page checks just those entries, using their original location and run. */
export function HiddenFilter(props: ResultProps) {
  const [open, setOpen] = useState(false);
  return (
    <details
      className="inspection-filter"
      onToggle={(e) => {
        if (e.currentTarget === e.target) setOpen(e.currentTarget.open);
      }}
    >
      <summary>Filter hidden entries</summary>
      {open && (
        <>
          <p className="inspection-status">
            Match all listed names exactly. Separate them with spaces or commas.
          </p>
          <FilterForm {...props} />
        </>
      )}
    </details>
  );
}
