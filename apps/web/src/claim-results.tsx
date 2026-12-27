import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type { Document } from '@geomira/kernel/document';
import type { Registry } from '@geomira/kernel/registry';
import type { ClaimValue } from '@geomira/claims/eval-claim';
import { printClaim } from '@geomira/lang/print-claim';
import { MathText } from './MathText';
import { DraftReadout } from './discovery-readout';
import { ClaimAnnouncements } from './claim-announcements';
import { withPlacement, type PlacementIssue } from './contest-placement';
import { rawClaims } from './raw-claims';
import CurrentWorker from './worker/current-figure.ts?worker&inline';

type Results = Map<number, ClaimValue>;
export interface Judged {
  doc: Document;
  values: Results;
}

/** At most one figure in flight and one latest pending figure, even during a long drag. */
function judge(registry: Registry, receive: (r: Judged) => void) {
  let worker: Worker | null = null;
  type Frame = { doc: Document; issue: PlacementIssue | undefined };
  let active: Frame | undefined, pending: Frame | undefined;
  let timer: ReturnType<typeof setTimeout> | undefined;
  function finish(values: Results) {
    if (active) receive({ doc: active.doc, values: withPlacement(values, active.issue) });
    active = undefined;
    next();
  }
  function fallback() {
    const doc = active?.doc;
    worker?.terminate();
    worker = null;
    if (doc)
      timer = setTimeout(() => {
        finish(rawClaims(doc, registry));
      }, 0);
  }
  function next() {
    if (active || !pending) return;
    active = pending;
    pending = undefined;
    if (worker) {
      try {
        worker.postMessage(active.doc);
      } catch {
        fallback();
      }
    } else fallback();
  }
  try {
    worker = new CurrentWorker({ name: 'geomira-current-figure' });
    worker.onmessage = (e: MessageEvent<Results>) => {
      finish(e.data);
    };
    worker.onerror = fallback;
    worker.onmessageerror = fallback;
  } catch {
    worker = null;
  }
  return {
    submit(doc: Document, issue: PlacementIssue | undefined) {
      pending = { doc, issue };
      next();
    },
    close() {
      clearTimeout(timer);
      worker?.terminate();
      pending = undefined;
      active = undefined;
    },
  };
}

const verdict = { true: 'True', false: 'False', undefined: 'Undefined' };

interface ClaimProps {
  doc: Document;
  registry: Registry;
}

interface NoticeProps extends ClaimProps {
  readonly issue: PlacementIssue | undefined;
  /** The verdicts of the figure on screen, or none. */
  readonly publish: (r?: Judged) => void;
  /** Every finished judgement, also one a drag has passed already (the marks' colours). */
  readonly onJudged: (r: Judged) => void;
}

function Notices({ doc, registry, issue, publish, onJudged }: NoticeProps) {
  const [visible, setVisible] = useState<ReadonlyMap<number, ClaimValue>>(new Map());
  const [history] = useState(() => new ClaimAnnouncements(doc.claims, setVisible));
  const latest = useRef({ doc, claims: doc.claims });
  const runner = useRef<ReturnType<typeof judge> | null>(null);
  const enabled = doc.claims.length > 0;
  useEffect(() => {
    if (!enabled) {
      publish();
      return;
    }
    const job = judge(registry, (r) => {
      onJudged(r);
      if (r.doc === latest.current.doc) {
        publish(r);
        history.accept(latest.current.claims, r.values);
      } else history.seed(r.doc.claims, r.values);
    });
    runner.current = job;
    return () => {
      job.close();
      runner.current = null;
    };
  }, [enabled, registry, history, publish, onJudged]);
  useEffect(() => {
    // The persistent warning announces a broken premise. Do not queue a
    // transient “Undefined” to appear just as the user snaps back.
    const claims = issue ? doc.claims.filter((c) => !issue.goals.has(c.id)) : doc.claims;
    latest.current = { doc, claims };
    history.follow(claims);
    runner.current?.submit(doc, issue);
  }, [doc, registry, history, issue]);
  useEffect(() => {
    return () => {
      history.close();
    };
  }, [history]);
  return (
    <div className="claim-notices" role="status" aria-label="Claim results" aria-atomic="false">
      {doc.claims.map((claim) => {
        const result = visible.get(claim.id);
        if (!result || issue?.goals.has(claim.id)) return null;
        return (
          <span key={claim.id}>
            <MathText text={printClaim(doc, claim.kind, claim.args)} />
            <strong data-result={result.value}>{verdict[result.value]}</strong>
          </span>
        );
      })}
    </div>
  );
}

const Current = createContext<{
  doc: Document;
  values: Results | undefined;
  issue: PlacementIssue | undefined;
} | null>(null);

/** One evaluator supplies both views. Only the announcements reset when a file opens. */
export function ClaimFeedback({
  doc,
  registry,
  issue,
  openCount,
  onJudged,
  children,
}: ClaimProps &
  Pick<NoticeProps, 'onJudged' | 'issue'> & { openCount: number; children: ReactNode }) {
  const [result, publish] = useState<Judged>();
  const draft = useContext(DraftReadout);
  const values = result?.doc === doc ? result.values : undefined;
  const current = useMemo(
    () => (doc.claims.length ? { doc, values, issue } : null),
    [doc, values, issue],
  );
  return (
    <>
      <Notices
        key={String(openCount) + '/' + (draft?.label ?? '')}
        {...{ doc, registry, issue, publish, onJudged }}
      />
      <Current.Provider value={current}>{children}</Current.Provider>
    </>
  );
}

/** Keep this small part of Objects live during a drag without rebuilding the object rows. */
export function ClaimList({ children }: { children?: ReactNode }) {
  const current = useContext(Current);
  const draft = useContext(DraftReadout);
  if (!current && !children) return null;
  return (
    <section className="object-group" aria-label="Claims">
      <div className="object-claims">
        <header>
          <h3>Claims</h3>
          {current && <span>{draft ? 'In this draft' : 'In this figure'}</span>}
        </header>
        {current && (
          <ul>
            {current.doc.claims.map((claim) => {
              const result = current.values?.get(claim.id);
              const paused = current.issue?.goals.has(claim.id) ? current.issue : undefined;
              return (
                <li key={claim.id}>
                  <MathText text={printClaim(current.doc, claim.kind, claim.args)} />
                  <strong data-result={result?.value}>
                    {paused?.reason ?? (result ? verdict[result.value] : 'Checking…')}
                  </strong>
                  {paused ? (
                    <small>{paused.detail}</small>
                  ) : (
                    result?.value === 'undefined' && <small>{result.reason}</small>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
      {children}
    </section>
  );
}
