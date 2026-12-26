import {
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type RefObject,
} from 'react';
import { questionAt } from '@geomira/editor/present';
import type { DisplayList } from '@geomira/scene/display';
import type { Gestures } from '../gestures';
import { useWheelZoom } from '../surface';
import { PHONE_MAX } from '../workspace';
import { fitDrawing } from './camera';
import { Blank, Controls } from './Controls';
import { Frame, type BoardFrame } from './Frame';
import { useBoardPreferences, type Preferences } from './preferences';
import { useProjector, ProjectorButton, ProjectorPanel } from './projector/Projector';
import type { PresentStore } from './store';
import { moveEvents, useBoardInput, useIdle } from './use-board-input';
import { useArrival, useBoardDisplay, usePaperSize } from './use-display';
import { useMotion } from './use-motion';

interface FigureProps {
  readonly frame: BoardFrame;
  readonly target: DisplayList;
  readonly gestures: Gestures;
  readonly store: PresentStore;
  readonly focus: () => void;
  readonly dismiss: (() => void) | null;
}

function LiveFigure(p: FigureProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useWheelZoom(canvas, p.store, p.target.view.size);
  const move = moveEvents(p.gestures, p.target);
  const input: typeof move = {
    ...move,
    onPointerDown: (e) => {
      p.focus();
      if (p.dismiss) {
        p.dismiss();
        return;
      }
      move.onPointerDown(e);
    },
  };
  return <Frame frame={p.frame} canvas={canvas} input={input} />;
}

/** The measured view is shared by painting, picking and the store's live gestures. */
function useFigure(store: PresentStore, paper: RefObject<HTMLElement | null>, prefs: Preferences) {
  const session = useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot);
  const css = usePaperSize(paper);
  const arrival = useArrival(session);
  const drawing = useBoardDisplay(session, css, prefs.text, arrival);
  const { scale, viewport } = drawing;
  const [fits, countFit] = useState(0);
  // Navigation and Reset install a fresh editor viewport, even between views sharing a fit.
  useLayoutEffect(() => {
    store.dispatch({ kind: 'framing', viewport });
  }, [store, viewport, session.live.viewport, session.blank]);
  const { display, finish } = useMotion(drawing.display, session, fits);
  const question = questionAt(session.baseline.doc, session.step);
  const frame = useMemo(
    () => ({ question, display, theme: prefs.theme, scale }),
    [question, display, prefs.theme, scale],
  );
  const fit = () => {
    const next = fitDrawing(drawing.visible, drawing.size);
    store.apply({ kind: 'viewport', viewport: next });
    countFit((n) => n + 1);
  };
  return {
    source: { session, arrival, fits, text: prefs.text, frame },
    session,
    frame,
    finish,
    fit,
    needsFit: drawing.needsFit,
    target: drawing.display,
    phone: css.width <= PHONE_MAX,
  };
}

function usePills(finish: () => void, projector: ReturnType<typeof useProjector>) {
  const [menu, setMenu] = useState(false);
  const dismiss = () => {
    setMenu(false);
  };
  const { idle, active } = useIdle();
  const press = () => {
    active();
    finish();
    projector.interrupt.current?.();
  };
  return { menu, setMenu, dismiss, idle, active, press };
}

interface Props {
  readonly store: PresentStore;
  readonly exit: () => void;
}

/** The board is a separate surface even if the browser declines full screen. */
export function Presentation({ store, exit }: Props) {
  const root = useRef<HTMLElement>(null);
  const paper = useRef<HTMLDivElement>(null);
  const projector = useProjector();
  const options = useBoardPreferences();
  const figure = useFigure(store, paper, options);
  const { session, frame, finish, fit, needsFit, target, phone } = figure;
  const { menu, setMenu, dismiss, idle, active, press } = usePills(finish, projector);
  const { act, focus, gestures } = useBoardInput(store, root, press, dismiss);
  const panel = { projector, dismiss, focus };
  return (
    <main
      ref={root}
      className="presentation"
      aria-label="Presentation board"
      tabIndex={-1}
      data-board-theme={options.scheme}
      onContextMenu={(e) => {
        e.preventDefault();
      }}
      onPointerMoveCapture={active}
      onPointerDownCapture={press}
      onWheelCapture={press}
    >
      <div className="present-surface" data-split={projector.split && !session.blank}>
        <div className="present-paper" ref={paper}>
          {!session.blank && !projector.covered && (
            <LiveFigure
              {...{ frame, target, gestures, store, focus }}
              dismiss={menu ? dismiss : null}
            />
          )}
        </div>
        {session.blank ? (
          <Blank
            resume={() => {
              act({ kind: 'blank' });
            }}
            exit={exit}
          />
        ) : projector.covered ? null : (
          <Controls
            projector={<ProjectorButton {...panel} />}
            {...{ session, act, options, needsFit, menu, phone, idle }}
            toggle={(event) => {
              setMenu(!menu);
              if (menu || event.detail > 0) focus();
            }}
            fit={() => {
              fit();
              dismiss();
              focus();
            }}
          />
        )}
      </div>
      <ProjectorPanel {...panel} act={act} source={figure.source} />
    </main>
  );
}
