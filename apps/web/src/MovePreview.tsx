import { useEffect, useMemo, useRef, useState, type PointerEvent } from 'react';
import {
  applyMove,
  refineMove,
  scanMove,
  type MoveProblem,
  type MovePlot,
} from '@geomira/editor/move-such-that';
import { toWorld, toScreen, worldRect, type View, type Vec2 } from '@geomira/scene/viewport';
import { useWheelZoom } from './surface';
import { logicalPoint } from './surface-coordinates';
import type { EditorStore } from './store';

interface Props {
  store: EditorStore;
  view: View;
  search: { p: MoveProblem; lines: string[] };
  back: () => void;
  close: () => void;
}
function usePlot(p: MoveProblem, box: ReturnType<typeof worldRect>, count: number) {
  const [plot, setPlot] = useState<MovePlot | null>(null);
  useEffect(() => {
    const work = scanMove(p.sample, box, p.start, count);
    let timer = window.setTimeout(tick, 0);
    function tick() {
      const until = performance.now() + 9;
      do {
        const batch = work.next();
        if (batch.done) {
          setPlot(batch.value);
          return;
        }
      } while (performance.now() < until);
      timer = window.setTimeout(tick, 0);
    }
    return () => {
      window.clearTimeout(timer);
    };
  }, [p, box, count]);
  return plot;
}
const label = (q: Vec2) => '(' + q.x.toFixed(10) + ', ' + q.y.toFixed(10) + ')';
function pathData(segments: MovePlot['segments'][number], view: View) {
  return segments
    .map(([a, b]) => {
      const p = toScreen(view, a),
        q = toScreen(view, b);
      return (
        'M' + p.x.toFixed(2) + ' ' + p.y.toFixed(2) + 'L' + q.x.toFixed(2) + ' ' + q.y.toFixed(2)
      );
    })
    .join('');
}
export function MovePreview({ store, view, search, back, close }: Props) {
  const { p, lines } = search;
  const { cx, cy, zoom } = view.viewport,
    { width, height } = view.size;
  const box = useMemo(
    () => worldRect({ size: { width, height }, viewport: { cx, cy, zoom } }, 0),
    [width, height, cx, cy, zoom],
  );
  const plot = usePlot(p, box, lines.length);
  const [chosen, setChosen] = useState<Vec2>();
  const [error, setError] = useState('');
  const at = chosen ?? plot?.roots[0];
  const screen = at ? toScreen(view, at) : null;
  const paths = useMemo(
    () =>
      plot?.segments.map((s) =>
        pathData(s, { size: { width, height }, viewport: { cx, cy, zoom } }),
      ),
    [plot, width, height, cx, cy, zoom],
  );
  function pick(e: PointerEvent<SVGSVGElement>) {
    const local = logicalPoint(
      { x: e.clientX, y: e.clientY },
      e.currentTarget.getBoundingClientRect(),
      view.size,
    );
    if (!local || !plot || e.button !== 0) return;
    const pos = toWorld(view, local);
    const nearby = plot.roots.find((q) => Math.hypot(q.x - pos.x, q.y - pos.y) * zoom <= 8);
    const root = nearby ?? refineMove(p.sample, box, pos);
    if (root) {
      setChosen(root);
      setError('');
    } else setError('No solution found near that position.');
  }
  function snap() {
    if (!at) return;
    const result = store.run((state, env) => applyMove(state, env, p, at));
    if (result.ok) close();
    else setError(result.reason);
  }
  return (
    <>
      <LocusMap {...{ view, paths, plot, screen, pick, store }} />
      <PreviewCard
        {...{ store, p, lines, plot, at, chosen, error, back, close, snap }}
        select={(q) => {
          setChosen(q);
          setError('');
        }}
      />
    </>
  );
}
function LocusMap({
  view,
  paths,
  plot,
  screen,
  pick,
  store,
}: {
  view: View;
  paths: string[] | undefined;
  plot: MovePlot | null;
  screen: Vec2 | null;
  pick: (e: PointerEvent<SVGSVGElement>) => void;
  store: EditorStore;
}) {
  const ref = useRef<SVGSVGElement>(null);
  useWheelZoom(ref, store, view.size);
  const { width, height } = view.size;
  return (
    <svg
      ref={ref}
      className="move-map"
      aria-label="Condition loci"
      role="img"
      viewBox={['0', '0', width, height].join(' ')}
      onPointerDown={pick}
    >
      {paths?.map((d, i) => (
        <path key={i} className={'move-locus locus-' + String(i)} d={d} />
      ))}
      {plot?.roots.map((q, i) => {
        const v = toScreen(view, q);
        return <circle className="move-root" key={i} cx={v.x} cy={v.y} r={4} />;
      })}
      {screen && <circle className="move-chosen" cx={screen.x} cy={screen.y} r={8} />}
    </svg>
  );
}
interface CardProps {
  store: EditorStore;
  p: MoveProblem;
  lines: string[];
  plot: MovePlot | null;
  at: Vec2 | undefined;
  chosen: Vec2 | undefined;
  error: string;
  back: () => void;
  close: () => void;
  snap: () => void;
  select: (q: Vec2 | undefined) => void;
}
function PreviewCard({
  store,
  p,
  lines,
  plot,
  at,
  chosen,
  error,
  back,
  close,
  snap,
  select,
}: CardProps) {
  return (
    <section className="move-preview" aria-label="Move such that preview">
      <strong>Move {store.current().doc.objects.find((o) => o.id === p.id)?.name} such that</strong>
      {lines.map((line, i) => (
        <div className="move-key" key={i}>
          <i className={'locus-' + String(i)} />
          {line}
        </div>
      ))}
      <span role="status">
        {!plot
          ? 'Searching the visible region…'
          : error || (at ? 'Numerical solution ' + label(at) : 'No solution found in this view.')}
      </span>
      {plot && <small>Click the plot to refine a position.</small>}
      {plot && plot.roots.length > 1 && (
        <label>
          Found positions{' '}
          <select
            aria-label="Found positions"
            value={at ? plot.roots.indexOf(at) : -1}
            onChange={(e) => {
              select(plot.roots[Number(e.target.value)]);
            }}
          >
            {chosen && !plot.roots.includes(chosen) && <option value={-1}>Clicked position</option>}
            {plot.roots.map((q, i) => (
              <option key={i} value={i}>
                {label(q)}
              </option>
            ))}
          </select>
        </label>
      )}
      <footer>
        <button onClick={back}>Edit conditions</button>
        <button onClick={close}>Cancel</button>
        <button className="move-snap" disabled={!at || !!error} onClick={snap}>
          Snap point
        </button>
      </footer>
    </section>
  );
}
