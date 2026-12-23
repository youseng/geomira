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
import { ClaimAnnouncements } from './claim-announcements';
import { currentClaims } from './claim-current';
import CurrentWorker from './worker/current-figure.ts?worker&inline';

type Results = Map<number, ClaimValue>;
export interface Judged {
  doc: Document;
  values: Results;
}

/** At most one figure in flight and one latest pending figure, even during a long drag. */
function judge(registry: Registry, receive: (r: Judged) => void) {
  let worker: Worker | null = null;
  let active: Document | undefined, pending: Document | undefined;
  let timer: ReturnType<typeof setTimeout> | undefined;
  function finish(values: Results) {
    if (active) receive({ doc: active, values });
    active = undefined;
    next();
  }
  function fallback() {
    const doc = active;
    worker?.terminate();
    worker = null;
    if (doc)
      timer = setTimeout(() => {
        finish(currentClaims(doc, registry));
      }, 0);
  }
  function next() {
    if (active || !pending) return;
    active = pending;
    pending = undefined;
    if (worker) {
      try {
        worker.postMessage(active);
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
    submit(doc: Document) {
      pending = doc;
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
  /** The verdicts of the figure on screen, or none. */
  readonly publish: (r?: Judged) => void;
  /** Every finished judgement, also one a drag has passed already (the marks' colours). */
  readonly onJudged: (r: Judged) => void;
}

function Notices({ doc, registry, publish, onJudged }: NoticeProps) {
  const [visible, setVisible] = useState<ReadonlyMap<number, ClaimValue>>(new Map());
  const [history] = useState(() => new ClaimAnnouncements(doc.claims, setVisible));
  const latest = useRef(doc);
  const runner = useRef<ReturnType<typeof judge> | null>(null);
  const enabled = doc.claims.length > 0;
  useEffect(() => {
    if (!enabled) {
      publish();
      return;
    }
    const job = judge(registry, (r) => {
      onJudged(r);
      if (r.doc === latest.current) {
        publish(r);
        history.accept(r.doc.claims, r.values);
      } else history.seed(r.doc.claims, r.values);
    });
    runner.current = job;
    return () => {
      job.close();
      runner.current = null;
    };
  }, [enabled, registry, history, publish, onJudged]);
  useEffect(() => {
    latest.current = doc;
    history.follow(doc.claims);
    runner.current?.submit(doc);
  }, [doc, registry, history]);
  useEffect(() => {
    return () => {
      history.close();
    };
  }, [history]);
  return (
    <div className="claim-notices" role="status" aria-label="Claim results" aria-atomic="false">
      {doc.claims.map((claim) => {
        const result = visible.get(claim.id);
        if (!result) return null;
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

const Current = createContext<{ doc: Document; values: Results | undefined } | null>(null);

/** One evaluator supplies both views. Only the announcements reset when a file opens. */
export function ClaimFeedback({
  doc,
  registry,
  openCount,
  onJudged,
  children,
}: ClaimProps & Pick<NoticeProps, 'onJudged'> & { openCount: number; children: ReactNode }) {
  const [result, publish] = useState<Judged>();
  const values = result?.doc === doc ? result.values : undefined;
  const current = useMemo(() => (doc.claims.length ? { doc, values } : null), [doc, values]);
  return (
    <>
      <Notices key={openCount} {...{ doc, registry, publish, onJudged }} />
      <Current.Provider value={current}>{children}</Current.Provider>
    </>
  );
}

/** Keep this small part of Objects live during a drag without rebuilding the object rows. */
export function ClaimList({ children }: { children?: ReactNode }) {
  const current = useContext(Current);
  if (!current && !children) return null;
  return (
    <section className="object-group" aria-label="Claims">
      <div className="object-claims">
        <header>
          <h3>Claims</h3>
          {current && <span>In this figure</span>}
        </header>
        {current && (
          <ul>
            {current.doc.claims.map((claim) => {
              const result = current.values?.get(claim.id);
              return (
                <li key={claim.id}>
                  <MathText text={printClaim(current.doc, claim.kind, claim.args)} />
                  <strong data-result={result?.value}>
                    {result ? verdict[result.value] : 'Checking…'}
                  </strong>
                  {result?.value === 'undefined' && <small>{result.reason}</small>}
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
