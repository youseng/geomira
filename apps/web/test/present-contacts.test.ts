import type { PointerEvent } from 'react';
import { expect, it } from 'vitest';
import { createEditor } from '@geomira/editor/state';
import { presentScene } from '@geomira/editor/present';
import { parse } from '@geomira/lang/parse';
import { layout } from '@geomira/scene/display';
import { registry } from './helpers';
import { TeachingInput, type Preview } from '../src/present/teaching-input';
import { PresentStore } from '../src/present/store';
import { LIGHT_THEME } from '../src/render';

const press = (id: number, primary = true) =>
  ({
    pointerId: id,
    isPrimary: primary,
    button: 0,
    pointerType: 'pen',
  }) as PointerEvent<HTMLCanvasElement>;
const start = { x: 400, y: 225 };
const end = { x: 401, y: 225 };
const color = '#c72537';

function board() {
  const state = createEditor(parse('A=(0,0)', registry).doc, { registry });
  const store = new PresentStore(state, { registry });
  store.dispatch({ kind: 'tool', tool: 'pen' });
  const view = { size: { width: 800, height: 450 }, viewport: { cx: 0, cy: 0, zoom: 100 } };
  const display = layout(presentScene(state, 0), view);
  const drafts: (Preview | null)[] = [];
  const input = new TeachingInput(store, (p) => drafts.push(p));
  return { store, input, drafts, view, display, state };
}

it('publishes immutable previews, accepts the last sub-sample on release and leaves authored ink alone', () => {
  const { store, input, drafts, view, display, state } = board();
  input.down(press(1), start, view, 'pen', color);
  const first = drafts.at(-1);
  expect(first?.stroke?.points).toEqual([{ x: 0, y: 0 }]);
  input.move(press(1), end, view);
  expect(drafts.at(-1)).toBe(first);
  input.move(press(1), { x: 403, y: 225 }, view);
  expect(drafts.at(-1)?.stroke?.points).toHaveLength(2);
  expect(store.getSnapshot().ink).toEqual([]);
  input.up(press(1), { x: 404, y: 225 }, display, LIGHT_THEME);
  expect(first?.stroke?.points).toEqual([{ x: 0, y: 0 }]);
  expect(drafts.at(-1)).toBeNull();
  expect(store.getSnapshot().ink).toEqual([
    {
      color,
      width: 3,
      points: [
        { x: 0, y: 0 },
        { x: 0.03, y: 0 },
        { x: 0.04, y: 0 },
      ],
    },
  ]);
  expect(store.current().doc).toBe(state.doc);
});

it('ignores stale contacts after a second pointer, lost capture, a new camera or a tool change', () => {
  const { store, input, drafts, view, display } = board();
  for (const interrupt of ['second', 'capture', 'camera', 'tool']) {
    input.down(press(8), start, view, 'pen', color);
    input.up(press(9, false), end, display, LIGHT_THEME);
    input.lost(9);
    expect(drafts.at(-1)?.stroke?.points).toHaveLength(1);
    if (interrupt === 'second') input.down(press(9, false), start, view, 'pen', color);
    if (interrupt === 'capture') input.lost(8);
    if (interrupt === 'tool') store.dispatch({ kind: 'tool', tool: 'move' });
    const current =
      interrupt === 'camera'
        ? { ...display, view: { ...view, viewport: { cx: 0, cy: 0, zoom: 50 } } }
        : display;
    input.up(press(8), end, current, LIGHT_THEME);
    expect(drafts.at(-1)).toBeNull();
    expect(store.getSnapshot().ink).toEqual([]);
  }
});

it('refuses a stroke beyond the session limit without removing the earlier drawing', () => {
  const { store, input, drafts, view, display } = board();
  const stroke = { color, width: 3, points: Array.from({ length: 4000 }, () => ({ x: 0, y: 0 })) };
  for (let i = 0; i < 8; i++) expect(store.dispatch({ kind: 'ink', stroke })).toBe(true);
  const full = store.getSnapshot();
  input.down(press(1), start, view, 'pen', color);
  input.up(press(1), end, display, LIGHT_THEME);
  expect(drafts.at(-1)?.warning).toMatch(/limit/u);
  expect(store.getSnapshot()).toBe(full);
});
