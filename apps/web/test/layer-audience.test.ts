import { expect, it } from 'vitest';
import { findObjectByName } from '@geomira/kernel/document';
import { prepare, saveLayout } from '../src/handout/draft';
import { handoutSnapshot } from '../src/handout/views';
import { requestImageEdit } from '../src/image-review';
import { EditorStore } from '../src/store';
import { registry } from './helpers';

const source = [
  '@version 1',
  '@layer given',
  '@layer answer [visible=false]',
  '@view question [layers=main,given,-answer] [note="coaching only"]',
  '@view solution [layers=main,given,answer]',
  '@view hints [layers=-main,given,-answer]',
  'A=(-3,-2) [layers=given]',
  'B=(3,-2) [layers=given]',
  'M=midpoint(A,B) [layers=answer]',
  'u=circle(M,A) [layers=answer]',
  'X=(1,2) [hidden, layers=answer]',
  'Y=(1,3) [layers=answer,given]',
].join('\n');

it('guards a presentation of the current drawing even without a view or layout', () => {
  const store = new EditorStore({ registry }, () => undefined);
  store.openText(
    source
      .split('\n')
      .filter((s) => !s.startsWith('@view'))
      .join('\n'),
    'example',
  );
  const layer = store.current().doc.layers.find((l) => l.name === 'answer');
  if (!layer) throw new Error('No answer layer');
  const before = store.getSnapshot();
  const warning = requestImageEdit(store, { kind: 'removeLayer', id: layer.id });
  expect(warning?.audience?.current).toBe(true);
  expect(warning?.audience?.objects).toEqual(['M', 'u']);
  expect(store.getSnapshot()).toBe(before);
});

function setup() {
  const store = new EditorStore({ registry }, () => undefined);
  store.openText(source, 'example');
  const snap = handoutSnapshot(store.getSnapshot());
  const { doc } = snap.state;
  const answer = doc.layers.find((l) => l.name === 'answer');
  if (!answer) throw new Error('Missing layer');
  const draft = prepare(snap, { width: 960, height: 720 });
  const starter = draft.starter;
  if (!starter) throw new Error('Missing starter diagram');
  const key = { ...starter, id: 3, layers: [answer.id], caption: 'Teacher answer' };
  const layout = saveLayout({ ...draft, sections: [starter, key] }, doc, '');
  store.setHandout(layout);
  return { store, layout, remove: { kind: 'removeLayer', id: answer.id } as const };
}

it('identifies newly visible objects and affected figures without copying notes or captions', () => {
  const { store, remove } = setup();
  const before = store.getSnapshot();
  const warning = requestImageEdit(store, remove);
  expect(warning?.audience).toEqual({
    objects: ['M', 'u'],
    views: ['question'],
    diagrams: [1],
    emptyDiagrams: [2],
  });
  expect(JSON.stringify(warning)).not.toMatch(/coaching only|Teacher answer/u);
  expect(store.getSnapshot()).toBe(before);
  warning?.accept();
  expect(findObjectByName(store.current().doc, 'M')?.layers).toEqual(['main']);
  store.apply({ kind: 'undo' });
  expect(store.current().doc).toEqual(before.state.doc);
});

it('checks a batch move and refuses to confirm it against a newer handout', () => {
  const { store, layout } = setup();
  const id = findObjectByName(store.current().doc, 'M')?.id ?? -1;
  const before = store.current().doc;
  const warning = requestImageEdit(store, {
    kind: 'batch',
    label: 'Move M',
    edits: [{ kind: 'setLayers', id, layers: ['main'] }],
  });
  expect(warning?.audience).toEqual({
    objects: ['M'],
    views: ['question'],
    diagrams: [1],
    emptyDiagrams: [],
  });
  store.setHandout({ ...layout, sections: [] });
  warning?.accept();
  expect(store.current().doc).toBe(before);
  expect(store.getSnapshot().notice?.tone).toBe('refusal');
});

it('still guards an audience view without a saved handout, even with no image layer', () => {
  const { store, remove } = setup();
  store.setHandout(undefined);
  expect(requestImageEdit(store, remove)?.audience).toEqual({
    objects: ['M', 'u'],
    views: ['question'],
    diagrams: [],
    emptyDiagrams: [],
  });
});
