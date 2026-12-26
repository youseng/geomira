import { useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { SHARE_PREFIX } from '@geomira/editor/share';
import { FileDialog } from '../FileDialog';
import { exampleLink } from '../example-links';
import { FileSession } from '../file-session';
import { Modal } from '../Modal';
import type { EditorStore } from '../store';

type Incoming = { file: File } | { hash: string };

/** A link or a drop is never permission to replace the figure from behind the board. */
function useIncoming(held: boolean) {
  const [queue, setQueue] = useState<readonly Incoming[]>([]);
  const originalUrl = useRef<string | null>(null);
  useLayoutEffect(() => {
    originalUrl.current = held ? location.href : null;
  }, [held]);
  // On Window itself, hashchange handlers can run in registration order even with
  // capture. Register before the editor's startup and example-browser effects.
  useLayoutEffect(() => {
    const link = (e: HashChangeEvent) => {
      const original = originalUrl.current;
      if (original === null) return;
      e.stopImmediatePropagation();
      const hash = new URL(e.newURL || location.href).hash;
      if (!hash.startsWith(SHARE_PREFIX) && !exampleLink(hash)) return;
      // Avoid reopening an unreviewed link on a later refresh.
      history.replaceState(history.state, '', original);
      setQueue((items) => [...items, { hash }]);
    };
    const drop = (e: DragEvent) => {
      if (originalUrl.current === null) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      if (e.type === 'drop' && e.dataTransfer) {
        const files = Array.from(e.dataTransfer.files, (file) => ({ file }));
        setQueue((items) => [...items, ...files]);
      }
    };
    window.addEventListener('hashchange', link, true);
    window.addEventListener('dragover', drop, true);
    window.addEventListener('drop', drop, true);
    return () => {
      window.removeEventListener('hashchange', link, true);
      window.removeEventListener('dragover', drop, true);
      window.removeEventListener('drop', drop, true);
    };
  }, []);
  return {
    queue,
    clear: () => {
      setQueue([]);
    },
  };
}

/** A deliberate choice after Return. Files use the same validation and draft review as File. */
export function DeferredOpen({ held, store }: { held: boolean; store: EditorStore }) {
  const { queue, clear } = useIncoming(held);
  const session = useMemo(() => new FileSession(store), [store]);
  const state = useSyncExternalStore(session.subscribe, session.snapshot, session.snapshot);
  useEffect(
    () => () => {
      session.dispose();
    },
    [session],
  );
  if (held) return null;
  const choose = (item: Incoming) => {
    clear();
    if ('file' in item) void session.read(item.file);
    else location.hash = item.hash;
  };
  return (
    <>
      {queue.length > 0 && (
        <Modal title="Open after Present?" onClose={clear}>
          <h2>Open after Present?</h2>
          <p>Choose what to open, or keep working on this figure.</p>
          <div className="actions">
            <button type="button" onClick={clear}>
              Keep editing
            </button>
            {queue.map((item, i) => (
              <button
                key={i}
                type="button"
                onClick={() => {
                  choose(item);
                }}
              >
                {'file' in item ? 'Open ' + item.file.name : 'Open link ' + String(i + 1)}
              </button>
            ))}
          </div>
        </Modal>
      )}
      <FileDialog session={session} state={state} />
    </>
  );
}
