import { useEffect, useMemo, useRef, useState, type PointerEvent } from 'react';
import {
  applyMove,
  MOVE_DECIMALS,
  refineMove,
  scanMove,
  type MoveProblem,
  type MovePlot,
} from '@geomira/editor/move-such-that';
import { toWorld, toScreen, worldRect, type View, type Vec2 } from '@geomira/scene/viewport';
import { pathData } from './move-path';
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
const label = (q: Vec2) =>
  '(' + q.x.toFixed(MOVE_DECIMALS) + ', ' + q.y.toFixed(MOVE_DECIMALS) + ')';
export function LocusSwatch({ index }: { index: number }) {
  return (
    <svg aria-hidden="true" width="36" height="8" className="move-swatch">
      <path className={'locus-' + String(index)} d="M2 4H34" />
    </svg>
  );
}
function nearMarker(roots: Vec2[], pos: Vec2, zoom: number) {
  let nearest: Vec2 | undefined,
    radius = 8;
  for (const q of roots) {
    const pixels = Math.hypot(q.x - pos.x, q.y - pos.y) * zoom;
    if (pixels <= radius) {
      radius = pixels;
      nearest = q;
    }
  }
  return nearest;
}
interface Expansion {
  expanded: boolean;
  toggle: () => void;
}
// Zooming changes the search domain. Reset the plot and selection, but keep
// the legend out of the way if the user minimized it to see a crossing.
export function MovePreview(props: Props) {
  const [expanded, setExpanded] = useState(true);
  const toggle = () => {
    setExpanded((value) => !value);
  };
  return <Plot key={JSON.stringify(props.view)} {...props} expanded={expanded} toggle={toggle} />;
}

function Plot({ store, view, search, back, close, expanded, toggle }: Props & Expansion) {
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
    if (!local || !plot) return;
    const pos = toWorld(view, local);
    const root = nearMarker(plot.roots, pos, zoom) ?? refineMove(p.sample, box, pos);
    if (root) {
      setChosen(root);
      setError('');
    } else setError('No solution found near that position.');
  }
  function snap() {
    if (!at) return;
    const result = store.run((state, env) => applyMove(state, env, p, at));
    if (!result.ok) setError(result.reason);
  }
  return (
    <>
      <LocusMap {...{ view, paths, plot, screen, pick, store }} />
      <PreviewCard
        {...{ store, p, lines, plot, at, chosen, error, back, close, snap, expanded, toggle }}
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
      onPointerDown={(e) => {
        if (!e.isPrimary || e.button !== 0) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        pick(e);
      }}
      onPointerMove={(e) => {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) pick(e);
      }}
      onPointerUp={(e) => {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          pick(e);
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      }}
    >
      <rect className="move-veil" width="100%" height="100%" />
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
interface CardProps extends Expansion {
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
function FoundPositions({
  plot,
  at,
  chosen,
  select,
}: Pick<CardProps, 'plot' | 'at' | 'chosen' | 'select'>) {
  if (!plot || plot.roots.length < 2) return null;
  return (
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
  );
}

function PreviewHeader({ name, expanded, toggle }: Expansion & { name: string | undefined }) {
  return (
    <header>
      <strong>
        Move {name}
        {expanded && ' such that'}
      </strong>
      <button
        type="button"
        aria-expanded={expanded}
        aria-label={expanded ? 'Minimize preview' : 'Expand preview'}
        onClick={toggle}
      >
        <svg width="16" height="16" aria-hidden="true" viewBox="0 0 16 16">
          <path
            d={expanded ? 'M3 10l5-5 5 5' : 'M3 6l5 5 5-5'}
            stroke="currentColor"
            strokeWidth="1.6"
            fill="none"
          />
        </svg>
      </button>
    </header>
  );
}
function PreviewCard(props: CardProps) {
  const { store, p, lines, plot, at, error, back, close, snap, expanded, toggle } = props;
  const name = store.current().doc.objects.find((o) => o.id === p.id)?.name;
  return (
    <section className="move-preview" aria-label="Move such that preview">
      <PreviewHeader name={name} expanded={expanded} toggle={toggle} />
      {expanded && (
        <>
          <div className="move-legend">
            {lines.map((line, i) => (
              <div className="move-key" key={i}>
                <LocusSwatch index={i} />
                <span>
                  {line}
                  {plot?.segments[i]?.length === 0 && (
                    <span className="move-empty"> (no curve found)</span>
                  )}
                </span>
              </div>
            ))}
          </div>
          <span role="status">
            {!plot
              ? 'Searching the visible region…'
              : error ||
                (at
                  ? 'Approximate position ' + label(at) + '. Exact claims can still fail.'
                  : 'No solution found in this view.')}
          </span>
          {plot && <small>Click or drag on the plot to refine a position.</small>}
          <FoundPositions {...props} />
          <footer>
            <button onClick={back}>Edit conditions</button>
            <button onClick={close}>Cancel</button>
            <button className="btn-primary move-snap" disabled={!at || !!error} onClick={snap}>
              Snap point
            </button>
          </footer>
        </>
      )}
    </section>
  );
}
