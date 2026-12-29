import { useEffect, useState } from 'react';
import { archive } from './examples';
import { Modal } from './Modal';

/** Keep the teacher's draft held while fetching. An old response may populate
 * the cache, but cannot reopen a closed dialog or replace newer navigation. */
export function useArchivePending(shown: boolean, close: () => void) {
  const [ready, setReady] = useState(archive.ready);
  const [failed, fail] = useState(false);
  useEffect(() => {
    if (!shown) {
      fail(false);
      return;
    }
    if (ready || failed) return;
    let active = true;
    void archive.load().then(
      () => {
        if (active) setReady(true);
      },
      () => {
        if (active) fail(true);
      },
    );
    return () => {
      active = false;
    };
  }, [shown, ready, failed]);
  if (!shown || ready) return null;
  return (
    <Modal title={failed ? 'Examples unavailable' : 'Loading examples'} onClose={close}>
      {failed ? (
        <p role="alert">Could not load examples. Check your connection and try again.</p>
      ) : (
        <p role="status">Loading examples…</p>
      )}
      <div className="actions actions-end">
        <button type="button" onClick={close}>
          Close
        </button>
        {failed && (
          <button
            type="button"
            className="btn-primary"
            onClick={() => {
              fail(false);
            }}
          >
            Try again
          </button>
        )}
      </div>
    </Modal>
  );
}
