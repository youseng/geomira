/** ADR-0114. A numbered entry becomes a statement only after its own local check. */
import { useCallback, useState, useSyncExternalStore } from 'react';
import { grouped } from '@geomira/discovery/text';
import { FactCard, type ResultProps } from './DiscoveryFacts';
import { inspectionPage, type Inspections, PAGE_SIZE } from './discovery-inspection';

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
