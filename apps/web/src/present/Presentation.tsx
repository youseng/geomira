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
import { useBoardPreferences } from './preferences';
import { useProjector, ProjectorButton, ProjectorPanel } from './projector/Projector';
import type { PresentStore } from './store';
import { useTeachingTools, useBoardToolsFrame, type TeachingTools } from './teaching';
import { boardEvents, useBoardInput, useIdle } from './use-board-input';
import { useArrival, useBoardDisplay, usePaperSize } from './use-display';
import { useMotion } from './use-motion';

interface FigureProps {
  readonly frame: BoardFrame;
  readonly target: DisplayList;
  readonly gestures: Gestures;
  readonly tools: TeachingTools;
  readonly store: PresentStore;
  readonly focus: () => void;
  readonly dismiss: (() => void) | null;
}

function LiveFigure(p: FigureProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useWheelZoom(canvas, p.store, p.target.view.size);
  const { gestures } = p;
  // A lost projector removes the canvas mid-contact. Its pointer-up may go
  // to the dialog, so a new canvas must start with no pressed pointers.
  useLayoutEffect(
    () => () => {
      gestures.cancelAll();
    },
    [gestures],
  );
  useLayoutEffect(() => {
    const el = canvas.current;
    if (!el) return;
    // Pointer events own the canvas. A fast swipe can otherwise start a native
    // fling in Chromium and swallow the very next tap on a board control.
    const prevent = (e: TouchEvent) => {
      if (e.cancelable) e.preventDefault();
    };
    el.addEventListener('touchstart', prevent, { passive: false });
    return () => {
      el.removeEventListener('touchstart', prevent);
    };
  }, []);
  const contact = p.tools.input;
  useLayoutEffect(
    () => () => {
      contact.cancel();
    },
    [contact, p.target.view],
  );
  const events = boardEvents(gestures, p.target, p.tools, p.frame.theme);
  const input: typeof events = {
    ...events,
    onPointerDown: (e) => {
      p.focus();
      if (p.dismiss) {
        p.dismiss();
        return;
      }
      events.onPointerDown(e);
    },
  };
  return <Frame frame={p.frame} canvas={canvas} input={input} />;
}

/** The measured view is shared by painting, picking and the store's live gestures. */
function useFigure(store: PresentStore, paper: RefObject<HTMLElement | null>) {
  const prefs = useBoardPreferences();
  const session = useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot);
  const tools = useTeachingTools(store);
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
  const overlays = useBoardToolsFrame(session, display, tools);
  const frame = useMemo(
    () => ({ question, display, theme: prefs.theme, scale, ...overlays }),
    [question, display, prefs.theme, scale, overlays],
  );
  const fit = () => {
    const next = fitDrawing(drawing.visible, drawing.size);
    store.apply({ kind: 'viewport', viewport: next });
    countFit((n) => n + 1);
  };
  return {
    source: { session, arrival, fits, text: prefs.text, frame },
    options: prefs,
    session,
    frame,
    tools,
    finish,
    fit,
    needsFit: drawing.needsFit,
    target: drawing.display,
    phone: css.width <= PHONE_MAX,
  };
}

function usePills(finish: () => void, projector: ReturnType<typeof useProjector>) {
  const [menu, setMenu] = useState(false);
  useLayoutEffect(() => {
    if (projector.covered) setMenu(false);
  }, [projector.covered]);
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
  const figure = useFigure(store, paper);
  const { session, frame, fit, needsFit, target, phone, tools, options } = figure;
  const { menu, setMenu, dismiss, idle, active, press } = usePills(figure.finish, projector);
  const { act, focus, gestures } = useBoardInput(store, root, press, dismiss, tools.input);
  const panel = { projector, dismiss, focus };
  return (
    <main
      ref={root}
      className="presentation"
      aria-label="Presentation board"
      tabIndex={-1}
      data-board-theme={options.scheme}
      data-tool={session.tool}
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
              {...{ frame, target, gestures, store, focus, tools }}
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
            {...{ session, act, options, needsFit, menu, phone, idle, tools }}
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
