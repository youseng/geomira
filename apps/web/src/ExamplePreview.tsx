import { useMemo, useRef, useLayoutEffect } from 'react';
import { flushSync } from 'react-dom';
import { presentScene } from '@geomira/editor/present';
import { createEditor } from '@geomira/editor/state';
import { usePresent } from './present/Host';
import { lessonCollection, type Entry } from './example-index';
import type { Document } from '@geomira/kernel/document';
import { createRegistry, type Registry } from '@geomira/kernel/registry';
import { parsePortable } from '@geomira/lang/portable';
import { layout } from '@geomira/scene/display';
import { figureOf, viewportFor } from './figure';
import { openingScene } from './examples';
import type { Construction } from './construction-variants';
import { PlacementNote } from './PlacementNote';
import { drawDisplay, NO_UI } from './render';
import { useTheme } from './theme';
import { renderWriteUp } from './writeup-layout';

/** A lesson preview is the first public step, including its restrictions on claim marks. */
export function previewDrawing(doc: Document, registry: Registry, collection: string) {
  return lessonCollection(collection)
    ? presentScene(createEditor(doc, { registry }), 0)
    : figureOf(doc, registry).scene;
}

export function Preview({ entry }: { entry: Entry }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const registry = useMemo(() => createRegistry(), []);
  const theme = useTheme();
  useLayoutEffect(() => {
    const element = canvas.current;
    const ctx = element?.getContext('2d');
    if (!ctx || !element) return;
    const { doc } = parsePortable(entry.text, registry);
    const scene = previewDrawing(doc, registry, entry.collection);
    const frame = openingScene(doc.meta.title, scene);
    const draw = () => {
      const { clientWidth: w, clientHeight: h } = element;
      if (!w || !h) return;
      // Keep linework and labels readable even with the phone's short preview.
      const scale = Math.max(1, 350 / w, 255 / h);
      const size = { width: Math.round(w * scale), height: Math.round(h * scale) };
      element.width = size.width * 2;
      element.height = size.height * 2;
      const viewport = viewportFor({ doc, scene: frame }, size, 27);
      drawDisplay(ctx, layout(scene, { size, viewport }), NO_UI, theme, 2);
    };
    draw();
    const observer = new ResizeObserver(draw);
    observer.observe(element);
    return () => {
      observer.disconnect();
    };
  }, [entry, registry, theme]);
  return (
    <figure>
      <canvas ref={canvas} role="img" aria-label={'Preview of ' + entry.title} />
      <figcaption>
        <strong>{entry.title}</strong>
        {entry.caption && <span>{entry.caption}</span>}
      </figcaption>
    </figure>
  );
}

export function Statement({ entry }: { entry: Entry }) {
  const html = useMemo(() => renderWriteUp(entry.question), [entry.question]);
  return (
    <article className="example-statement" aria-label={'Statement of ' + entry.title} tabIndex={0}>
      <div dangerouslySetInnerHTML={{ __html: html }} />
      <PlacementNote problem={entry} />
    </article>
  );
}

interface FooterProps {
  entry: Entry | undefined;
  open: (e: Entry) => void;
  close: () => void;
  options: readonly Construction[];
  choice: string;
  choose: (value: string) => void;
}

export function ExampleFooter({ entry, open, close, options, choice, choose }: FooterProps) {
  const present = usePresent();
  const lesson = entry && lessonCollection(entry.collection);
  function begin() {
    if (!entry || !present) return;
    const registry = createRegistry();
    const { doc } = parsePortable(entry.text, registry);
    // Restore the invoker before Present detaches the editor. No document switch.
    flushSync(close);
    present.begin(createEditor(doc, { registry }));
  }
  return (
    <div className="example-footer">
      {lesson ? (
        <>
          <span className="lesson-hint">Present keeps your drawing open.</span>
          <button type="button" disabled={!present || present.disabled} onClick={begin}>
            Present
          </button>
        </>
      ) : options.length ? (
        <label className="example-construction">
          <span>Construction</span>
          <select
            aria-label="Construction"
            value={choice}
            onChange={(e) => {
              choose(e.target.value);
            }}
          >
            <option value="">Standard diagram</option>
            {options.map((v) => (
              <option key={v.id} value={v.id}>
                {v.label}
              </option>
            ))}
          </select>
        </label>
      ) : (
        <span>{entry?.year ? 'The problem opens in Write-up.' : ''}</span>
      )}
      <button
        className="btn-primary"
        type="button"
        disabled={!entry}
        onClick={() => {
          if (entry) open(entry);
        }}
      >
        Open example
      </button>
    </div>
  );
}
