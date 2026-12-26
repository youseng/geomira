import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { createPortal, flushSync } from 'react-dom';
import { envFor, type EditorState } from '@geomira/editor/state';
import { EditorDetached, Modal } from '../Modal';
import type { EditorStore } from '../store';
import { DeferredOpen } from './DeferredOpen';
import { fullScreen } from './preferences';
import { Presentation } from './Presentation';
import { PresentStore } from './store';

interface Entry {
  readonly phone: boolean;
  readonly disabled: boolean;
  readonly begin: (figure?: EditorState) => void;
  readonly hold: () => () => void;
}

const EntryContext = createContext<Entry | null>(null);
export function usePresent() {
  return useContext(EntryContext);
}

/**
 * The portal's parent is ours to detach. Its React tree and native fields keep their
 * state and selection while no editor nodes remain in the document or accessibility tree.
 */
function EditorSurface({ shown, children }: { shown: boolean; children: ReactNode }) {
  const [owner] = useState(() =>
    typeof document === 'undefined' ? null : document.createElement('div'),
  );
  const attach = useCallback(
    (slot: HTMLDivElement | null) => {
      if (slot && shown && owner) slot.append(owner);
      else owner?.remove();
    },
    [owner, shown],
  );
  if (!owner) return children;
  return (
    <>
      <div ref={attach} className="editor-slot" />
      {createPortal(
        <EditorDetached.Provider value={!shown}>{children}</EditorDetached.Provider>,
        owner,
      )}
    </>
  );
}

interface Request {
  readonly release: () => void;
  readonly editor: EditorState;
  readonly board: PresentStore | null;
  readonly trigger: HTMLElement | null;
  readonly example: boolean;
}

function useEntry(store: EditorStore) {
  const [request, set] = useState<Request | null>(null);
  const closing = useRef(false);
  const launch = useCallback(
    (r: Request) => {
      const env = envFor(r.editor.doc, { registry: store.registry });
      const board = new PresentStore(r.editor, env);
      // Keep the user activation for full screen. First remove everything private.
      flushSync(() => {
        set({ ...r, board });
      });
      void fullScreen(true);
    },
    [store],
  );
  const begin = useCallback(
    (figure?: EditorState) => {
      if (request || store.textDraft.presenting) return;
      const release = store.holdForPresent();
      const trigger =
        figure && document.activeElement instanceof HTMLElement
          ? document.activeElement
          : (document.querySelector<HTMLElement>('.present-trigger') ??
            document.querySelector<HTMLElement>('.menu-view > button'));
      const r = {
        release,
        trigger,
        editor: figure ?? store.current(),
        board: null,
        example: !!figure,
      };
      if (store.textDraft.unappliedText() !== null) set(r);
      else launch(r);
    },
    [store, request, launch],
  );
  const close = async () => {
    if (!request || closing.current) return;
    closing.current = true;
    if (request.board) {
      await fullScreen(false);
      request.board.exit();
    }
    request.release();
    flushSync(() => {
      set(null);
    });
    request.trigger?.focus({ preventScroll: true });
    closing.current = false;
  };
  const exit = () => {
    void close();
  };
  return { request, launch, begin, exit };
}

function Warning({
  cancel,
  show,
  example,
}: {
  cancel: () => void;
  show: () => void;
  example: boolean;
}) {
  return (
    <Modal title="Unapplied text" onClose={cancel}>
      <h2>Unapplied text</h2>
      <p>
        Present will show the {example ? 'selected example' : 'last valid figure'}. Your text draft
        will stay in the editor.
      </p>
      <div className="actions actions-end">
        <button type="button" onClick={cancel}>
          Cancel
        </button>
        <button type="button" onClick={show} className="btn-primary">
          Present
        </button>
      </div>
    </Modal>
  );
}

interface Props {
  readonly store: EditorStore;
  readonly ready: boolean;
  readonly phone: boolean;
  readonly children: ReactNode;
}

export function PresentationHost({ store, ready, phone, children }: Props) {
  const { begin, launch, request, exit } = useEntry(store);
  const active = request?.board ?? null;
  const disabled = !ready || store.current().drag !== null;
  const hold = useCallback(() => store.textDraft.hold(), [store]);
  const entry = useMemo(() => ({ phone, disabled, begin, hold }), [phone, disabled, begin, hold]);
  return (
    <EntryContext.Provider value={entry}>
      <EditorSurface shown={!active}>{children}</EditorSurface>
      {request && !active && (
        <Warning
          example={request.example}
          cancel={exit}
          show={() => {
            launch(request);
          }}
        />
      )}
      {active && <Presentation store={active} exit={exit} />}
      <DeferredOpen store={store} held={request !== null} />
    </EntryContext.Provider>
  );
}
