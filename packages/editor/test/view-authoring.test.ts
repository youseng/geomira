import { describe, expect, it } from 'vitest';
import { print } from '@geomira/lang/print';
import { presentScene, questionAt, startPresent } from '../src/present';
import type { EditorState } from '../src/state';
import {
  askFirst,
  duplicateOpenedView,
  openView,
  selectedView,
  setViewLayer,
  showFromView,
  switchView,
  useViewFraming,
} from '../src/views';
import { docOf, edit, editorOf, env, idOf, ok } from './helpers/editor';

const FIGURE = [
  '@layer answer',
  '@layer late',
  'A = (0, 0)',
  'B = (1, 0) [layers=answer]',
  'C = (0, 1) [layers=late]',
  '@view view1 [layers=main,-answer] [viewport=2,3,40] [frame=640,480] [ask="Where?"] [note="Pause"]',
  '@view reveal [layers=main,answer] [viewport=1,2,30] [frame=510,301] [ask="Why?"] [note="Drag"]',
].join('\n');

function oneStep(s: EditorState, next: EditorState) {
  expect(next.history.past).toHaveLength(s.history.past.length + 1);
  const undo = edit(next, { kind: 'undo' });
  expect(undo.doc).toBe(s.doc);
  expect(edit(undo, { kind: 'redo' }).doc).toBe(next.doc);
  expect(print(docOf(print(next.doc)))).toBe(print(next.doc));
}

const names = (s: EditorState, step: number) =>
  presentScene(s, step)
    .primitives.map((p) => p.name)
    .sort();
const select = (s: EditorState, ...objects: string[]) =>
  edit(s, { kind: 'select', mode: 'replace', ids: objects.map((name) => idOf(s, name)) });

describe('editing the open view', () => {
  it('opens with unlisted layers hidden, without changing their legacy switch behaviour', () => {
    const s = editorOf(FIGURE);
    expect(ok(switchView(s, 'view1', env)).doc.layers.map((l) => l.visible)).toEqual([
      true,
      false,
      true,
    ]);
    const opened = ok(openView(s, 'view1', env));
    oneStep(s, opened);
    expect(opened.doc.layers.map((l) => l.visible)).toEqual([true, false, false]);
    expect(opened.doc.views).toEqual(s.doc.views);
    expect(opened.viewport).toEqual(s.doc.views[0]?.viewport);
    expect(ok(openView(opened, 'view1', env)).history).toBe(opened.history);
    expect(openView(s, 'missing', env)).toMatchObject({ ok: false, state: s });
  });

  it('changes just one switch and the canvas in one edit, including an unlisted layer', () => {
    const s = ok(openView(editorOf(FIGURE), 'view1', env));
    const changed = ok(setViewLayer(s, 'view1', 'L1', true, env));
    oneStep(s, changed);
    expect(names(changed, 0)).toEqual(['A', 'B']);
    expect(changed.doc.layers.map((l) => l.visible)).toEqual([true, true, false]);
    expect(changed.doc.views[0]).toEqual({
      ...s.doc.views[0],
      layerVisibility: { main: true, L1: true },
    });
    expect(selectedView(changed)).toBe('view1');
    const added = ok(setViewLayer(changed, 'view1', 'L2', true, env));
    oneStep(changed, added);
    expect(names(added, 0)).toEqual(['A', 'B', 'C']);
    expect(added.doc.views[1]).toEqual(s.doc.views[1]);
    expect(ok(setViewLayer(added, 'view1', 'L2', true, env)).doc).toBe(added.doc);
    expect(setViewLayer(s, 'view1', 'gone', true, env)).toMatchObject({ ok: false, state: s });
    expect(setViewLayer(s, 'gone', 'L1', true, env)).toMatchObject({ ok: false, state: s });
  });

  it('stores the current viewport and the logical canvas size in one edit', () => {
    const opened = ok(openView(editorOf(FIGURE), 'reveal', env));
    const viewport = { cx: 33, cy: 42, zoom: 100 };
    const s = edit(opened, { kind: 'viewport', viewport });
    const frame = { width: 1250, height: 700 };
    const next = ok(useViewFraming(s, 'reveal', frame, env));
    oneStep(s, next);
    expect(next.doc.views[1]).toEqual({ ...s.doc.views[1], frame, viewport });
    expect(next.doc.viewport).toEqual(viewport);
    expect(ok(useViewFraming(next, 'reveal', frame, env)).doc).toBe(next.doc);
    expect(useViewFraming(s, 'gone', frame, env)).toMatchObject({ ok: false, state: s });
    expect(useViewFraming(s, 'reveal', { ...frame, width: 0 }, env)).toMatchObject({
      ok: false,
      state: s,
    });
  });

  it('duplicates the exact view after itself and selects the copy even with equal drawings', () => {
    const s = ok(openView(editorOf(FIGURE), 'reveal', env));
    const next = ok(duplicateOpenedView(s, 'reveal', env));
    oneStep(s, next);
    expect(next.doc.views).toEqual([...s.doc.views, { ...s.doc.views[1], name: 'view2' }]);
    expect(selectedView(next)).toBe('view2');
    expect(startPresent(next).step).toBe(2);
    expect(duplicateOpenedView(s, 'gone', env)).toMatchObject({ ok: false, state: s });
  });

  it('asks on the previous drawing with its framing and keeps both notes on their original rows', () => {
    const s = ok(openView(editorOf(FIGURE), 'reveal', env));
    const next = ok(askFirst(s, 'reveal', env));
    oneStep(s, next);
    const [before, question, answer] = next.doc.views;
    expect(before).toEqual(s.doc.views[0]);
    expect(question).toEqual({
      name: 'view2',
      ask: 'Why?',
      layerVisibility: before?.layerVisibility,
      viewport: before?.viewport,
      frame: before?.frame,
    });
    expect(answer).not.toHaveProperty('ask');
    expect({ ...answer, ask: 'Why?' }).toEqual(s.doc.views[1]);
    expect([0, 1, 2].map((i) => questionAt(next.doc, i))).toEqual(['Where?', 'Why?', 'Why?']);
    expect(names(next, 1)).toEqual(['A']);
    expect(names(next, 2)).toEqual(['A', 'B']);
    expect(next.doc.layers.map((l) => l.visible)).toEqual([true, false, false]);
    expect(next.viewport).toEqual(before?.viewport);
    expect(startPresent(next).step).toBe(1);
  });

  it('distinguishes two questions on one figure and refuses an inherited or cleared question', () => {
    const s = editorOf(
      'A=(0,0)\n@view first [layers=main] [ask="Where?"]\n@view second [layers=main] [ask="How?"]\n@view last [layers=main] [ask=""]',
    );
    const next = ok(askFirst(s, 'second', env));
    oneStep(s, next);
    expect(startPresent(next).step).toBe(1);
    expect(next.doc.views.map((v) => v.ask)).toEqual(['Where?', 'How?', undefined, '']);
    expect(next.doc.views[1]).not.toHaveProperty('viewport');
    for (const name of ['first', 'second', 'last', 'gone']) {
      expect(askFirst(next, name, env)).toMatchObject({ ok: false, state: next });
    }
  });
});

describe('Show from view', () => {
  const figure = [
    'A=(0,0)',
    'B=(2,0) [hidden, color=red]',
    'C=(2,2)',
    '@view opening [layers=main] [ask="Where?"]',
    '@view next [layers=main] [note="Private"]',
    '@view end [layers=main]',
  ].join('\n');

  it('adds one layer, reveals all selected objects from the chosen row, and reuses that layer', () => {
    const s = select(editorOf(figure), 'A', 'B');
    const next = ok(showFromView(s, 'next', env));
    oneStep(s, next);
    expect(next.doc.layers).toHaveLength(2);
    expect(next.doc.layers[1]?.visible).toBe(false);
    const id = next.doc.layers[1]?.id ?? '';
    expect(next.doc.views).toEqual(
      s.doc.views.map((v, i) => ({ ...v, layerVisibility: { main: true, [id]: i >= 1 } })),
    );
    expect(next.doc.objects.map((o) => o.layers)).toEqual([[id], [id], ['main']]);
    expect(next.doc.objects[1]?.style).toEqual({ color: 'red' });
    expect(names(next, 0)).toEqual(['C']);
    expect(names(next, 1)).toEqual(['A', 'B', 'C']);
    expect(names(next, 2)).toEqual(['A', 'B', 'C']);
    expect(showFromView(next, 'next', env)).toMatchObject({ ok: false, state: next });
    const more = select(next, 'C');
    const reused = ok(showFromView(more, 'next', env));
    oneStep(more, reused);
    expect(reused.doc.layers).toEqual(next.doc.layers);
    expect(names(reused, 0)).toEqual([]);
    expect(names(reused, 1)).toEqual(['A', 'B', 'C']);
  });

  it('uses the chosen row when equal and moves objects out of every other layer', () => {
    const s = select(
      ok(
        openView(
          editorOf('@layer extras\n' + figure.replace('A=(0,0)', 'A=(0,0) [layers=main,extras]')),
          'end',
          env,
        ),
      ),
      'A',
    );
    const next = ok(showFromView(s, 'end', env));
    oneStep(s, next);
    expect(next.doc.layers.at(-1)?.visible).toBe(true);
    expect(names(next, 0)).toEqual(['C']);
    expect(names(next, 1)).toEqual(['C']);
    expect(names(next, 2)).toEqual(['A', 'C']);
    expect(selectedView(next)).toBe('end');
    const first = ok(showFromView(next, 'opening', env));
    oneStep(next, first);
    expect(first.doc.layers).toEqual(next.doc.layers);
    expect(first.doc.objects[0]?.layers).toEqual(['main']);
  });

  it('rejects a derived member, its source and an ordinary object on a derived layer, as a whole', () => {
    const s = editorOf(
      [
        '@layer plain',
        'A=(0,0)',
        'B=(2,0) [layers=plain]',
        'M=midpoint(A,B) [layers=main,plain]',
        't=reflect(B)',
        '@layer inv=image(t,main)',
        'P=(5,0) [layers=inv]',
        'X=midpoint(A*,B)',
        '@view opening [layers=plain,-main,-inv]',
        '@view next [layers=main,plain,inv]',
      ].join('\n'),
    );
    for (const object of ['A*', 'P', 'A', 'M']) {
      const before = select(s, 'B', object);
      const r = showFromView(before, 'next', env);
      if (r.ok) throw new Error('expected refusal');
      expect(r.state).toBe(before);
      expect(r.reason).toContain(object);
      expect(r.reason).toContain('inv');
      expect(r.reason).toContain(object === 'A' || object === 'M' ? 'source' : 'derived');
    }
    const plain = select(s, 'B');
    const next = ok(showFromView(plain, 'next', env));
    oneStep(plain, next);
    expect(next.doc.layers).toHaveLength(4);
    expect(next.doc.objects.map((o) => o.name)).toEqual(s.doc.objects.map((o) => o.name));
  });

  it('requires an explicit matching pattern on a usable layer, preserving unrelated memberships', () => {
    const s = select(
      editorOf(
        [
          '@layer locked [locked]',
          '@layer faint [opacity=0]',
          '@layer missing',
          'A=(0,0)',
          'B=(2,0) [layers=missing]',
          '@view opening [layers=main,-locked,-faint]',
          '@view next [layers=main,locked,faint,missing]',
        ].join('\n'),
      ),
      'A',
    );
    const next = ok(showFromView(s, 'next', env));
    oneStep(s, next);
    expect(next.doc.layers).toHaveLength(5);
    expect(next.doc.objects[1]).toEqual(s.doc.objects[1]);
    expect(next.doc.views[0]?.layerVisibility).not.toHaveProperty('L3');
  });

  it('leaves the state unchanged on stale selections, missing views or locked objects', () => {
    const s = editorOf(
      '@layer locked [locked]\n' + figure.replace('A=(0,0)', 'A=(0,0) [layers=locked]'),
    );
    const locked = select(s, 'A', 'C');
    const refused = showFromView(locked, 'next', env);
    if (refused.ok) throw new Error('moved locked objects');
    expect(refused.state).toBe(locked);
    expect(refused.reason).toContain('locked');
    expect(showFromView(s, 'next', env)).toMatchObject({ ok: false, state: s });
    expect(showFromView(locked, 'gone', env)).toMatchObject({ ok: false, state: locked });
    const stale = { ...s, selection: [idOf(s, 'C'), 999] };
    expect(showFromView(stale, 'next', env)).toMatchObject({ ok: false, state: stale });
  });
});
