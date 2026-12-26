import type { RefObject } from 'react';
import { DISCOVERY } from './features';
import { ErrorBanner } from './Dialogs';
import { ViewBanner } from './discovery-view';
import { reportOf, type usePage } from './page';
import { NoticeLine } from './Stage';
import { SafeUpdate } from './SafeUpdate';

interface Props {
  readonly page: Pick<
    ReturnType<typeof usePage>,
    'store' | 'snap' | 'about' | 'discovery' | 'internal' | 'setInternal'
  >;
  readonly command: RefObject<HTMLInputElement | null>;
  readonly showTab: (tab: 'Text') => void;
  readonly onRecoveryHost: (element: HTMLDivElement | null) => void;
}
/**
 * Critical messages stay in page flow, with full copy and native actions visible. The notice
 * line floats over the canvas instead (FloatingNotice, ADR-0091).
 */
export function WorkspaceNotices(p: Props) {
  const { store, snap, internal, setInternal, discovery, about } = p.page;
  return (
    <section className="workspace-notices" aria-label="Messages">
      {snap.notice?.originalText !== undefined && (
        <NoticeLine
          notice={snap.notice}
          onClose={() => {
            store.setNotice(null);
          }}
        />
      )}
      <div className="recovery-outlet" ref={p.onRecoveryHost} />
      {internal !== null && (
        <ErrorBanner
          message={internal}
          report={() => reportOf(store)}
          onClose={() => {
            setInternal(null);
          }}
        />
      )}
      <SafeUpdate
        store={store}
        pwa={about.pwa}
        command={p.command}
        onReviewText={() => {
          p.showTab('Text');
        }}
      />
      {DISCOVERY && <ViewBanner discovery={discovery} />}
    </section>
  );
}
