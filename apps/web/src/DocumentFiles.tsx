import { printPortable } from '@geomira/lang/portable';
import { hasEdits } from '@geomira/editor/text-draft';
import { useEffect, useMemo, useRef, useSyncExternalStore, type RefObject } from 'react';
import { FileSession, GEOGEBRA_MIME, type FilePickerKind } from './file-session';
import { FileDialog } from './FileDialog';
import { HeaderIcon } from './HeaderIcon';
import { FileMenu, type RestorePrevious } from './FileMenu';
import type { EditorStore } from './store';

/** Portable file input/download baseline, also available in file:// and storage-denied sessions. */
export function DocumentFiles({
  store,
  restore,
}: {
  store: EditorStore;
  restore?: RestorePrevious;
}) {
  const unapplied = useUnappliedDraft(store);
  const session = useMemo(() => new FileSession(store), [store]);
  const state = useSyncExternalStore(session.subscribe, session.snapshot, session.snapshot);
  const input = useRef<HTMLInputElement>(null);
  const geogebra = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const fields = [input.current, geogebra.current];
    for (const field of fields) field?.addEventListener('cancel', session.finish);
    return () => {
      for (const field of fields) field?.removeEventListener('cancel', session.finish);
      session.dispose();
    };
  }, [session]);
  const current = store.document();
  const title = current.meta.title ?? 'Untitled';
  return (
    <div className="document-files" data-document-files>
      <DocumentTrigger session={session} open={state.menu} title={title} />
      <span
        className="document-draft"
        data-active={unapplied}
        role={unapplied ? 'status' : undefined}
        aria-hidden={!unapplied}
      >
        Unapplied text draft
      </span>
      {state.downloaded !== null && (
        <span className="document-download" role="status">
          {unapplied
            ? 'Draft not included in download'
            : state.downloaded === printPortable(current)
              ? 'Download requested'
              : 'Changed since download'}
        </span>
      )}
      <FileMenu
        session={session}
        state={state}
        restore={restore}
        openFile={(picker) => {
          session.patch({ menu: false });
          const field = picker === 'geogebra' ? geogebra : input;
          field.current?.click();
        }}
      />
      <FilePicker input={input} session={session} picker="open" />
      <FilePicker input={geogebra} session={session} picker="geogebra" />
      <FileDialog session={session} state={state} />
    </div>
  );
}

function DocumentTrigger({
  session,
  open,
  title,
}: {
  session: FileSession;
  open: boolean;
  title: string;
}) {
  const compact = title
    .replace(/^IGO (\d{4}) ([EIA])[a-z]+ P(\d)$/u, 'IGO $1 $2$3')
    .replace(/^USA TSTST /u, 'TSTST ')
    .replace(/^USA TST /u, 'USTST ')
    .replace(/^China TST /u, 'CTST ')
    .replace(/^Vietnam TST /u, 'VNTST ')
    .replace(/^Iran TST /u, 'IRTST ')
    .replace(/^Malaysian IMO TST /u, 'MYTST ')
    .replace(/^Malaysian Squad Selection Test /u, 'MSST ')
    .replace(/^Malaysian APMO Camp Selection Test /u, 'MAPMO ');
  const contest =
    /^(ISL|IMO|IGO|APMO|RMM|EGMO|BMO|JBMO|USAMO|USOMO|USTST|TSTST|CTST|VNTST|IRTST|CMO|MYTST|MSST|JOM|MAPMO) (\d{4} [GPEIA]\d{1,2})$/u.exec(
      compact,
    );
  return (
    <button
      type="button"
      className="tb document-trigger"
      title={`File menu · ${title}`}
      aria-label={`File: ${title}`}
      aria-expanded={open}
      onMouseDown={(e) => {
        e.preventDefault();
      }}
      onClick={() => {
        session.toggle();
      }}
    >
      <span className="document-name">
        {contest && <span className="contest-prefix">{contest[1]} </span>}
        {contest?.[2] ?? title}
      </span>
      <HeaderIcon name="down" />
    </button>
  );
}

function FilePicker({
  input,
  session,
  picker,
}: {
  input: RefObject<HTMLInputElement | null>;
  session: FileSession;
  picker: FilePickerKind;
}) {
  const ggb = `.ggb,${GEOGEBRA_MIME}`;
  return (
    <input
      ref={input}
      type="file"
      accept={picker === 'geogebra' ? ggb : `.geo,text/plain,${ggb}`}
      aria-label={picker === 'geogebra' ? 'Import GeoGebra file' : 'Open .geo file'}
      hidden
      onChange={(e) => {
        const file = e.target.files?.[0];
        e.target.value = '';
        if (file === undefined) session.finish();
        else void session.read(file, picker);
      }}
    />
  );
}

function useUnappliedDraft(store: EditorStore): boolean {
  return hasEdits(
    useSyncExternalStore(
      store.textDraft.subscribe,
      store.textDraft.getSnapshot,
      store.textDraft.getSnapshot,
    ),
  );
}
