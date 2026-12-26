import { presentScene } from '@geomira/editor/present';
import type { EditorState } from '@geomira/editor/state';
import type { InkStroke } from '@geomira/kernel/ink';
import { layout, type DisplayItem, type DisplayList, type Path } from '@geomira/scene/display';
import type { View } from '@geomira/scene/viewport';

function outline(path: Path): Path {
  return path.kind === 'dot'
    ? { kind: 'arc', c: path.c, r: path.r, from: 0, to: 2 * Math.PI }
    : path;
}

/** Project the earlier positions through the CURRENT reveal and camera. No labels, fills,
 * saved strokes or text handles. A point leaves a thin ring at its earlier position. */
export function projectGhost(state: EditorState, step: number, view: View): readonly DisplayItem[] {
  const scene = presentScene(state, step);
  const primitives = scene.primitives
    .filter((p) => p.shape.kind !== 'text' && p.shape.kind !== 'distance')
    .map((p) => ({ ...p, label: null }));
  return layout({ ...scene, primitives }, view).items.map((item) => ({
    id: item.id,
    kind: item.kind,
    name: '',
    paths: item.paths.map(outline),
    region: null,
    fill: null,
    style: { color: '#767676', width: 1, dash: 'solid', opacity: item.style.opacity * 0.75 },
  }));
}

function dim(item: DisplayItem): DisplayItem {
  return { ...item, style: { ...item.style, opacity: item.style.opacity * 0.2 } };
}

/** Keep picks and motion on the unmodified live list. Saved strokes already belong to that
 * list. Lay out the temporary strokes independently with the same clipping and dot rules. */
export function withTeaching(
  display: DisplayList,
  ink: readonly InkStroke[],
  focus: readonly number[],
  ghost: readonly DisplayItem[],
): DisplayList {
  if (!ink.length && !focus.length && !ghost.length) return display;
  const strokes = ink.length
    ? layout(
        {
          primitives: [],
          strokes: ink,
          unavailable: [],
          coincident: [],
          scale: 1,
        },
        display.view,
      ).items
    : [];
  if (!focus.length) return { ...display, items: [...ghost, ...display.items, ...strokes] };
  const targets = new Set(focus);
  const items = display.items.map((item) => (targets.has(item.id) ? item : dim(item)));
  const labels = display.labels.map((l) =>
    targets.has(l.id) ? l : { ...l, opacity: l.opacity * 0.2 },
  );
  return { ...display, items: [...ghost.map(dim), ...items, ...strokes.map(dim)], labels };
}
