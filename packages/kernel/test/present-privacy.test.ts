import { expect, it } from 'vitest';
import { emptyDocument, type Document } from '../src/document';
import { withoutNotes } from '../src/views';

it('removes just the private field, preserving empty questions and every authoring object', () => {
  const original = {
    ...emptyDocument(),
    views: [
      { name: 'first', layerVisibility: { main: true }, ask: '', note: '' },
      {
        name: 'second',
        layerVisibility: { main: false },
        frame: { width: 830, height: 620 },
        viewport: { cx: 1, cy: 2, zoom: 31 },
        note: 'הערה\n"PRIVATE"\\',
      },
      { name: 'third', layerVisibility: {}, ask: 'PUBLIC' },
    ],
  } satisfies Document;
  const before = structuredClone(original);
  const share = withoutNotes(original);
  expect(share.views).toStrictEqual([
    { name: 'first', layerVisibility: { main: true }, ask: '' },
    {
      name: 'second',
      layerVisibility: { main: false },
      frame: { width: 830, height: 620 },
      viewport: { cx: 1, cy: 2, zoom: 31 },
    },
    original.views[2],
  ]);
  expect({ ...share, views: original.views }).toStrictEqual(before);
  expect(original).toStrictEqual(before);
  expect(withoutNotes(share)).toBe(share);
});
