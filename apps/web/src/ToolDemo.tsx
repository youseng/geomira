import { useLayoutEffect, useMemo, useRef } from 'react';
import { createRegistry } from '@geomira/kernel/registry';
import { toolDemo } from '@geomira/editor/tool-demo';
import type { ToolId } from '@geomira/editor/tool-state';
import { sceneBounds } from '@geomira/scene/bounds';
import { layout, type Path } from '@geomira/scene/display';
import type { Scene } from '@geomira/scene/types';
import { fitViewport, type Vec2 } from '@geomira/scene/viewport';
import { spotOf } from './selbar-place';

const SIZE = { width: 264, height: 118 };
const MARGIN = 20;
/** One pick takes this long, then the result stays a little before the second round (ms). */
const STEP_MS = 750;
const REST_MS = 1300;
const ROUNDS = 2;

const n = (x: number) => String(Math.round(x * 100) / 100);

/** SVG path data of one drawn path. An arc is short segments: the picture is small. */
function pathData(p: Path): string {
  const line = (pts: readonly Vec2[]) =>
    pts.map((q, i) => `${i === 0 ? 'M' : 'L'}${n(q.x)} ${n(q.y)}`).join('');
  if (p.kind === 'poly') return line(p.pts) + (p.closed ? 'Z' : '');
  const [from, to] = p.kind === 'dot' ? [0, 2 * Math.PI] : [p.from, p.to];
  const pts = Array.from({ length: 65 }, (_, i) => {
    const a = from + ((to - from) * i) / 64;
    return { x: p.c.x + p.r * Math.cos(a), y: p.c.y - p.r * Math.sin(a) };
  });
  return line(pts);
}

function useDemo(tool: ToolId) {
  const registry = useMemo(() => createRegistry(), []);
  return useMemo(() => {
    const demo = toolDemo(tool, { registry });
    if (demo === undefined) return null;
    const all: Scene = {
      ...demo.sample,
      primitives: [...demo.sample.primitives, ...demo.made.primitives],
    };
    const view = { size: SIZE, viewport: fitViewport(sceneBounds(all), SIZE, MARGIN) };
    const paths = (scene: Scene) =>
      layout(scene, view).items.flatMap((i) =>
        i.paths.map((p) => ({ id: i.id, dot: p.kind === 'dot', d: pathData(p), path: p })),
      );
    const sample = paths(demo.sample);
    const spots = demo.picks.flatMap((id) => {
      const path = sample.find((p) => p.id === id)?.path;
      return (path === undefined ? undefined : spotOf(path, SIZE)) ?? [];
    });
    return { sample, made: paths(demo.made), spots };
  }, [tool, registry]);
}

/**
 * Runs the picks: the pointer goes to each spot, its number appears, then the result. Two
 * rounds, then the finished picture stays, which is also all that is drawn when the reader
 * asked for less motion.
 */
function useRounds(spots: readonly Vec2[]) {
  const ref = useRef<SVGSVGElement>(null);
  useLayoutEffect(() => {
    const svg = ref.current;
    const first = spots[0];
    if (svg === null || first === undefined) return undefined;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const total = spots.length * STEP_MS + REST_MS;
    const timing = { duration: total, iterations: ROUNDS };
    const appear = (el: Element, at: number) =>
      el.animate(
        [
          { opacity: 0, offset: 0 },
          { opacity: 0, offset: Math.max(0, at - 60) / total },
          { opacity: 1, offset: at / total },
          { opacity: 1, offset: 1 },
        ],
        timing,
      );
    const start = { x: SIZE.width / 2, y: SIZE.height - 8 };
    const move = (p: Vec2) => `translate(${n(p.x)}px, ${n(p.y)}px)`;
    const stops = spots.flatMap((p, i) => [
      { transform: move(p), opacity: 1, offset: ((i + 0.7) * STEP_MS) / total },
      { transform: move(p), opacity: 1, offset: ((i + 1) * STEP_MS) / total },
    ]);
    const last = spots.at(-1) ?? first;
    const running = [
      ...[...svg.querySelectorAll('[data-pick]')].map((el, i) => appear(el, (i + 0.8) * STEP_MS)),
      ...[...svg.querySelectorAll('.demo-made')].map((el) => appear(el, spots.length * STEP_MS)),
      ...[...svg.querySelectorAll('.demo-pointer')].map((el) =>
        el.animate(
          [
            { transform: move(start), opacity: 1, offset: 0 },
            ...stops,
            { transform: move(last), opacity: 0, offset: (total - REST_MS / 2) / total },
            { transform: move(last), opacity: 0, offset: 1 },
          ],
          timing,
        ),
      ),
    ];
    return () => {
      for (const a of running) a.cancel();
    };
  }, [spots]);
  return ref;
}

/**
 * The tool card's picture (ADR-0275): where to click on a small sample figure, in order, and
 * what appears. Decorative: the card's list of picks says the same in words.
 */
export function ToolDemo({ tool }: { tool: ToolId }) {
  const demo = useDemo(tool);
  return demo === null ? null : <Picture demo={demo} />;
}

function Picture({ demo }: { demo: NonNullable<ReturnType<typeof useDemo>> }) {
  const ref = useRounds(demo.spots);
  const draw = (list: typeof demo.sample) =>
    list.map((p, i) => <path key={i} className={p.dot ? 'demo-dot' : 'demo-line'} d={p.d} />);
  return (
    <svg
      ref={ref}
      className="tool-demo"
      viewBox={`0 0 ${String(SIZE.width)} ${String(SIZE.height)}`}
      aria-hidden="true"
      focusable="false"
    >
      <g className="demo-sample">{draw(demo.sample)}</g>
      <g className="demo-made">{draw(demo.made)}</g>
      {demo.spots.map((p, i) => (
        <g key={i} data-pick={i + 1} className="demo-pick">
          <circle cx={p.x} cy={p.y} r="6.5" />
          <text x={p.x + 9} y={p.y - 7}>
            {i + 1}
          </text>
        </g>
      ))}
      <path className="demo-pointer" d="M0 0v13l3.2-2.9 2.3 5 2.2-1-2.3-4.9H10Z" opacity="0" />
    </svg>
  );
}
