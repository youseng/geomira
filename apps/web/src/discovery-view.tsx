/**
 * What the canvas shows of discovery (ADR-0035, ADR-0036): the objects of a hovered fact,
 * ringed, and a viewed document (a special position, a branch fix) drawn instead of the figure
 * as a draft, a render override and never a document edit (ADR-0024, ADR-0029). The view
 * closes with its banner's Close, or when its search inputs change: the canvas never
 * shows a draft over a figure it was not made from.
 */
import { useLayoutEffect, useMemo, useRef, useSyncExternalStore } from 'react';
import type { Document } from '@geomira/kernel/document';
import { evalContextFor } from '@geomira/kernel/context';
import { evaluate } from '@geomira/kernel/evaluate';
import { FloatField } from '@geomira/num/float-field';
import { buildScene } from '@geomira/scene/build';
import type { Scene } from '@geomira/scene/types';
import { sameFigure, type DiscoveryRuns } from './discovery-runs';
import type { EditorStore } from './store';
import { modalOwnsInteraction } from './Modal';

/** The scene and the rings the canvas draws, given the discovery store. */
export function useDiscoveryCanvas(
  discovery: DiscoveryRuns,
  store: EditorStore,
  scene: Scene,
  doc: Document,
) {
  // The canvas part only: a job's progress reports do not re-render the page.
  const snap = useSyncExternalStore(discovery.subscribe, discovery.getCanvas, discovery.getCanvas);
  const view = snap.view !== null && sameFigure(snap.view.source.doc, doc) ? snap.view : null;
  const draft = useMemo(() => {
    if (view === null) return null;
    const c = evalContextFor(view.doc);
    const values = evaluate(view.doc, store.env.registry, FloatField, c.ok ? c.ctx : { scale: 0 });
    return {
      doc: view.doc,
      label: view.label,
      values,
      scene: buildScene(view.doc, values.values, store.env.registry),
    };
  }, [view, store]);
  return { scene: draft?.scene ?? scene, highlight: view?.objects ?? snap.highlight, view, draft };
}

/** The banner over the canvas while a draft is viewed. */
export function ViewBanner({ discovery }: { discovery: DiscoveryRuns }) {
  const snap = useSyncExternalStore(discovery.subscribe, discovery.getCanvas, discovery.getCanvas);
  const button = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  // A style-only edit may refresh the draft. Never steal focus on refresh or from a dialog.
  useLayoutEffect(() => {
    if (!button.current || modalOwnsInteraction() || document.activeElement === button.current)
      return;
    opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    button.current.focus();
  }, [snap.view?.source, snap.view?.label]);
  if (snap.view === null) return null;
  const close = () => {
    if (modalOwnsInteraction()) return;
    discovery.setView(null);
    const target = opener.current;
    if (target?.isConnected && target !== document.body) target.focus();
    if (!target || target === document.body || document.activeElement !== target)
      document.querySelector<HTMLElement>('canvas.board')?.focus();
  };
  return (
    <div className="view-banner" role="status">
      <span>Viewing {snap.view.label} as a draft. The figure is unchanged.</span>
      <button
        type="button"
        ref={button}
        onClick={close}
        onKeyDown={(event) => {
          if (event.key !== 'Escape') return;
          event.preventDefault();
          event.stopPropagation();
          close();
        }}
      >
        Close view
      </button>
    </div>
  );
}
