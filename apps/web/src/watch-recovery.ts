import { flushWhenHidden } from './save-lifecycle';
import type { EditorStore } from './store';

/** Notifications improve freshness; transactions provide correctness even without them. */
export function watchRecovery(
  store: EditorStore,
  win: Window,
  doc: Document,
  command: () => string,
): () => void {
  const { autosave } = store;
  const stopFlush = flushWhenHidden(autosave, win, doc);
  const refresh = () => {
    void autosave.refresh();
  };
  const shown = () => {
    if (doc.visibilityState === 'visible') refresh();
  };
  const channel =
    typeof BroadcastChannel === 'undefined' ? null : new BroadcastChannel('geomira.recovery.v2');
  // The latest native input, composition or command may precede a React render.
  // A hidden-page flush alone cannot guarantee that the transaction completes.
  const beforeUnload = (event: BeforeUnloadEvent) => {
    if (
      !autosave.hasUnsavedWork() &&
      !store.writeUpComposing &&
      store.textDraft.unappliedText() === null &&
      command() === '' &&
      store.current().drag === null
    )
      return;
    event.preventDefault();
    void autosave.flush();
  };
  win.addEventListener('beforeunload', beforeUnload);
  let acknowledged = autosave.getStatus().revisionId;
  const stop = autosave.subscribe(() => {
    const { revisionId: next } = autosave.getStatus();
    if (next !== acknowledged) {
      acknowledged = next;
      channel?.postMessage('changed');
    }
  });
  if (channel !== null) channel.onmessage = refresh;
  win.addEventListener('focus', refresh);
  win.addEventListener('pageshow', refresh);
  doc.addEventListener('visibilitychange', shown);
  return () => {
    win.removeEventListener('beforeunload', beforeUnload);
    stopFlush();
    stop();
    channel?.close();
    win.removeEventListener('focus', refresh);
    win.removeEventListener('pageshow', refresh);
    doc.removeEventListener('visibilitychange', shown);
  };
}
