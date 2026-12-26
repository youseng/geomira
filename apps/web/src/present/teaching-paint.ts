import { presentScene } from '@geomira/editor/present';
import type { EditorState } from '@geomira/editor/state';
import type { InkStroke } from '@geomira/kernel/ink';
import { layout, type DisplayItem, type DisplayList, type Path } from '@geomira/scene/display';
import type { PlacedLabel } from '@geomira/scene/types';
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

export const FOCUS_OPACITY = 0.2;

export interface TeachingPicture {
  readonly display: DisplayList;
  readonly foreground: DisplayList | null;
  readonly boxes: readonly PlacedLabel[];
}

/** Keep picks and motion on the unmodified live list. Saved strokes already belong to that
 * list. Lay out the temporary strokes independently with the same clipping and dot rules. */
export function withTeaching(
  display: DisplayList,
  ink: readonly InkStroke[],
  focus: readonly number[],
  ghost: readonly DisplayItem[],
): TeachingPicture {
  const boxes = display.labels.filter((l) => l.box);
  if (!ink.length && !focus.length && !ghost.length) return { display, foreground: null, boxes };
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
  if (!focus.length)
    return {
      display: { ...display, items: [...ghost, ...display.items, ...strokes] },
      foreground: null,
      boxes,
    };
  const targets = new Set(focus);
  const items = display.items.filter((i) => !targets.has(i.id));
  const labels = display.labels.filter((l) => !targets.has(l.id));
  // Wash the complete background once. Dimming each path would darken intersections.
  return {
    display: { ...display, items: [...ghost, ...items, ...strokes], labels },
    foreground: {
      ...display,
      items: display.items.filter((i) => targets.has(i.id)),
      labels: display.labels.filter((l) => targets.has(l.id)),
    },
    boxes: boxes.map((l) => (targets.has(l.id) ? l : { ...l, opacity: l.opacity * FOCUS_OPACITY })),
  };
}
