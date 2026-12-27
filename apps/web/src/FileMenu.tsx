import { useEffect, useId } from 'react';
import { fileMayIncludeNotes } from './private-copies';
import type { FilePickerKind, FileSession, FileState } from './file-session';

/** The autosaved figure from before this one, if there is one. */
export interface RestorePrevious {
  readonly ready: boolean;
  readonly run: () => void;
}

function useFileMenuDismiss(session: FileSession, open: boolean): void {
  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      if (
        !(event.target instanceof Element) ||
        event.target.closest('[data-document-files]') === null
      )
        session.finish();
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      event.stopImmediatePropagation();
      session.finish();
    };
    window.addEventListener('pointerdown', outside);
    window.addEventListener('keydown', escape, true);
    return () => {
      window.removeEventListener('pointerdown', outside);
      window.removeEventListener('keydown', escape, true);
    };
  }, [session, open]);
}
function RestoreItem({ session, restore }: { session: FileSession; restore: RestorePrevious }) {
  return (
    <>
      <hr />
      <button
        type="button"
        disabled={!restore.ready}
        title="The autosaved figure from before (after opening a link or an example: your own figure)"
        onClick={() => {
          session.finish();
          restore.run();
        }}
      >
        Restore previous figure
      </button>
    </>
  );
}

interface FileMenuProps {
  session: FileSession;
  state: FileState;
  openFile: (picker: FilePickerKind) => void;
  restore?: RestorePrevious | undefined;
}

export function FileMenu({ session, state, openFile, restore }: FileMenuProps) {
  useFileMenuDismiss(session, state.menu);
  const warningId = useId();
  if (!state.menu) return null;
  const warning = fileMayIncludeNotes(session.store) ? warningId : undefined;
  return (
    <div className="menu" role="group" aria-label="File menu">
      <button
        type="button"
        onClick={() => {
          session.start({ kind: 'new' });
        }}
      >
        New document
      </button>
      <button
        type="button"
        onClick={() => {
          openFile('open');
        }}
      >
        Open .geo file
      </button>
      <button
        type="button"
        onClick={() => {
          openFile('geogebra');
        }}
      >
        GeoGebra Import…
      </button>
      {warning && (
        <p className="file-privacy" id={warning}>
          Saved files include private notes. Use Share for a copy without them.
        </p>
      )}
      <button
        type="button"
        aria-describedby={warning}
        onClick={() => {
          session.save();
        }}
      >
        Save / Download .geo
      </button>
      <button
        type="button"
        aria-describedby={warning}
        onClick={() => {
          session.start({ kind: 'save-as' });
        }}
      >
        Save As / Duplicate
      </button>
      {restore !== undefined && <RestoreItem session={session} restore={restore} />}
    </div>
  );
}
