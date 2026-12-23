import { useEffect, useRef, type PointerEvent } from 'react';
import { MAX_STROKE_POINTS, type InkStroke } from '@geomira/kernel/ink';
import type { Document } from '@geomira/kernel/document';
import { toWorld, type Vec2, type View } from '@geomira/scene/viewport';
import { logicalPoint } from './surface-coordinates';
import type { EditorStore } from './store';
import { useScreenColour } from './theme';

export type Pen = Pick<InkStroke, 'color' | 'width'>;
export const DEFAULT_PEN: Pen = { color: '#222222', width: 3 };

export function PenControls({ pen, change }: { pen: Pen; change: (next: Pen) => void }) {
  const screen = useScreenColour();
  return (
    <div className="tool-hint" role="group" aria-label="Draw settings">
      {Object.entries({ Black: '#222222', Red: '#c72537', Blue: '#215dcc', Green: '#178045' }).map(
        ([name, color]) => (
          <button
            type="button"
            key={name}
            className="pen-swatch"
            aria-label={name + ' pen'}
            title={name + ' pen'}
            aria-pressed={pen.color === color}
            style={{ backgroundColor: screen(color) }}
            onClick={() => {
              change({ ...pen, color });
            }}
          />
        ),
      )}
      <label>
        Colour{' '}
        <input
          type="color"
          value={pen.color}
          onChange={(e) => {
            change({ ...pen, color: e.target.value });
          }}
        />
      </label>
      <label>
        Width{' '}
        <select
          value={pen.width}
          onChange={(e) => {
            change({ ...pen, width: Number(e.target.value) });
          }}
        >
          {[1, 3, 5, 8, 12, 24].map((n) => (
            <option key={n} value={n}>
              {n} px
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}

interface Gesture {
  id: number;
  doc: Document;
  view: View;
  pen: Pen;
  points: Vec2[];
  last: Vec2 | null;
}

function sameView(a: View, b: View | null): boolean {
  return (
    !!b &&
    a.size.width === b.size.width &&
    a.size.height === b.size.height &&
    a.viewport.zoom === b.viewport.zoom &&
    a.viewport.cx === b.viewport.cx &&
    a.viewport.cy === b.viewport.cy
  );
}

function useCapture(doc: Document, view: View | null, active: boolean) {
  const gesture = useRef<Gesture | null>(null);
  const line = useRef<SVGPolylineElement>(null);
  const cancel = () => {
    gesture.current = null;
    line.current?.points.clear();
  };
  useEffect(() => {
    if (!active) return;
    const escape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') cancel();
    };
    window.addEventListener('keydown', escape, true);
    window.addEventListener('blur', cancel);
    return () => {
      cancel();
      window.removeEventListener('keydown', escape, true);
      window.removeEventListener('blur', cancel);
    };
  }, [active]);
  useEffect(() => {
    const g = gesture.current;
    if (g && (g.doc !== doc || !sameView(g.view, view))) cancel();
  }, [doc, view]);

  return { gesture, line, cancel };
}
type Capture = ReturnType<typeof useCapture>;
function sampleStroke(
  e: PointerEvent<HTMLCanvasElement>,
  end: boolean,
  capture: Capture,
  store: EditorStore,
  view: View | null,
) {
  const { gesture, line, cancel } = capture;
  const g = gesture.current;
  if (!g || g.id !== e.pointerId || !line.current || !view) return;
  if (store.current().doc !== g.doc || !sameView(g.view, view)) {
    cancel();
    return;
  }
  const at = logicalPoint(
    { x: e.clientX, y: e.clientY },
    e.currentTarget.getBoundingClientRect(),
    view.size,
  );
  if (!at) return;
  const distance = g.last ? Math.hypot(at.x - g.last.x, at.y - g.last.y) : Infinity;
  if (distance === 0 || (!end && distance < 2)) return;
  if (g.points.length === MAX_STROKE_POINTS) {
    cancel();
    store.setNotice({
      tone: 'refusal',
      text: 'This stroke is too long. Draw it in shorter strokes.',
    });
    return;
  }
  const pt = line.current.ownerSVGElement?.createSVGPoint();
  if (!pt) return;
  pt.x = at.x;
  pt.y = at.y;
  line.current.points.appendItem(pt);
  g.points.push(toWorld(view, at));
  g.last = at;
}

/** The stroke while it is drawn, in the colour the canvas will give it. */
function InkPreview({ view, pen, line }: { view: View; pen: Pen; line: Capture['line'] }) {
  const screen = useScreenColour();
  return (
    <svg
      className="ink-preview"
      aria-hidden="true"
      viewBox={`0 0 ${String(view.size.width)} ${String(view.size.height)}`}
      preserveAspectRatio="none"
    >
      <polyline
        ref={line}
        fill="none"
        stroke={screen(pen.color)}
        strokeWidth={pen.width}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function preview(active: boolean, view: View | null, pen: Pen, line: Capture['line']) {
  return active && view && <InkPreview view={view} pen={pen} line={line} />;
}

/** Pointer moves update the overlay. Only releasing the pointer commits to history. */
export function useDrawGesture(store: EditorStore, view: View | null, pen: Pen, active: boolean) {
  const capture = useCapture(store.current().doc, view, active);
  const { gesture, line, cancel } = capture;
  const events = {
    onPointerDown: (e: PointerEvent<HTMLCanvasElement>) => {
      if (!e.isPrimary) {
        cancel();
        return;
      }
      if (e.button !== 0 || !view || gesture.current) return;
      e.currentTarget.focus({ preventScroll: true });
      // A blur may have just committed a pending Text edit.
      gesture.current = {
        id: e.pointerId,
        doc: store.current().doc,
        view,
        pen,
        points: [],
        last: null,
      };
      e.currentTarget.setPointerCapture(e.pointerId);
      sampleStroke(e, false, capture, store, view);
    },
    onPointerMove: (e: PointerEvent<HTMLCanvasElement>) => {
      sampleStroke(e, false, capture, store, view);
    },
    onPointerUp: (e: PointerEvent<HTMLCanvasElement>) => {
      sampleStroke(e, true, capture, store, view);
      const g = gesture.current;
      if (!g || e.pointerId !== g.id) return;
      cancel();
      if (g.points.length && store.current().tool === 'draw')
        store.apply({ kind: 'addStroke', stroke: { ...g.pen, points: g.points } });
    },
    onLostPointerCapture: (e: PointerEvent<HTMLCanvasElement>) => {
      if (gesture.current?.id === e.pointerId) cancel();
    },
    onPointerCancel: cancel,
  };
  return { events, overlay: preview(active, view, pen, line) };
}
