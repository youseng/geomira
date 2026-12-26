import { expect, it } from 'vitest';
import { presentScene } from '@geomira/editor/present';
import { createEditor } from '@geomira/editor/state';
import { parse } from '@geomira/lang/parse';
import { layout } from '@geomira/scene/display';
import { registry } from './helpers';
import { PresentStore } from '../src/present/store';
import { Gestures } from '../src/gestures';

it('Escape and missing pointer releases cannot leave a drag or pinch alive', () => {
  const env = { registry };
  const editor = createEditor(parse('A=(0,0)', registry).doc, env);
  const board = new PresentStore(editor, env);
  const gestures = new Gestures(board);
  const display = layout(presentScene(editor, 0), {
    size: { width: 800, height: 450 },
    viewport: board.current().viewport,
  });
  const origin = { x: 400, y: 225 };
  const away = { x: 480, y: 255 };
  gestures.down(1, origin, display, true);
  gestures.move(1, away, display);
  expect(board.current().drag?.moved).toBe(true);
  expect(gestures.cancelAll()).toBe(true);
  gestures.up(1, away, display);
  expect(board.current().doc).toBe(editor.doc);
  expect(board.current().drag).toBeNull();
  expect(gestures.cancelAll()).toBe(false);
  gestures.down(2, away, display, true);
  gestures.down(3, origin, display, true);
  expect(gestures.cancelAll()).toBe(true);
  gestures.move(2, origin, display);
  expect(board.getSnapshot().camera).toBeNull();
  gestures.down(4, origin, display);
  gestures.move(4, away, display);
  gestures.up(4, away, display);
  expect(board.current().drag).toBeNull();
  expect(board.current().doc).not.toBe(editor.doc);
});

it('a nearby derived point cannot steal a drag pressed directly on a free point', () => {
  const env = { registry };
  const state = createEditor(parse('A=(0,0)\nB=(12,0)\nM=midpoint(A,B)', registry).doc, env);
  const board = new PresentStore(state, env);
  const viewport = { cx: 0, cy: 0, zoom: 1 };
  board.dispatch({ kind: 'framing', viewport });
  const gestures = new Gestures(board);
  const display = layout(presentScene(state, 0), { size: { width: 800, height: 450 }, viewport });
  gestures.down(1, { x: 400, y: 225 }, display, false, 'present');
  gestures.move(1, { x: 400, y: 210 }, display);
  gestures.up(1, { x: 400, y: 210 }, display);
  expect(board.getSnapshot().camera).toBeNull();
  expect(board.current().values.values.get(1)).toMatchObject({ kind: 'point', x: 0, y: 15 });
});
