/** A foot coincident with a vertex must not trap the vertex in a right triangle. */
import { describe, expect, it } from 'vitest';
import { print } from '@geomira/lang/print';
import { buildScene } from '@geomira/scene/build';
import { layout } from '@geomira/scene/display';
import { toScreen } from '@geomira/scene/viewport';
import { Gestures, pressedObject } from '../src/gestures';
import { EditorStore } from '../src/store';
import { registry } from './helpers';

const TRIANGLE = 'A=(-1,2)\nB=(-5,-2)\nC=(3,-2)\nE=foot(B,line(C,A))\nF=foot(C,line(A,B))';

function setup(text: string, selected?: string) {
  const s = new EditorStore({ registry }, () => undefined);
  s.openText('@version 1\n' + text + '\n', 'new');
  const id = (name: string) => {
    const obj = s.current().doc.objects.find((o) => o.name === name);
    if (!obj) throw new Error(name);
    return obj.id;
  };
  if (selected) s.apply({ kind: 'select', mode: 'replace', ids: [id(selected)] });
  const g = new Gestures(s);
  const v = { viewport: s.current().viewport, size: { width: 800, height: 600 } };
  const display = () => layout(buildScene(s.current().doc, s.current().values.values), v);
  const start = toScreen(v, { x: -1, y: 2 });
  const end = toScreen(v, { x: 0, y: 4 });
  const press = (move: boolean) => {
    g.down(1, start, display(), false, 'left');
    if (move) g.move(1, end, display());
    g.up(1, move ? end : start, display());
  };
  return { s, id, press, g, display, start };
}

describe('coincident drag targets', () => {
  it.each([undefined, 'A', 'F'])(
    'drags the vertex through its two feet with %s selected',
    (selected) => {
      const { s, press } = setup(TRIANGLE, selected);
      const before = print(s.current().doc);
      press(true);
      expect(print(s.current().doc)).toContain('A = (0, 4)');
      expect(s.current().history.past).toHaveLength(1);
      s.apply({ kind: 'undo' });
      expect(print(s.current().doc)).toBe(before);
    },
  );

  it('keeps an ordinary click on the top foot', () => {
    const { s, id, press } = setup(TRIANGLE);
    press(false);
    expect(s.current().selection).toEqual([id('F')]);
    expect(s.current().history.past).toEqual([]);
  });

  it('respects a selected free point when two draggable dots coincide', () => {
    const { s, press } = setup('A=(-1,2)\nB=(-1,2)', 'A');
    press(true);
    expect(print(s.current().doc)).toContain('A = (0, 4)\nB = (-1, 2)');
  });

  it('keeps topmost priority among draggable dots without a selection', () => {
    const { s, press } = setup('A=(-1,2)\nB=(-1,2)');
    press(true);
    expect(print(s.current().doc)).toContain('A = (-1, 2)\nB = (0, 4)');
  });

  it('can move a free dot away from a coincident locked dot', () => {
    const { s, press } = setup('@layer fixed [locked]\nA=(-1,2)\nB=(-1,2) [layers=fixed]');
    press(true);
    const after = print(s.current().doc);
    expect(after).toContain('A = (0, 4)');
    expect(after).toContain('B = (-1, 2)');
    expect(s.current().history.past).toHaveLength(1);
  });

  it('keeps the lock when the selected dot has no movable neighbour', () => {
    const { s, press } = setup('@layer fixed [locked]\nA=(-1,2) [layers=fixed]', 'A');
    press(true);
    expect(s.getSnapshot().notice?.text).toContain('locked');
    expect(s.current().history.past).toHaveLength(0);
    expect(print(s.current().doc)).toContain('A = (-1, 2)');
  });

  it('does not grab a hidden selected vertex through its visible feet', () => {
    const { s, press } = setup(TRIANGLE.replace('A=(-1,2)', 'A=(-1,2) [hidden]'), 'A');
    const before = print(s.current().doc);
    press(true);
    expect(print(s.current().doc)).toBe(before);
  });
});

describe('adjacent point pick radii', () => {
  const ADJACENT = 'A=(-1,2)\nB=(-0.84,2)';
  it.each(['-0.84', '-0.98'])('keeps hover and the style card on A even with B at x = %s', (x) => {
    const { s, id, g, start, display } = setup('A=(-1,2)\nB=(' + x + ',2)');
    g.move(1, start, display());
    expect(s.current().hover).toBe(id('A'));
    expect(pressedObject(display(), start)).toBe(id('A'));
  });

  it('drags the dot under the pointer, not a later dot eight pixels away', () => {
    const { s, press } = setup(ADJACENT, 'B');
    press(true);
    expect(print(s.current().doc)).toContain('A = (0, 4)\nB = (-0.84, 2)');
  });

  it('selects the point at the centre and gives Segment the same name', () => {
    const { s, id, press } = setup(ADJACENT);
    press(false);
    expect(s.current().selection).toEqual([id('A')]);
    s.apply({ kind: 'select', mode: 'replace', ids: [] });
    s.apply({ kind: 'tool', tool: 'segment' });
    press(false);
    expect(s.current().toolState.picks).toEqual([id('A')]);
  });
});
