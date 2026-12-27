import { expect, it } from 'vitest';
import { buildScene } from '@geomira/scene/build';
import { layout } from '@geomira/scene/display';
import { toScreen } from '@geomira/scene/viewport';
import { CLICK_SLOP, Gestures, pressedObject } from '../src/gestures';
import { EditorStore } from '../src/store';
import { registry } from './helpers';

function midpoint() {
  const store = new EditorStore({ registry }, () => undefined);
  store.openText('@version 1\nA = (-2, 0)\nB = (2, 0)\nM = midpoint(A, B)\n', 'new');
  const s = store.current();
  const view = { viewport: s.viewport, size: { width: 390, height: 583 } };
  const display = layout(buildScene(s.doc, s.values.values), view);
  const q = toScreen(view, { x: 0, y: 0 });
  const held: (number | undefined)[] = [];
  const timer: { fire: () => void } = { fire: () => undefined };
  const gestures = new Gestures(store, {
    schedule(f) {
      timer.fire = f;
      return () => {
        timer.fire = () => undefined;
      };
    },
    onHold: (pos, list) => held.push(pressedObject(list, pos)),
  });
  return { store, display, q, gestures, held, timer };
}

it('holding a derived point opens its style card without a drag refusal', () => {
  const { store, display, q, gestures, held, timer } = midpoint();
  gestures.down(1, q, display, true);
  expect(store.getSnapshot().notice).toBeNull();
  timer.fire();
  gestures.up(1, q, display);
  expect(held).toEqual([store.current().doc.objects.find((o) => o.name === 'M')?.id]);
  expect(store.getSnapshot().notice).toBeNull();
  expect(store.current().history.past).toHaveLength(0);
});

it('a touch selects the midpoint quietly, but trying to drag it explains the refusal', () => {
  const { store, display, q, gestures } = midpoint();
  gestures.down(1, q, display, true);
  gestures.up(1, q, display);
  expect(store.current().selection).toEqual([pressedObject(display, q)]);
  expect(store.getSnapshot().notice).toBeNull();
  gestures.down(2, q, display, true);
  const shifted = { x: q.x + CLICK_SLOP + 2, y: q.y };
  gestures.move(2, shifted, display);
  gestures.up(2, shifted, display);
  expect(store.getSnapshot().notice?.text).toContain('M is not draggable');
  expect(store.current().history.past).toHaveLength(0);
});
