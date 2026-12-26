import { useMemo } from 'react';
import type { EditorState } from '@geomira/editor/state';
import type { ClaimStanding } from '@geomira/scene/claim-colour';
import type { PlacedLabel } from '@geomira/scene/types';
import type { Size } from '@geomira/scene/viewport';
import { exportFrame } from '@geomira/export/frame';
import { EXPORT_THEME, warningText } from '@geomira/export/paint';
import { toSvg } from '@geomira/export/svg';
import { currentStandings } from '../claim-current';
import { BoxContent, boxCss } from '../TextBoxes';
import type { Diagram } from './model';

type Standings = ReadonlyMap<number, ClaimStanding>;

export function diagramFrame(
  state: EditorState,
  size: Size,
  block: Diagram,
  standings: Standings = new Map(),
) {
  const doc = {
    ...state.doc,
    meta: {},
    // The section already carries its camera, layers and public caption.
    views: [],
    layers: state.doc.layers.map((l) => ({ ...l, visible: block.layers.includes(l.id) })),
    strokes: block.ink ? (state.doc.strokes ?? []) : [],
    claims: block.marks ? state.doc.claims : [],
  };
  const result = exportFrame(doc, state.values.values, {
    standings,
    view: { size, viewport: block.viewport },
    theme: { ...EXPORT_THEME, paper: '#ffffff' },
  });
  if (!result.ok) return result;
  // Keep a masked answer out of the SVG and HTML, including accessible text.
  const { scene, display } = result.frame;
  return {
    ok: true as const,
    frame: {
      ...result.frame,
      scene: { ...scene, primitives: scene.primitives.filter((p) => p.style.opacity > 0) },
      display: {
        ...display,
        items: display.items.filter((p) => p.style.opacity > 0),
        labels: display.labels.filter((l) => l.opacity > 0),
      },
    },
  };
}

function figureContent(state: EditorState, size: Size, block: Diagram, standings: Standings) {
  const f = diagramFrame(state, size, block, standings);
  if (!f.ok) return f;
  const frame = f.frame;
  const svg = toSvg({
    ...frame,
    display: {
      ...frame.display,
      labels: frame.display.labels.filter((l) => !l.box && block.labels),
    },
  });
  return {
    ok: true as const,
    svg: svg.text.slice(svg.text.indexOf('<svg')),
    warnings: svg.warnings.map(warningText),
    boxes: block.boxes ? frame.display.labels.filter((l) => l.box) : [],
  };
}

function FigureBoxes({ boxes, size }: { boxes: readonly PlacedLabel[]; size: Size }) {
  return boxes.length ? (
    <svg
      className="pdf-boxes"
      viewBox={`0 0 ${String(size.width)} ${String(size.height)}`}
      aria-hidden="true"
    >
      {boxes.map(
        (l) =>
          l.box && (
            <foreignObject
              key={l.id}
              x={l.at.x}
              y={l.at.y}
              width={Math.max(1, size.width - l.at.x)}
              height={Math.max(1, size.height - l.at.y)}
            >
              <div
                className="pdf-box"
                style={{
                  ...boxCss({ x: 0, y: 0 }, l.box.style, l.color, 1),
                  opacity: l.opacity,
                }}
              >
                <BoxContent text={l.text} />
              </div>
            </foreignObject>
          ),
      )}
    </svg>
  ) : null;
}

function Problem({ id, text }: { id: number; text: string }) {
  return (
    <p data-section={id} data-problem={text}>
      {text}
    </p>
  );
}

/** Resizing a diagram lays it out again and again; its claims are judged once. */
function useStandings({ doc, values: { registry } }: EditorState) {
  return useMemo(() => currentStandings(doc, registry), [doc, registry]);
}

export function DiagramFigure({
  state,
  size,
  block,
  number,
  maxWidth,
}: {
  state: EditorState;
  size: Size;
  block: Diagram;
  number: number;
  maxWidth: number;
}) {
  const widthMm = (maxWidth * block.width) / 100;
  const printSize = useMemo(() => {
    const width = (widthMm * 96) / 25.4;
    return { width, height: (width * size.height) / size.width };
  }, [widthMm, size]);
  const standings = useStandings(state);
  // Keep the world's visible rectangle, but lay out labels and strokes in paper pixels.
  const result = useMemo(
    () =>
      figureContent(
        state,
        printSize,
        {
          ...block,
          viewport: {
            ...block.viewport,
            zoom: (block.viewport.zoom * printSize.width) / size.width,
          },
        },
        standings,
      ),
    [state, printSize, block, size, standings],
  );
  const { id } = block;
  if (!result.ok) return <Problem id={id} text={result.problem} />;
  return (
    <figure data-section={block.id} style={{ width: `${String(widthMm)}mm` }}>
      <div
        className="pdf-art"
        aria-label={`Diagram ${String(number)}`}
        style={{ aspectRatio: `${String(size.width)}/${String(size.height)}` }}
      >
        <div className="pdf-vector" dangerouslySetInnerHTML={{ __html: result.svg }} />
        <FigureBoxes boxes={result.boxes} size={printSize} />
        <span className="pdf-resize" aria-hidden="true" title="Drag to resize diagram">
          ↘
        </span>
      </div>
      {block.caption.trim() && (
        <figcaption>
          Figure {number}. <BoxContent text={block.caption} />
        </figcaption>
      )}
      {result.warnings.length > 0 && <span hidden data-warning={result.warnings.join('\n')} />}
    </figure>
  );
}
