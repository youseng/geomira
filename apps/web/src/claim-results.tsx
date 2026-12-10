import { useEffect, useMemo, useRef, useState } from 'react';
import type { Document } from '@geomira/kernel/document';
import type { Registry } from '@geomira/kernel/registry';
import type { ClaimValue } from '@geomira/claims/eval-claim';
import { printClaim } from '@geomira/lang/print-claim';
import { MathText } from './MathText';
import { currentClaims } from './claim-current';
import CurrentWorker from './worker/current-figure.ts?worker&inline';

type Results = Map<number, ClaimValue>;
interface Judged {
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

function useCurrentResults(doc: Document, registry: Registry) {
  const [result, setResult] = useState<Judged | null>(null);
  const runner = useRef<ReturnType<typeof judge> | null>(null);
  useEffect(() => {
    const job = judge(registry, setResult);
    runner.current = job;
    return () => {
      job.close();
      runner.current = null;
    };
  }, [registry]);
  useEffect(() => {
    runner.current?.submit(doc);
  }, [doc, registry]);
  return result?.doc === doc ? result.values : undefined;
}

export function ClaimResults({
  doc,
  registry,
  onOpen,
}: {
  doc: Document;
  registry: Registry;
  onOpen: (() => void) | undefined;
}) {
  const results = useCurrentResults(doc, registry);
  const statements = useMemo(
    () => doc.claims.map((c) => ({ id: c.id, text: printClaim(doc, c.kind, c.args) })),
    [doc],
  );
  return (
    <div
      className="claim-strip"
      role={onOpen ? 'group' : undefined}
      aria-label={onOpen ? 'Live claim badges' : undefined}
    >
      <ul className="claim-results" aria-label="Claims in this figure">
        {statements.map((c) => {
          const badge = results?.get(c.id);
          const status = badge?.value ?? 'checking';
          const reason = badge?.value === 'undefined' ? badge.reason : badge?.rung;
          const content = (
            <>
              <MathText text={c.text} />
              <strong data-result={status}>
                {
                  { true: 'True', false: 'False', undefined: 'Undefined', checking: 'Checking…' }[
                    status
                  ]
                }
              </strong>
            </>
          );
          return (
            <li key={c.id} title={reason}>
              {onOpen ? (
                <button
                  type="button"
                  className={`chip-${status}`}
                  aria-label={c.text}
                  onClick={onOpen}
                >
                  {content}
                </button>
              ) : (
                content
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
