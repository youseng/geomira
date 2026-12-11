import { useState } from 'react';
import { hasEdits } from '@geomira/editor/text-draft';
import { downloadGeo } from './backup';
import { downloadDraft } from './file-actions';
import { Modal } from './Modal';
import type { EditorStore } from './store';

export function ShareDialog({
  problem,
  store,
  onClose,
}: {
  readonly problem: string | undefined;
  readonly store: EditorStore;
  readonly onClose: () => void;
}) {
  const [include, setInclude] = useState(false);
  const [error, setError] = useState<string | null>(null);
  function download(action: () => void) {
    try {
      action();
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    }
  }
  return (
    <Modal title="Share .geo file" onClose={onClose}>
      <h2>Share .geo file</h2>
      <p>Send the downloaded file to anyone who wants to open the figure in Geomira.</p>
      {store.getSnapshot().writeUp !== '' && (
        <label>
          <input
            type="checkbox"
            checked={include}
            onChange={(event) => {
              setInclude(event.target.checked);
            }}
          />{' '}
          Include write-up
        </label>
      )}
      {problem !== undefined && <p role="alert">{problem}</p>}
      {hasEdits(store.textDraft.getSnapshot()) && (
        <>
          <p>
            The .geo file contains the current valid figure. You can save your draft separately.
          </p>
          <button
            type="button"
            onClick={() => {
              download(() => {
                downloadDraft(store);
              });
            }}
          >
            Download draft text
          </button>
        </>
      )}
      <button
        type="button"
        onClick={() => {
          download(() => {
            downloadGeo(include ? store.document() : store.current().doc);
          });
        }}
      >
        Download .geo file
      </button>
      {error !== null && <p role="alert">{error}</p>}
      <button type="button" onClick={onClose}>
        Close
      </button>
    </Modal>
  );
}
