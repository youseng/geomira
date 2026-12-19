import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import type { HuntResult, Position } from '@geomira/discovery/hunt';
import { grouped } from '@geomira/discovery/text';
import type { FindResult } from '@geomira/discovery/types';
import type { Document } from '@geomira/kernel/document';
import { print } from '@geomira/lang/print';
import { assertNever } from '@geomira/num/assert';
import type { DoneRun, JobRun } from '../discovery-runs';
import { openPosition, viewPosition } from '../discovery-actions';
import { MathText } from '../MathText';
import { FactCard, factText, type DiscoveryProps } from './DiscoveryFacts';

/** The progress line of a running job, or its end when cancelled or failed. */
function RunState<R>({ run, label }: { run: JobRun<R>; label: string }) {
  switch (run.status) {
    case 'running':
      return (
        <p className="run running" role="status">
          {label}: {run.phase} <progress aria-label={label} max={run.total} value={run.done} />
        </p>
      );
    case 'cancelled':
      return run.stale ? (
        <p className="stale-note" role="status">
          {label} stopped because the figure changed.
        </p>
      ) : (
        <p className="run muted" role="status">
          {label}: canceled
        </p>
      );
    case 'failed':
      return (
        <p className="run tone-error" role="alert">
          {label}: could not run ({run.message})
        </p>
      );
    case 'done':
      return (
        <p className="sr-only" role="status">
          {label} complete.
        </p>
      );
    default:
      return assertNever(run, 'run');
  }
}

function StaleNote({ onRerun, label }: { onRerun: () => void; label: string }) {
  return (
    <p className="stale-note">
      These results are for an earlier version of the figure.{' '}
      <button type="button" onClick={onRerun}>
        {label}
      </button>
    </p>
  );
}

/** The palette and search focus the same button throughout a job. Keep Tab next to Cancel. */
function SearchButtons({
  job,
  running,
  start,
  cancel,
}: {
  job: 'find' | 'hunt';
  running: boolean;
  start: () => void;
  cancel: () => void;
}) {
  const button = useRef<HTMLButtonElement>(null);
  return (
    <div className="claim-actions">
      <button
        type="button"
        ref={button}
        data-discovery-start={job}
        aria-disabled={running}
        onClick={() => {
          if (!running) start();
        }}
      >
        {job === 'find' ? 'What is special?' : 'Special positions'}
      </button>
      {running && (
        <button
          type="button"
          onClick={() => {
            button.current?.focus();
            cancel();
          }}
        >
          Cancel
        </button>
      )}
    </div>
  );
}

/** "What is special?" (ADR-0035 decision 16): the facts found, the hidden ones, the caps. */
function FindBlock(props: DiscoveryProps & { run: JobRun<FindResult> | undefined }) {
  const { store, discovery, run } = props;
  const running = run?.status === 'running';
  const start = () => {
    discovery.find(store.current().doc);
  };
  return (
    <div className="discovery-find">
      <SearchButtons
        job="find"
        running={running}
        start={start}
        cancel={() => {
          if (running) discovery.cancelFind(run.request);
        }}
      />
      {run !== undefined && <RunState run={run} label="Search" />}
      {run?.status === 'done' && <FindResultView {...props} run={run} onRerun={start} />}
    </div>
  );
}

function FindResultView(
  props: DiscoveryProps & {
    run: DoneRun<FindResult>;
    onRerun: () => void;
  },
) {
  const { state, discovery, run, onRerun } = props;
  const r = run.result;
  const fresh = discovery.fresh(run, state.doc);
  useEffect(
    () => () => {
      discovery.highlight([], run.request);
    },
    [discovery, run],
  );
  return (
    <>
      {!fresh && <StaleNote onRerun={onRerun} label="Search again" />}
      {r.facts.length === 0 ? (
        <p className="empty">No fact beyond the construction was confirmed.</p>
      ) : (
        <ul className="fact-list" aria-label="Facts">
          {r.facts.map((f) => (
            <FactCard key={f.key} {...props} fact={f} fresh={fresh} />
          ))}
        </ul>
      )}
      <ConstructionFacts doc={run.doc} construction={r.construction} />
      {r.unconfirmed.length > 0 && (
        <p className="muted">
          {grouped(r.unconfirmed.length)} screened facts were not confirmed by the local test and
          are not reported.
        </p>
      )}
      <ul className="caps" aria-label="Caps">
        {r.caps.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
      <p className="seed muted">seed {String(r.seed)}</p>
    </>
  );
}

/**
 * The hidden construction facts: the count, and the list only once opened (up to 200 math
 * lines would otherwise be rendered with every result, in one task of the page).
 */
function ConstructionFacts({
  doc,
  construction,
}: {
  doc: Document;
  construction: FindResult['construction'];
}) {
  const [open, setOpen] = useState(false);
  return (
    <details
      className="construction-facts"
      onToggle={(e) => {
        setOpen(e.currentTarget.open);
      }}
    >
      <summary>{grouped(construction.count)} construction facts hidden</summary>
      {open && (
        <ul>
          {construction.shown.map((f) => (
            <li key={f.key}>
              <MathText text={factText(doc, f)} />
            </li>
          ))}
        </ul>
      )}
      {open && construction.count > construction.shown.length && (
        <p className="muted">The first {grouped(construction.shown.length)} are shown.</p>
      )}
    </details>
  );
}

/** The moved input's line in the position's text ("A = (1.5, 2)"). */
function movedLine(p: Position): string {
  const name = p.doc.objects.find((o) => o.id === p.object)?.name;
  const line = print(p.doc)
    .split('\n')
    .find((l) => name !== undefined && l.startsWith(`${name} =`));
  return line ?? `${name ?? '?'} moves`;
}

function PositionCard(
  props: DiscoveryProps & { p: Position; index: number; fresh: boolean; run: DoneRun<HuntResult> },
) {
  const { p, index, fresh } = props;
  const text = useMemo(() => movedLine(p), [p]);
  return (
    <li className="card position" data-position={index}>
      <div className="card-head">
        <MathText text={text} />
      </div>
      <ul className="new-facts" aria-label="New facts">
        {p.facts.map((f) => (
          <li key={f.key}>
            <MathText text={factText(p.doc, f)} />
          </li>
        ))}
      </ul>
      <p className="muted">holds there ({p.rung})</p>
      <div className="claim-actions">
        <button
          type="button"
          disabled={!fresh}
          onClick={() => {
            viewPosition(props, p);
          }}
        >
          View
        </button>
        <button
          type="button"
          disabled={!fresh}
          onClick={() => {
            openPosition(props, p);
          }}
        >
          Open as new figure
        </button>
      </div>
    </li>
  );
}

/** "Special positions" (ADR-0035 decision 13): where the free inputs make new facts true. */
function HuntBlock(props: DiscoveryProps & { run: JobRun<HuntResult> | undefined }) {
  const { state, discovery, run } = props;
  const running = run?.status === 'running';
  const start = () => {
    discovery.hunt(props.store.current().doc);
  };
  const done = run?.status === 'done' ? run : null;
  const fresh = done !== null && discovery.fresh(done, state.doc);
  return (
    <div className="discovery-hunt">
      <SearchButtons
        job="hunt"
        running={running}
        start={start}
        cancel={() => {
          if (running) discovery.cancelHunt(run.request);
        }}
      />
      {run !== undefined && <RunState run={run} label="Special positions" />}
      {done !== null && (
        <>
          {!fresh && <StaleNote onRerun={start} label="Search again" />}
          {done.result.positions.length === 0 ? (
            <p className="empty">No special position found.</p>
          ) : (
            <ul className="position-list" aria-label="Positions">
              {done.result.positions.map((p, i) => (
                <PositionCard
                  key={p.target.key}
                  {...props}
                  run={done}
                  p={p}
                  index={i}
                  fresh={fresh}
                />
              ))}
            </ul>
          )}
          <p className="muted">{huntSummary(done.result)}</p>
        </>
      )}
    </div>
  );
}

function huntSummary(r: HuntResult): string {
  const s = r.skipped;
  const parts = [
    `solved for ${grouped(r.targets)} of ${grouped(r.falseCandidates)} near facts`,
    `skipped ${grouped(s.hypotheses)} contradicting the hypotheses`,
    `${grouped(s.degenerate)} degenerate (treated as undefined)`,
    `${grouped(s.repeated)} repeated`,
  ];
  if (r.stopped) parts.push('stopped at the time budget');
  return `${parts.join('; ')}; seed ${String(r.seed)}.`;
}

/** Discovery in the Claims panel (ADR-0035 decision 16). */
export function DiscoverySection(props: DiscoveryProps) {
  const { discovery } = props;
  const snap = useSyncExternalStore(
    discovery.subscribe,
    discovery.getSnapshot,
    discovery.getSnapshot,
  );
  return (
    <section className="discovery" aria-label="Discovery">
      <h3 className="sec">Discovery</h3>
      <FindBlock {...props} run={snap.find} />
      <HuntBlock {...props} run={snap.hunt} />
    </section>
  );
}
