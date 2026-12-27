import { hasEdits } from '@geomira/editor/text-draft';
import { downloadGeo, downloadText } from './backup';
import { documentFileName } from './document-file';
import { fileMayIncludeNotes } from './private-copies';
import { Modal } from './Modal';
import { GeoGebraPreview } from './GeoGebraPreview';
import { blankFigure, draftIssue, downloadDraft } from './file-actions';
import type { FileChoice, FileSession, FileState } from './file-session';

function DraftChoices({ session }: { session: FileSession }) {
  const { store } = session;
  if (!hasEdits(store.textDraft.getSnapshot())) return null;
  return (
    <>
      <p>
        The text draft is separate from the current valid figure. Download it before replacing or
        discarding it. The draft download includes any private notes.
      </p>
      <div className="actions">
        <button
          type="button"
          onClick={() => {
            try {
              downloadDraft(store);
            } catch (e) {
              session.patch({ error: String(e) });
            }
          }}
        >
          Download draft text
        </button>
        {!store.textDraft.hasErrors() && (
          <button
            type="button"
            onClick={() => {
              session.applyDraft();
            }}
          >
            Apply draft
          </button>
        )}
      </div>
    </>
  );
}
function SeparateBackups({ session }: { session: FileSession }) {
  const { store } = session;
  const download = (markdown: boolean) => {
    try {
      const figure = store.current().doc;
      if (markdown)
        downloadText(
          store.getSnapshot().writeUp,
          documentFileName(figure).replace(/\.geo$/u, '.md'),
        );
      else downloadGeo(figure);
    } catch (error) {
      session.patch({ error: String(error) });
    }
  };
  return (
    <div className="actions">
      <button
        type="button"
        onClick={() => {
          download(false);
        }}
      >
        Download figure only
      </button>
      <button
        type="button"
        onClick={() => {
          download(true);
        }}
      >
        Download write-up Markdown
      </button>
    </div>
  );
}

function confirmLabel(choice: FileChoice, blank: boolean): string | null {
  if (choice.kind === 'geogebra') return blank ? 'Import figure' : 'Import and replace';
  if (choice.kind === 'save') return 'Download last valid figure';
  if (choice.kind === 'open') {
    if (choice.file) return 'Open anyway';
    if (!choice.doc) return null;
  }
  return 'Continue';
}

interface DialogProps {
  session: FileSession;
  state: FileState;
}

function ConfirmActions({ session, state }: DialogProps) {
  const choice = state.choice;
  if (choice === null) return null;
  const blank = choice.kind === 'geogebra' && blankFigure(session.store);
  const label = confirmLabel(choice, blank);
  return (
    <>
      {!blank && (
        <p>
          {choice.kind === 'save'
            ? 'Download the last valid figure; this does not save the visible draft.'
            : 'Opening or replacing a document first saves the current valid figure in local recovery. Continuing discards unapplied draft text.'}
        </p>
      )}
      {state.failedRecovery && (
        <p role="alert">
          Local recovery failed. Keep this page open, download a backup, or explicitly discard the
          unsaved figure to continue.
        </p>
      )}
      <div className="actions actions-end">
        {!blank && (
          <button
            type="button"
            onClick={() => {
              session.backup();
            }}
          >
            Download current valid figure
          </button>
        )}
        {label !== null && (
          <button
            type="button"
            className="btn-primary"
            onClick={() => {
              void session.confirm();
            }}
          >
            {label}
          </button>
        )}
        {state.failedRecovery && (
          <button
            type="button"
            onClick={() => {
              void session.confirm(true);
            }}
          >
            Discard unsaved figure and continue
          </button>
        )}
        <button type="button" onClick={session.finish}>
          Cancel
        </button>
      </div>
    </>
  );
}
function FileControls({ session, state }: DialogProps) {
  const choice = state.choice;
  if (choice === null) return null;
  const issue = draftIssue(session.store);
  return (
    <>
      {state.busy && (
        <p role="status">
          {choice.kind === 'open' && choice.file
            ? 'Reading and checking the selected file…'
            : 'Saving before replacement… Please wait. This confirmed operation cannot be cancelled while saving.'}
        </p>
      )}
      <fieldset disabled={state.busy} className="file-controls">
        {choice.kind === 'geogebra' && choice.phase === 'preview' && (
          <GeoGebraPreview fileName={choice.fileName} result={choice.result} />
        )}
        {choice.kind === 'open' && choice.file && (
          <p>
            {choice.file.name} is larger than 2 MiB. Reading and checking this file may take some
            time.
          </p>
        )}
        {state.error !== null && <p role="alert">{state.error}</p>}
        {state.error && session.store.getSnapshot().writeUp && (
          <SeparateBackups session={session} />
        )}
        {issue !== null && <p role="alert">{issue}</p>}
        {fileMayIncludeNotes(session.store) && <p>Saved figures include private notes.</p>}
        <DraftChoices session={session} />
        {(choice.kind === 'new' || choice.kind === 'save-as') && (
          <label>
            Document name
            <input
              aria-label="Document name"
              value={state.name}
              onChange={(e) => {
                session.patch({ name: e.target.value });
              }}
            />
          </label>
        )}
        <ConfirmActions session={session} state={state} />
      </fieldset>
    </>
  );
}

const headings = {
  new: 'New document',
  open: 'Open document',
  geogebra: 'GeoGebra Import',
  'save-as': 'Save As / Duplicate',
  save: 'Save figure',
};

export function FileDialog({ session, state }: DialogProps) {
  const choice = state.choice;
  if (choice === null) return null;
  const heading = headings[choice.kind];
  const importing = choice.kind === 'geogebra';
  return (
    <Modal
      title={importing || choice.kind === 'save' ? heading : 'Document files'}
      onClose={session.finish}
      className={importing ? 'import-dialog' : ''}
    >
      <h2>{heading}</h2>
      {importing && choice.phase !== 'preview' ? (
        <>
          {choice.phase === 'reading' ? (
            <p role="status">
              Checking <bdi>{choice.fileName}</bdi>…
            </p>
          ) : (
            <p role="alert">
              Could not import <bdi>{choice.fileName}</bdi>. {state.error}
            </p>
          )}
          <div className="actions actions-end">
            <button type="button" onClick={session.finish}>
              Cancel
            </button>
          </div>
        </>
      ) : (
        <FileControls session={session} state={state} />
      )}
    </Modal>
  );
}
