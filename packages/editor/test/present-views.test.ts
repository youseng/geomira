import { describe, expect, it } from 'vitest';
import { checkInvariants } from '@geomira/kernel/invariants';
import { MAIN_LAYER_ID } from '@geomira/kernel/document';
import { applyEdit, type Edit } from '../src/edit';
import { edit, editorOf, env } from './helpers/editor';

const example =
  '@layer answer\n@view opening [layers=main,-answer]\n@view reveal [layers=main,answer]';
const viewport = { cx: 1, cy: -2, zoom: 11 };
const frame = { width: 1280, height: 720 };

describe('editable views', () => {
  it('updates individual fields, copies them and moves without changing the original', () => {
    const s = editorOf(example);
    const a = edit(s, {
      kind: 'updateView',
      name: 'opening',
      patch: {
        ask: 'Where?',
        note: 'Pause',
        frame,
        viewport,
        layerVisibility: { [MAIN_LAYER_ID]: false },
      },
    });
    expect(a.doc.views[0]).toEqual({
      ...s.doc.views[0],
      ask: 'Where?',
      note: 'Pause',
      frame,
      viewport,
      layerVisibility: { [MAIN_LAYER_ID]: false, L1: false },
    });
    const b = edit(a, { kind: 'duplicateView', name: 'opening', to: 'second' });
    expect(b.doc.views[1]).toEqual({ ...a.doc.views[0], name: 'second' });
    const c = edit(b, { kind: 'moveView', name: 'opening', index: 2 });
    expect(c.doc.views.map((v) => v.name)).toEqual(['second', 'reveal', 'opening']);
    const d = edit(c, {
      kind: 'updateView',
      name: 'second',
      patch: { ask: null, note: null, viewport: null, layerVisibility: { L1: null } },
    });
    expect(d.doc.views[0]).toEqual({ name: 'second', layerVisibility: { [MAIN_LAYER_ID]: false } });
    expect(d.doc.views[2]).toEqual(a.doc.views[0]);
    for (const [before, after] of [
      [s, a],
      [a, b],
      [b, c],
      [c, d],
    ] as const) {
      expect(after.history.past).toHaveLength(before.history.past.length + 1);
      const undone = edit(after, { kind: 'undo' });
      expect(undone.doc).toEqual(before.doc);
      expect(edit(undone, { kind: 'redo' }).doc).toEqual(after.doc);
    }
  });

  it('groups typing on the same view and field, even when another field uses continue', () => {
    const s = editorOf(example);
    const a = edit(s, {
      kind: 'liveView',
      name: 'opening',
      field: 'ask',
      value: 'W',
      session: 'start',
    });
    const b = edit(a, {
      kind: 'liveView',
      name: 'opening',
      field: 'ask',
      value: 'Why?',
      session: 'continue',
    });
    const c = edit(b, {
      kind: 'liveView',
      name: 'opening',
      field: 'note',
      value: 'Pause',
      session: 'continue',
    });
    const d = edit(c, {
      kind: 'liveView',
      name: 'reveal',
      field: 'note',
      value: 'Reflect',
      session: 'continue',
    });
    expect(d.history.past).toHaveLength(3);
    expect(edit(b, { kind: 'undo' }).doc).toEqual(s.doc);
    expect(edit(c, { kind: 'undo' }).doc).toEqual(b.doc);
    expect(edit(d, { kind: 'undo' }).doc).toEqual(c.doc);
    expect(
      edit(b, { kind: 'liveView', name: 'opening', field: 'ask', value: null, session: 'continue' })
        .doc,
    ).toBe(s.doc);
  });

  it('refuses a bad patch, name, index or duplicate before making any change', () => {
    const s = editorOf(example);
    const invalid: Edit[] = [
      { kind: 'moveView', name: 'absent', index: 0 },
      { kind: 'moveView', name: 'opening', index: 2 },
      { kind: 'moveView', name: 'opening', index: 0.5 },
      { kind: 'duplicateView', name: 'opening', to: 'reveal' },
      { kind: 'duplicateView', name: 'opening', to: 'bad name' },
      { kind: 'duplicateView', name: 'absent', to: 'first' },
      { kind: 'updateView', name: 'absent', patch: { ask: '' } },
      { kind: 'updateView', name: 'opening', patch: { layerVisibility: { L52: true } } },
      { kind: 'updateView', name: 'opening', patch: { frame } },
      {
        kind: 'updateView',
        name: 'opening',
        patch: { frame: { ...frame, height: Infinity }, viewport },
      },
      { kind: 'updateView', name: 'opening', patch: { viewport: { ...viewport, zoom: NaN } } },
      { kind: 'updateView', name: 'opening', patch: { note: 'x'.repeat(4001) } },
      { kind: 'liveView', name: 'opening', field: 'ask', value: 'x'.repeat(401), session: 'start' },
    ];
    for (const e of invalid) {
      expect(applyEdit(s, e, env)).toMatchObject({ ok: false, state: s });
    }
    const broken = { ...s.doc, views: [{ name: 'v', layerVisibility: {}, frame }] };
    expect(checkInvariants(broken)).not.toHaveLength(0);
    const limit = edit(s, {
      kind: 'updateView',
      name: 'opening',
      patch: { ask: 'a'.repeat(400), note: 'x'.repeat(4000) },
    });
    expect(limit.doc.views[0]?.note).toHaveLength(4000);
  });
});
