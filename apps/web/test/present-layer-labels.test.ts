import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { presentScene } from '@geomira/editor/present';
import { dragEdit } from '@geomira/editor/drag-edit';
import { createEditor, type EditorState } from '@geomira/editor/state';
import { parsePortable, printPortable } from '@geomira/lang/portable';
import { layout } from '@geomira/scene/display';
import { registry } from './helpers';
import { labelBox } from '@geomira/scene/label-box';
import { stableDisplay, sharedFraming } from '../src/present/camera';

const view = { size: { width: 800, height: 450 }, viewport: { cx: 0, cy: 0, zoom: 40 } };
const text = `@version 2
@writeup "Teacher copy"
@layer middle
@layer last
@layer secret
@view start [layers=main]
@view both [layers=main,middle]
@view all_three [layers=main,middle,last]
@view ends [layers=main,last]
@view alone [layers=middle]
A = (0,0)
B = (0,0) [layers=middle]
C = (0,0) [layers=last]
D = (0,0) [layers=secret]`;
const env = { registry };
function editor(source: string) {
  const read = parsePortable(source, registry);
  expect(read.diagnostics).toEqual([]);
  return createEditor(read.doc, env);
}
function screens(state: EditorState) {
  const places = layout(presentScene(state, 'all'), view);
  return state.doc.views.map((_, i) =>
    stableDisplay(presentScene(state, i), places, view).labels.map((l) => l.text),
  );
}
it('Present reveals only the current layer names, even when all views share a label position', () => {
  const before = editor(text);
  const state = editor(printPortable(before.doc));
  const wanted = [['A'], ['A/B'], ['A/B/C'], ['A/C'], ['B']];
  expect(screens(before)).toEqual(wanted);
  expect(screens(state)).toEqual(wanted);
  const b = state.doc.objects.find((o) => o.name === 'B');
  if (!b) throw new Error('missing point B');
  const { id } = b;
  function drag(s: EditorState, x: number) {
    for (const e of [
      { kind: 'dragStart', id },
      { kind: 'dragMove', to: { x, y: 0 } },
      { kind: 'dragEnd' },
    ] as const) {
      const r = dragEdit(s, e, env);
      if (!r.ok) throw new Error(r.reason);
      s = r.state;
    }
    return s;
  }
  const moved = drag(state, 1);
  expect(screens(moved)).toEqual([['A'], ['A', 'B'], ['A/C', 'B'], ['A/C'], ['B']]);
  expect(screens(drag(moved, 0))).toEqual(wanted);
  expect(printPortable(state.doc)).toEqual(printPortable(before.doc));
});

it('teaches the two swaps in three views of the manual example', () => {
  const state = editor(
    readFileSync(new URL('../../../examples/manual/swapped.geo', import.meta.url), 'utf8'),
  );
  const expected = [
    ['A', 'B', 'C'],
    ['A', 'B/C*', 'C/B*'],
    ['A', 'B/C*/B**', 'C/B*/C**'],
  ];
  expect(screens(state)).toEqual(expected);
  expect(screens(editor(printPortable(state.doc)))).toEqual(expected);
});

it('fits every shared label in a phone reveal, including three names on opposite edges', () => {
  const state = editor(
    readFileSync(new URL('../../../examples/manual/swapped.geo', import.meta.url), 'utf8'),
  );
  for (const width of [240, 320, 360, 390, 480, 640]) {
    const size = { width, height: 720 };
    const paper = { size, viewport: sharedFraming(state, size) };
    const all = layout(presentScene(state, 'all'), paper);
    for (const i of [0, 1, 2]) {
      const screen = stableDisplay(presentScene(state, i), all, paper);
      expect(screen.labels).toHaveLength(3);
      for (const label of screen.labels) {
        const box = labelBox(label);
        expect(box.minX, label.text).toBeGreaterThanOrEqual(0);
        expect(box.minY, label.text).toBeGreaterThanOrEqual(0);
        expect(box.maxX, label.text).toBeLessThanOrEqual(width);
        expect(box.maxY, label.text).toBeLessThanOrEqual(size.height);
      }
    }
  }
});
