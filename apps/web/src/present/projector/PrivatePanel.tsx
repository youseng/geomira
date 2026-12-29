import { useEffect, useMemo, useLayoutEffect, useRef, useState } from 'react';
import { privateWarning, type PresentSession } from '@geomira/editor/present';
import type { Size } from '@geomira/scene/viewport';
import { layout } from '@geomira/scene/display';
import { HeaderIcon } from '../../HeaderIcon';
import { BoxContent } from '../../TextBoxes';
import { drawDisplay, NO_UI } from '../../render';
import { useBoardScene, usePaperSize } from '../use-display';
import { elapsedTime } from './elapsed-time';
import type { Source } from './Projection';

interface Props {
  readonly source: Source;
  readonly size: Size;
  readonly started: number;
  readonly held: boolean;
  readonly toggle: () => void;
  readonly choose: (step: number) => void;
}

export function Signal({ value }: { value: 'Live' | 'Frozen' | 'Disconnected' }) {
  return (
    <span className="projector-status" data-signal={value} role="status" aria-label="Projector">
      {value}
    </span>
  );
}

function Clock({ started }: { started: number }) {
  const [elapsed, set] = useState(() => performance.now() - started);
  useEffect(() => {
    const timer = window.setInterval(() => {
      set(performance.now() - started);
    }, 1000);
    return () => {
      window.clearInterval(timer);
    };
  }, [started]);
  return (
    <span role="timer" aria-label="Time in Present">
      <HeaderIcon name="pending" />
      {elapsedTime(elapsed)}
    </span>
  );
}

function NextView({ source, size }: Pick<Props, 'source' | 'size'>) {
  const ref = useRef<HTMLCanvasElement>(null);
  const { session, text, frame } = source;
  const next = { ...session, camera: null, step: session.step + 1 };
  const { viewport, visible, size: paper } = useBoardScene(next, size, text, session.live);
  const preview = usePaperSize(ref);
  useLayoutEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    // Preserve the projected rectangle. Two samples per CSS pixel keep thin
    // segments legible after downsampling (ADR-0284).
    const k = 2 * Math.min(preview.width / paper.width, preview.height / paper.height);
    const sample = {
      width: Math.max(1, Math.round(paper.width * k)),
      height: Math.max(1, Math.round(paper.height * k)),
    };
    const scaled = { ...viewport, zoom: viewport.zoom * k };
    const display = layout(visible, { size: sample, viewport: scaled });
    canvas.width = sample.width;
    canvas.height = sample.height;
    drawDisplay(ctx, display, NO_UI, { ...frame.theme, fontSize: 12 }, 1);
  }, [viewport, visible, paper, preview, frame.theme]);
  return (
    <section className="private-preview">
      <h2>Next view</h2>
      <canvas role="img" aria-label="Next view" ref={ref} />
    </section>
  );
}

function Views({ session, choose }: { session: PresentSession; choose: (step: number) => void }) {
  const current = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const { views } = session.baseline.doc;
  useLayoutEffect(() => {
    // Scroll the list only. scrollIntoView also pushes the note off a short screen.
    const ol = list.current;
    const row = current.current?.getBoundingClientRect();
    if (!ol || !row) return;
    const { top, bottom } = ol.getBoundingClientRect();
    if (row.top < top) ol.scrollTop += row.top - top;
    else if (row.bottom > bottom) ol.scrollTop += row.bottom - bottom;
  }, [session.step]);
  if (!views.length) return null;
  return (
    <nav aria-label="Views" className="private-views">
      <h2>Views</h2>
      <ol ref={list}>
        {views.map((view, i) => (
          <li key={view.name}>
            <button
              type="button"
              ref={session.step === i ? current : null}
              aria-current={session.step === i ? 'step' : undefined}
              onClick={() => {
                choose(i);
              }}
            >
              <span>{i + 1}</span>
              <strong>{view.name}</strong>
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PrivatePanel(p: Props) {
  const { session } = p.source;
  const { views } = session.baseline.doc;
  const note = views[session.step]?.note;
  const warning = useMemo(
    () => privateWarning(session.live, session.step),
    [session.live.doc, session.live.values, session.step],
  );
  const details = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (details.current) details.current.scrollTop = 0;
  }, [session.step]);
  return (
    <aside className="private-panel" aria-label="Private screen">
      <header>
        <Signal value={p.held ? 'Frozen' : 'Live'} />
        <Clock started={p.started} />
        <button type="button" onClick={p.toggle}>
          {p.held ? 'Unfreeze' : 'Freeze'}
        </button>
      </header>
      <div className="private-details" ref={details}>
        {warning && (
          <p className="private-geometry-warning" aria-live="polite">
            {warning}
          </p>
        )}
        <section className="private-note" key={session.step}>
          <h2>Private note</h2>
          {note ? (
            <div>
              <BoxContent text={note} />
            </div>
          ) : (
            <p className="muted">No note for this view.</p>
          )}
        </section>
        {views[session.step + 1] && <NextView source={p.source} size={p.size} />}
        <Views session={session} choose={p.choose} />
      </div>
    </aside>
  );
}
