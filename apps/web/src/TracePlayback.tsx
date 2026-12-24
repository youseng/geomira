import { useEffect, useRef, useState } from 'react';
import { findObject, type Document } from '@geomira/kernel/document';
import { tracePlan } from '@geomira/kernel/trace';
import { moveTrace, restoreTrace, traceFraction } from '@geomira/editor/trace';
import type { EditorState } from '@geomira/editor/state';
import type { TraceView } from '@geomira/editor/tool-state';
import type { EditorStore } from './store';

interface PlaybackProps {
  store: EditorStore;
  state: EditorState;
  view: TraceView;
}

interface Session {
  before: Document;
  original: TraceView;
  frame?: number;
}

/** A sweep and a slider gesture each own at most one editor drag. Never end a canvas drag
 * after switching documents or cancelling a gesture. */
function playing(store: EditorStore, session: Session) {
  const s = store.current();
  const v = s.toolState.trace;
  return (
    s.tool === 'trace' &&
    v &&
    'id' in v &&
    v.id === session.original.id &&
    s.drag?.before === session.before
  );
}

/** Travel one turn around a closed path, or out to each endpoint and back.
 * A completed preview restores even the exact rational input that started it. */
function playFrame(from: number, progress: number, cyclic: boolean) {
  const phase = (from + progress) % 2;
  return cyclic ? phase % 1 : phase <= 1 ? phase : 2 - phase;
}

function usePlayback(store: EditorStore, original: TraceView) {
  const session = useRef<Session | null>(null);
  const [running, setRunning] = useState(false);

  function settle(restore = false) {
    const s = session.current;
    if (!s) return false;
    session.current = null;
    if (s.frame !== undefined) cancelAnimationFrame(s.frame);
    setRunning(false);
    if (restore && playing(store, s))
      store.run((state, env) => restoreTrace(state, env, s.original));
    else if (store.current().drag?.before === s.before) store.apply({ kind: 'dragEnd' });
    return true;
  }

  const stop = () => {
    settle();
  };
  useStopEvents(settle);

  function start(driver: number): Session | undefined {
    stop();
    if (store.current().drag || !store.apply({ kind: 'dragStart', id: driver }).ok) return;
    const drag = store.current().drag;
    if (!drag) return;
    const s = { before: drag.before, original };
    session.current = s;
    return s;
  }

  function move(t: number) {
    return store.run((s, env) => moveTrace(s, env, { id: original.id }, t));
  }

  function sweep(driver: number, from: number, cyclic: boolean) {
    if (running) {
      stop();
      return;
    }
    const s = start(driver);
    if (!s) return;
    setRunning(true);
    const begin = performance.now();
    const tick = (now: number) => {
      if (s !== session.current) return;
      if (!playing(store, s)) {
        stop();
        return;
      }
      const elapsed = Math.max(0, now - begin) / 5500;
      if (elapsed >= (cyclic ? 1 : 2)) {
        settle(true);
        return;
      }
      move(playFrame(from, elapsed, cyclic));
      s.frame = requestAnimationFrame(tick);
    };
    s.frame = requestAnimationFrame(tick);
  }
  return { start, stop, move, running, sweep };
}

/** A click elsewhere settles the current frame before any action, including Undo.
 * This also lets users interrupt with a keystroke, a tab change, or the device back button. */
function useStopEvents(stop: (restore?: boolean) => boolean) {
  const latest = useRef(stop);
  useEffect(() => {
    latest.current = stop;
  });
  useEffect(() => {
    const finish = () => {
      latest.current();
    };
    const other = (e: Event) => {
      if (e instanceof KeyboardEvent && e.key === 'Escape' && latest.current(true)) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      if (e.target instanceof Element && e.target.closest('[data-trace-play]')) return;
      finish();
    };
    window.addEventListener('pointerdown', other, true);
    window.addEventListener('keydown', other, true);
    window.addEventListener('blur', finish);
    document.addEventListener('visibilitychange', finish);
    return () => {
      window.removeEventListener('pointerdown', other, true);
      window.removeEventListener('keydown', other, true);
      window.removeEventListener('blur', finish);
      document.removeEventListener('visibilitychange', finish);
      finish();
    };
  }, []);
}

function Solutions({ store, view }: PlaybackProps) {
  if (!view.solutions || view.solutions.length < 2) return null;
  return (
    <div className="trace-choices" role="group" aria-label="Possible positions">
      <span>Positions</span>
      {view.solutions.map((t, i) => (
        <button
          key={t}
          type="button"
          aria-pressed={view.fraction === t}
          onClick={() => store.run((s, env) => moveTrace(s, env, view, t))}
        >
          {i + 1}
        </button>
      ))}
    </div>
  );
}

export function TracePlayback(props: PlaybackProps) {
  const { store, state, view } = props;
  const control = usePlayback(store, view);
  const plan = tracePlan(state.doc, state.values, view.id);
  if (typeof plan === 'string') return <p>{plan}</p>;
  const name = findObject(state.doc, plan.driver)?.name ?? 'point';
  const fraction = traceFraction(state, plan, view.fraction);
  const pct = Math.round(fraction * 100);
  return (
    <>
      <div className="trace-motion" data-running={control.running}>
        <button
          data-trace-play=""
          type="button"
          className="btn-primary trace-primary"
          title="Preview the full motion. Pause to keep a position, or press Escape to restore the start."
          onClick={() => {
            control.sweep(plan.driver, fraction, plan.cyclic);
          }}
        >
          {control.running ? 'Pause' : 'Sweep ' + name}
        </button>
        <input
          type="range"
          aria-label={'Position of ' + name}
          aria-valuetext={String(pct) + '%'}
          min={0}
          max={1000}
          step={1}
          value={Math.round(fraction * 1000)}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            control.start(plan.driver);
          }}
          onLostPointerCapture={control.stop}
          onPointerCancel={control.stop}
          onBlur={control.stop}
          onPointerUp={control.stop}
          onChange={(e) => control.move(e.currentTarget.valueAsNumber / 1000)}
        />
        <span>{pct}%</span>
      </div>
      <Solutions {...props} />
    </>
  );
}
