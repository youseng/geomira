import { useState } from 'react';
import { hasEdits } from '@geomira/editor/text-draft';
import type { Document } from '@geomira/kernel/document';
import { withoutNotes } from '@geomira/kernel/views';
import { downloadGeo } from './backup';
import { downloadDraft } from './file-actions';
import { Modal } from './Modal';
import { hasPrivateNotes } from './private-copies';
import type { EditorStore } from './store';

interface ShareDialogProps {
  readonly problem: string | undefined;
  readonly store: EditorStore;
  readonly onClose: () => void;
}

function IncludeOption(p: { what: string; checked: boolean; change: (checked: boolean) => void }) {
  return (
    <div className="share-option">
      <label>
        <input
          type="checkbox"
          checked={p.checked}
          onChange={(event) => {
            p.change(event.target.checked);
          }}
        />
        Include {p.what}
      </label>
      <p aria-live="polite">
        This copy {p.checked ? 'includes' : 'omits'} your {p.what}
        {p.what === 'write-up' ? ' and any saved handout layout' : ''}.
      </p>
    </div>
  );
}

export function ShareDialog({ problem, store, onClose }: ShareDialogProps) {
  const doc = store.current().doc;
  const [include, setInclude] = useState(false);
  const [notesFor, setNotesFor] = useState<Document | null>(null);
  const [error, setError] = useState<string | null>(null);
  function download(kind: 'figure' | 'draft') {
    return () => {
      try {
        if (kind === 'draft') downloadDraft(store);
        else {
          // Consent to share notes belongs only to the figure the author reviewed.
          const current = store.current().doc;
          const figure = include ? store.document() : current;
          downloadGeo(notesFor === current ? figure : withoutNotes(figure));
        }
        setError(null);
      } catch (e) {
        setError(e instanceof Error ? e.message : String(e));
      }
    };
  }
  return (
    <Modal title="Share .geo file" className="share-dialog" onClose={onClose}>
      <h2>Share .geo file</h2>
      <p>Anyone with the downloaded file can open and edit the figure in Geomira.</p>
      {(store.getSnapshot().writeUp !== '' || !!store.getSnapshot().handout) && (
        <IncludeOption what="write-up" checked={include} change={setInclude} />
      )}
      {hasPrivateNotes(doc) && (
        <IncludeOption
          what="private notes"
          checked={notesFor === doc}
          change={(checked) => {
            setNotesFor(checked ? doc : null);
          }}
        />
      )}
      {problem !== undefined && <p role="alert">{problem}</p>}
      {hasEdits(store.textDraft.getSnapshot()) && (
        <>
          <p>
            The .geo file contains the current valid figure. A separate draft download keeps all
            text, including any private notes.
          </p>
          <button type="button" onClick={download('draft')}>
            Download draft text
          </button>
        </>
      )}
      {error !== null && <p role="alert">{error}</p>}
      <footer className="actions actions-end">
        <button type="button" className="btn-primary" onClick={download('figure')}>
          Download .geo file
        </button>
        <button type="button" onClick={onClose}>
          Close
        </button>
      </footer>
    </Modal>
  );
}
