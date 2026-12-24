import { useState } from 'react';
import { Modal } from './Modal';

/** Copies text to the clipboard when the browser allows it; the text stays selectable anyway. */
function copy(text: string, done: (ok: boolean) => void): void {
  if (typeof navigator.clipboard === 'undefined') {
    done(false);
    return;
  }
  navigator.clipboard.writeText(text).then(
    () => {
      done(true);
    },
    () => {
      done(false);
    },
  );
}

export function CopyButton({ text, label }: { text: string; label: string }) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');
  return (
    <button
      type="button"
      onClick={() => {
        copy(text, (ok) => {
          setState(ok ? 'copied' : 'failed');
        });
      }}
    >
      {state === 'copied'
        ? 'Copied'
        : state === 'failed'
          ? `${label} (select the text and copy it)`
          : label}
    </button>
  );
}

export function DebugReportDialog({
  text,
  onClose,
}: {
  readonly text: string;
  readonly onClose: () => void;
}) {
  return (
    <Modal title="Debug report" onClose={onClose}>
      <h2>Debug report</h2>
      <textarea
        readOnly
        value={text}
        aria-label="Debug report content"
        rows={12}
        onKeyDown={(e) => {
          // WebKitGTK does not select a read-only textarea's contents on Ctrl+A.
          if (e.key.toLowerCase() === 'a' && (e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey) {
            e.preventDefault();
            e.currentTarget.select();
          }
        }}
      />
      <div className="actions actions-end">
        <CopyButton key={text} text={text} label="Copy debug report" />
        <button type="button" onClick={onClose}>
          Close
        </button>
      </div>
    </Modal>
  );
}

export interface ErrorBannerProps {
  readonly message: string;
  readonly report: () => string;
  readonly onClose: () => void;
}

/** An internal error (a bug): what happened and the debug report to send (note D). */
export function ErrorBanner({ message, report, onClose }: ErrorBannerProps) {
  return (
    <div className="error-banner" role="alert">
      <strong>Internal error:</strong> {message}. Please send the debug report.{' '}
      <CopyButton text={report()} label="Copy debug report" />
      <button type="button" onClick={onClose}>
        Dismiss
      </button>
    </div>
  );
}
