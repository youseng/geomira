import { useRef } from 'react';
import type { EditorState } from '@geomira/editor/state';
import { sceneBounds } from '@geomira/scene/bounds';
import { fitViewport, zoomViewport, type Size } from '@geomira/scene/viewport';
import { savedCamera } from '../present/camera';
import { diagramFrame } from './DiagramFigure';
import { sectionLabel, sourceOffset, type Diagram, type Section, type Writing } from './model';
import './section-list.css';

export function Check({
  label,
  on,
  change,
}: {
  label: string;
  on: boolean;
  change: (on: boolean) => void;
}) {
  return (
    <label className="pdf-check">
      <input
        type="checkbox"
        checked={on}
        onChange={(e) => {
          change(e.target.checked);
        }}
      />
      {label}
    </label>
  );
}

function FigureLayers({
  block,
  state,
  size,
  patch,
}: {
  block: Diagram;
  state: EditorState;
  size: Size;
  patch: (p: Partial<Diagram>) => void;
}) {
  return (
    <>
      <fieldset>
        <legend>Diagram layers</legend>
        {state.doc.layers.map((l) => (
          <Check
            key={l.id}
            label={'Layer ' + l.name}
            on={block.layers.includes(l.id)}
            change={(on) => {
              patch({
                layers: on ? [...block.layers, l.id] : block.layers.filter((id) => id !== l.id),
              });
            }}
          />
        ))}
      </fieldset>
      {state.doc.views.length > 0 && (
        <label>
          Apply saved view
          <select
            value=""
            onChange={(e) => {
              const view = state.doc.views.find((v) => v.name === e.target.value);
              if (!view) return;
              const viewport = savedCamera(view, size, block.viewport);
              patch({
                viewport,
                prepared: viewport,
                layers: state.doc.layers
                  .filter((l) => view.layerVisibility[l.id] ?? l.visible)
                  .map((l) => l.id),
              });
            }}
          >
            <option value="">Choose a view…</option>
            {state.doc.views.map((v) => (
              <option key={v.name}>{v.name}</option>
            ))}
          </select>
        </label>
      )}
    </>
  );
}
function FigureFraming({
  block,
  size,
  state,
  patch,
}: {
  block: Diagram;
  size: Size;
  state: EditorState;
  patch: (p: Partial<Diagram>) => void;
}) {
  const zoom = (factor: number) => {
    patch({
      viewport: zoomViewport(
        { viewport: block.viewport, size },
        { x: size.width / 2, y: size.height / 2 },
        factor,
      ),
    });
  };
  function fit() {
    const result = diagramFrame(state, size, block);
    if (result.ok) patch({ viewport: fitViewport(sceneBounds(result.frame.scene), size, 40) });
  }
  return (
    <>
      <FigureSize block={block} patch={patch} />
      <div className="pdf-buttons">
        <button
          onClick={() => {
            zoom(1.25);
          }}
        >
          Zoom in
        </button>
        <button
          onClick={() => {
            zoom(0.8);
          }}
        >
          Zoom out
        </button>
        <button onClick={fit}>Fit layers</button>
        <button
          onClick={() => {
            patch({ viewport: block.prepared ?? state.viewport });
          }}
        >
          Reset framing
        </button>
      </div>
      <p className="pdf-hint">
        Drag to frame the diagram. Drag its lower-right corner to resize it. Arrow keys pan a
        focused diagram.
      </p>
    </>
  );
}
function FigureControls({
  block,
  change,
  state,
  size,
}: {
  block: Diagram;
  change: (s: Section) => void;
  state: EditorState;
  size: Size;
}) {
  const patch = (p: Partial<Diagram>) => {
    change({ ...block, ...p });
  };
  return (
    <>
      <FigureFraming {...{ block, size, state, patch }} />
      <FigureLayers block={block} state={state} size={size} patch={patch} />
      <div className="pdf-checks">
        {(
          [
            ['ink', 'Freehand drawing'],
            ['labels', 'Labels'],
            ['boxes', 'Diagram text boxes'],
            ['marks', 'Claim marks'],
          ] as const
        ).map(([key, label]) => (
          <Check
            key={key}
            label={label}
            on={block[key]}
            change={(v) => {
              patch({ [key]: v });
            }}
          />
        ))}
      </div>
    </>
  );
}

interface SectionsProps {
  sections: Section[];
  selected: number;
  select: (id: number) => void;
  change: (s: Section) => void;
  add: (kind: Section['kind'], at?: number) => void;
  addViews: () => void;
  move: (offset: number) => void;
  remove: () => void;
  state: EditorState;
  size: Size;
}
function WritingControls({ p, block }: { p: SectionsProps; block: Writing }) {
  const editor = useRef<HTMLTextAreaElement>(null);
  return (
    <>
      <label>
        Section Markdown
        <textarea
          id="pdf-section-editor"
          rows={6}
          ref={editor}
          value={block.source}
          onChange={(e) => {
            p.change({ ...block, source: e.target.value });
          }}
        />
      </label>
      <button
        onClick={() => {
          const caret = editor.current?.selectionStart;
          p.add(
            'diagram',
            caret === undefined ? block.source.length : sourceOffset(block.source, caret),
          );
        }}
      >
        Insert diagram at cursor
      </button>
    </>
  );
}
function SectionList({ sections, selected, select }: SectionsProps) {
  if (sections.length === 0) return <p className="pdf-hint">Add a section to get started.</p>;
  return (
    <select
      aria-label="Edit section"
      className="pdf-section-list"
      size={Math.max(2, Math.min(5, sections.length))}
      value={selected}
      onChange={(e) => {
        select(Number(e.target.value));
      }}
    >
      {sections.map((s, i) => {
        const label = sectionLabel(s, i);
        return (
          <option key={s.id} value={s.id} title={label} data-hidden={!s.visible}>
            {label}
          </option>
        );
      })}
    </select>
  );
}

const additions = [
  ['diagram', 'Add diagram'],
  ['writing', 'Add write-up'],
  ['break', 'New page'],
] as const;

export function SectionControls(p: SectionsProps) {
  const index = p.sections.findIndex((s) => s.id === p.selected),
    block = p.sections[index];
  return (
    <fieldset id="pdf-sections">
      <legend>Sections</legend>
      <SectionList {...p} />
      <div className="pdf-buttons pdf-section-actions">
        {additions.map(([kind, label]) => (
          <button
            type="button"
            key={kind}
            onClick={() => {
              p.add(kind);
            }}
          >
            {label}
          </button>
        ))}
      </div>
      {p.state.doc.views.length > 0 && (
        <button type="button" onClick={p.addViews}>
          Add all views
        </button>
      )}
      {block && (
        <>
          <SectionOrder p={p} block={block} index={index} />
          {block.kind === 'diagram' && (
            <FigureControls block={block} state={p.state} size={p.size} change={p.change} />
          )}
          {block.kind === 'writing' && <WritingControls p={p} block={block} />}
          {block.kind === 'break' && (
            <p className="pdf-hint">
              The next visible section starts on a fresh page. Leading, repeated and trailing breaks
              add no blank pages.
            </p>
          )}
        </>
      )}
    </fieldset>
  );
}

const inclusion = {
  diagram: 'Include diagram',
  writing: 'Include write-up',
  break: 'Include new page',
};

function SectionOrder({ p, block, index }: { p: SectionsProps; block: Section; index: number }) {
  return (
    <>
      <div className="pdf-buttons pdf-section-actions">
        <button
          disabled={index === 0}
          onClick={() => {
            p.move(-1);
          }}
        >
          Move up
        </button>
        <button
          disabled={index === p.sections.length - 1}
          onClick={() => {
            p.move(1);
          }}
        >
          Move down
        </button>
        <button onClick={p.remove}>Remove section</button>
      </div>
      <Check
        label={inclusion[block.kind]}
        on={block.visible}
        change={(visible) => {
          p.change({ ...block, visible });
        }}
      />
    </>
  );
}

function FigureSize({ block, patch }: { block: Diagram; patch: (p: Partial<Diagram>) => void }) {
  return (
    <>
      <label>
        Figure caption
        <textarea
          rows={2}
          value={block.caption}
          onChange={(e) => {
            patch({ caption: e.target.value });
          }}
        />
      </label>
      <label>
        Figure width · {block.width}%
        <input
          type="range"
          min="25"
          max="100"
          value={block.width}
          onChange={(e) => {
            patch({ width: e.target.valueAsNumber });
          }}
        />
      </label>
    </>
  );
}
