import type { ReactNode } from 'react';
import type { Scene } from '@geomira/scene/types';
import type { FrameTimes } from './bench';
import { OriginalDownload } from './OriginalDownload';
import type { Notice } from './store';

/** The claim's statement without the `claim` keyword (the chip and the card show it as math). */
export function claimStatement(text: string): string {
  return text.replace(/^claim\s+/u, '');
}

/**
 * A refusal, an error or information about the figure, until dismissed or answered, or until its
 * time is up (FloatingNotice, ADR-0091).
 */
export function NoticeLine({
  notice,
  onClose,
  action,
}: {
  notice: Notice | null;
  onClose: () => void;
  action?: ReactNode;
}) {
  if (notice === null) return null;
  return (
    <div className={`notice notice-${notice.tone}`} role="status">
      <div className="notice-text">
        {notice.text}
        {notice.originalText !== undefined && <OriginalDownload text={notice.originalText} />}
        {(notice.diagnostics ?? []).map((d) => (
          <div key={`${String(d.line)}:${String(d.column)}`}>
            Line {d.line}, column {d.column}: {d.message}. {d.hint}
          </div>
        ))}
      </div>
      {action}
      <button type="button" className="small-tb tb" onClick={onClose}>
        Dismiss
      </button>
    </div>
  );
}

/** Developer readouts (Settings or ?dev=1): object counts and the frame-time measurement. */
export function DevBox(p: {
  readonly scene: Scene;
  /** Curves not drawable at the current zoom (ADR-0023). */
  readonly undrawable: number;
  readonly stats: boolean;
  readonly times: FrameTimes | null;
}) {
  const { scene, undrawable, stats, times } = p;
  if (!stats && times === null) return null;
  return (
    <div className="devbox">
      {stats && (
        <p data-testid="object-counts">
          {scene.primitives.length} drawn · {scene.unavailable.length} undefined · {undrawable} not
          drawable at this zoom
        </p>
      )}
      {times !== null && (
        <output data-testid="frame-times" data-json={JSON.stringify(times)}>
          {times.objects} objects: drag frame median {times.drag.median.toFixed(2)} ms (p95{' '}
          {times.drag.p95.toFixed(2)}); pan frame median {times.pan.median.toFixed(2)} ms
        </output>
      )}
    </div>
  );
}

/** The stage: the canvas and what floats on it. */
export function Stage({ children }: { children: ReactNode }) {
  return <main className="stage">{children}</main>;
}
