/** Image settings can remove authored objects and claims in other layers. */
import { describe, expect, it } from 'vitest';
import { findObjectByName } from '@geomira/kernel/document';
import { requestImageEdit } from '../src/image-review';
import { EditorStore } from '../src/store';
import { registry } from './helpers';

const FIGURE = [
  '@version 1',
  '@layer image = image(f, main)',
  '@layer aux',
  '@view images [layers=-main,image,-aux]',
  'O = (0, 0)',
  'C = (0, 4)',
  'Q = (2, 2)',
  'f = inversion(O, 9)',
  'style Q* [hidden]',
  'M = midpoint(C*, Q*) [layers=image]',
  'P = apply(inverse(f), M)',
  'assume dist(O, C*) < dist(O, Q*)',
  'claim collinear(C*, M, Q*)',
].join('\n');

function setup(source = FIGURE) {
  const store = new EditorStore({ registry }, () => undefined);
  store.openText(source, 'link');
  const object = findObjectByName(store.current().doc, 'Q');
  if (!object) throw new Error('Missing Q');
  const edit = {
    kind: 'liveStyle',
    id: object.id,
    style: { noimage: true },
    session: 'start',
  } as const;
  return { store, edit };
}

describe('reviewing image loss before committing', () => {
  it('reports the exact cascade with no edits or autosave, then accepts as one undoable edit', () => {
    const { store, edit } = setup();
    const before = store.current();
    let changed = 0;
    const review = requestImageEdit(store, edit, () => {
      changed++;
    });
    expect(review?.objects).toEqual(['M', 'P']);
    expect(review?.images).toEqual(['Q*', 'P*']);
    expect(review?.claims).toBe(1);
    expect(review?.assumptions).toBe(1);
    expect(store.current()).toBe(before);
    expect(store.autosave.wasEdited()).toBe(false);
    expect(changed).toBe(0);
    review?.accept();
    expect(changed).toBe(1);
    const after = store.current().doc;
    expect(findObjectByName(after, 'P')).toBeUndefined();
    expect(after.claims).toHaveLength(0);
    expect(after.assumptions).toHaveLength(0);
    store.apply({ kind: 'undo' });
    expect(store.current().doc).toEqual(before.doc);
    store.apply({ kind: 'redo' });
    expect(store.current().doc).toEqual(after);
  });

  it('does not apply a stale review after a document change', () => {
    const { store, edit } = setup();
    const review = requestImageEdit(store, edit);
    store.apply({ kind: 'style', id: edit.id, style: { color: 'blue' } });
    const updated = store.current().doc;
    review?.accept();
    expect(store.current().doc).toBe(updated);
    expect(store.getSnapshot().notice?.tone).toBe('refusal');
  });

  it('flags a saved view that would have no visible layer even on ordinary layer removal', () => {
    const { store } = setup(
      '@version 1\n@layer solo\n@view proof [layers=-main,solo]\nQ=(1,1) [layers=solo]',
    );
    const layer = store.current().doc.layers.find((l) => l.name === 'solo');
    const review = requestImageEdit(store, { kind: 'removeLayer', id: layer?.id ?? '' });
    expect(review?.emptyViews).toEqual(['proof']);
    expect(review?.objects).toEqual([]);
  });

  it('does not delay a harmless setting or an immediate lock refusal', () => {
    const { store, edit } = setup('@version 1\nQ = (1, 2)');
    expect(requestImageEdit(store, edit)).toBeNull();
    expect(findObjectByName(store.current().doc, 'Q')?.style.noimage).toBe(true);
    const locked = setup();
    locked.store.apply({ kind: 'updateLayer', id: 'main', patch: { locked: true } });
    const before = locked.store.current();
    expect(requestImageEdit(locked.store, locked.edit)).toBeNull();
    expect(locked.store.current()).toBe(before);
    expect(locked.store.getSnapshot().notice?.tone).toBe('refusal');
  });
});
