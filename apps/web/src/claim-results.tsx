import { useEffect, useRef, useState } from 'react';
import type { Document } from '@geomira/kernel/document';
import type { Registry } from '@geomira/kernel/registry';
import type { ClaimValue } from '@geomira/claims/eval-claim';
import { printClaim } from '@geomira/lang/print-claim';
import { MathText } from './MathText';
import { ClaimAnnouncements } from './claim-announcements';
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

export function ClaimFeedback({ doc, registry }: { doc: Document; registry: Registry }) {
  const [visible, setVisible] = useState<ReadonlyMap<number, ClaimValue>>(new Map());
  const [history] = useState(() => new ClaimAnnouncements(doc.claims, setVisible));
  const latest = useRef(doc);
  const runner = useRef<ReturnType<typeof judge> | null>(null);
  const enabled = doc.claims.length > 0;
  useEffect(() => {
    if (!enabled) return;
    const job = judge(registry, (r) => {
      if (r.doc === latest.current) history.accept(r.doc.claims, r.values);
      else history.seed(r.doc.claims, r.values);
    });
    runner.current = job;
    return () => {
      job.close();
      runner.current = null;
    };
  }, [enabled, registry, history]);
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
            <strong data-result={result.value}>
              {{ true: 'True', false: 'False', undefined: 'Undefined' }[result.value]}
            </strong>
          </span>
        );
      })}
    </div>
  );
}
