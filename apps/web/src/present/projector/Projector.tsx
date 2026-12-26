import { useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { assertNever } from '@geomira/num/assert';
import type { PresentAction } from '@geomira/editor/present';
import { HeaderIcon } from '../../HeaderIcon';
import { Modal } from '../../Modal';
import { usePaperSize } from '../use-display';
import { Connection, type Outlet } from './connection';
import { openWindow } from './window';
import { Projection, type Source } from './Projection';
import { PrivatePanel, Signal } from './PrivatePanel';
import './projector.css';

export function useProjector() {
  const [link] = useState(() => new Connection<Source>(openWindow));
  const [started] = useState(() => performance.now());
  const state = useSyncExternalStore(link.subscribe, link.read, link.read);
  const interrupt = useRef<(() => void) | null>(null);
  useLayoutEffect(() => link.stop, [link]);
  const split = state.kind === 'showing';
  const covered = !split && state.kind !== 'single';
  return { link, started, state, split, covered, interrupt };
}

type Projector = ReturnType<typeof useProjector>;

interface Props {
  readonly projector: Projector;
  readonly source: Source;
  readonly act: (a: PresentAction) => void;
  readonly focus: () => void;
  readonly dismiss: () => void;
}

export function ProjectorButton({
  projector,
  dismiss,
  focus,
}: Pick<Props, 'projector' | 'dismiss' | 'focus'>) {
  const { link, split } = projector;
  if (typeof window.open !== 'function') return null;
  const click = () => {
    dismiss();
    focus();
    if (split) link.stop();
    else link.open();
  };
  return (
    <button type="button" onClick={click}>
      <HeaderIcon name="present" />
      {split ? 'Stop projector' : 'Projector'}
    </button>
  );
}

function Confirm({
  target,
  link,
  held,
  cancel,
}: {
  target: Outlet;
  link: Connection<Source>;
  held: boolean;
  cancel: () => void;
}) {
  return (
    <>
      {createPortal(<p>Move this window to the projector</p>, target.mount)}
      <Modal title="Set up projector" onClose={cancel} className="projector-dialog">
        <h2>Set up projector</h2>
        <p>Move the new window to the other display. Double-click inside it for full screen.</p>
        <p>
          Check that only you can see this screen. Private notes and upcoming views will appear
          here.
        </p>
        {held && <p>The projector will return to the frozen view.</p>}
        <div className="actions actions-end">
          <button type="button" onClick={cancel}>
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              link.confirm(target);
            }}
          >
            Show on projector
          </button>
        </div>
      </Modal>
    </>
  );
}

function Interruption({
  blocked,
  link,
  cancel,
}: {
  blocked: boolean;
  link: Connection<Source>;
  cancel: () => void;
}) {
  const title = blocked ? 'Projector unavailable' : 'Disconnected';
  return (
    <Modal title={title} onClose={cancel} className="projector-dialog">
      <h2>{blocked ? title : <Signal value="Disconnected" />}</h2>
      <p>
        {blocked
          ? 'The projector window could not open. Allow pop-ups and try again, or continue here.'
          : 'The projector window closed or changed. Your private notes are hidden.'}
      </p>
      <div className="actions actions-end">
        <button type="button" onClick={link.stop}>
          Continue on this screen
        </button>
        <button type="button" onClick={link.open}>
          {blocked ? 'Try again' : 'Reconnect'}
        </button>
      </div>
    </Modal>
  );
}

function Connected({ projector, source, act, focus, dismiss, target }: Props & { target: Outlet }) {
  const paper = useRef(target.mount);
  const size = usePaperSize(paper);
  const { link, state, interrupt, started } = projector;
  const held = state.held !== null;
  const toggle = () => {
    dismiss();
    focus();
    link.toggle(source);
  };
  return (
    <>
      <PrivatePanel
        {...{ source, size, started, held, toggle }}
        choose={(step) => {
          act({ kind: 'step', step });
        }}
      />
      <Projection
        source={state.held ?? source}
        size={size}
        held={held}
        mount={target.mount}
        interrupt={interrupt}
      />
    </>
  );
}

/** A blank board takes precedence over all other states, including a freeze. */
export function ProjectorPanel(p: Props) {
  const { state: s, link } = p.projector;
  const { focus } = p;
  useLayoutEffect(() => {
    if (s.kind === 'single' || s.kind === 'showing') focus();
  }, [s.kind, focus]);
  const cancel = () => {
    // Escape on loss must never reveal a later view that the coach was reading.
    if (s.held || s.kind === 'disconnected') p.act({ kind: 'blank' });
    link.stop();
  };
  if (p.source.session.blank) return null;
  switch (s.kind) {
    case 'single':
      return null;
    case 'opening':
      return (
        <Modal title="Opening projector" onClose={cancel} className="projector-dialog">
          <h2>Opening projector…</h2>
          <button type="button" onClick={cancel}>
            Cancel
          </button>
        </Modal>
      );
    case 'waiting':
      return <Confirm target={s.target} link={link} held={s.held !== null} cancel={cancel} />;
    case 'showing':
      return <Connected {...p} target={s.target} />;
    case 'blocked':
    case 'disconnected':
      return <Interruption blocked={s.kind === 'blocked'} link={link} cancel={cancel} />;
    default:
      return assertNever(s, 'projector state');
  }
}
