import { expect, it } from 'vitest';
import { applyEdit } from '@geomira/editor/edit';
import { createEditor } from '@geomira/editor/state';
import { parsePortable, printPortable } from '@geomira/lang/portable';
import { worldRect } from '@geomira/scene/viewport';
import { diagramFrame } from '../src/handout/DiagramFigure';
import { handoutSnapshot, viewDiagrams } from '../src/handout/views';
import { LESSONS } from '../src/examples';
import { registry } from './helpers';

const size = { width: 800, height: 400 };

function editor(...lines: string[]) {
  const text = lines.join('\n');
  const { doc, diagnostics } = parsePortable(
    text.startsWith('@version') ? text : '@version 1\n' + text,
    registry,
  );
  expect(diagnostics).toEqual([]);
  return createEditor(doc, { registry });
}

it('removes private fields and earlier edits before handing a snapshot to the composer', () => {
  const state = editor('@view start [layers=main] [ask="Public"] [note="PRIVATEOLD"]', 'P=(1,2)');
  const edit = applyEdit(
    state,
    { kind: 'updateView', name: 'start', patch: { note: 'PRIVATENEW' } },
    { registry },
  );
  if (!edit.ok) throw new Error(edit.reason);
  const snapshot = { state: edit.state, openCount: 3, writeUp: 'Public writing' };
  const clean = handoutSnapshot(snapshot);
  expect(printPortable(clean.state.doc)).toContain('[ask="Public"]');
  expect(clean.writeUp).toBe('Public writing');
  expect(
    JSON.stringify(clean, (_, value: unknown) =>
      typeof value === 'bigint' ? String(value) : value,
    ),
  ).not.toContain('PRIVATE');
  expect(clean.state.doc).toBe(handoutSnapshot(snapshot).state.doc);
  const block = viewDiagrams(clean.state, size, 3)[0];
  if (!block) throw new Error('Missing view');
  const result = diagramFrame(clean.state, size, block);
  if (!result.ok) throw new Error(result.problem);
  expect(printPortable(result.frame.doc)).not.toContain('PRIVATE');
  expect(snapshot.state.doc.views[0]?.note).toBe('PRIVATENEW');
  expect(snapshot.state.history.past[0]?.before.views[0]?.note).toBe('PRIVATEOLD');
});

it('keeps the questions of every consecutive repeated drawing in order', () => {
  const reflection = LESSONS[0];
  if (!reflection) throw new Error('Missing lesson');
  const state = editor(reflection.text);
  const blocks = viewDiagrams(state, size, 7);
  expect(blocks.map((b) => b.id)).toEqual([7, 8, 9, 10]);
  const q1 = 'Where does H′ lie as A moves?';
  const q2 = 'Why? Which angles does the reflection make equal?';
  const q3 = 'How is ∠BHC related to ∠BAC?';
  expect(blocks.map((b) => b.caption)).toEqual([q1, q1 + '\n' + q2, q2 + '\n' + q3, q3]);
  expect(blocks.every((b) => b.viewport === blocks[0]?.viewport)).toBe(true);
  expect(JSON.stringify(blocks)).not.toContain('Drag A');
});

it('keeps private fields out of an individual export frame even outside the composer', () => {
  const state = editor('@view first [layers=main] [note="PRIVATE"]', 'A=(0,1)');
  const block = viewDiagrams(state, size, 1)[0];
  if (!block) throw new Error('Missing view');
  const result = diagramFrame(state, size, block);
  if (!result.ok) throw new Error(result.problem);
  expect(printPortable(result.frame.doc)).not.toContain('PRIVATE');
  expect(state.doc.views[0]?.note).toBe('PRIVATE');
});

it('preserves the prepared viewport and frame, distinguishing different framings of the same picture', () => {
  const state = editor(
    'A=(0,0)',
    '@view first [layers=main] [viewport=-2,4,20] [frame=800,800] [ask="Look here?"]',
    '@view again [layers=main] [viewport=-2,4,20] [frame=800,800]',
    '@view closer [layers=main] [viewport=-2,4,20] [frame=800,500] [ask=""]',
    '@view pan [layers=main] [viewport=3,4,20] [frame=800,500]',
    '@view legacy [layers=main] [viewport=3,4,20]',
  );
  const blocks = viewDiagrams(state, size, 1);
  expect(blocks.map((b) => b.caption)).toEqual(['Look here?', '', '', '']);
  expect(blocks.map((b) => b.viewport)).toEqual([
    { cx: -2, cy: 4, zoom: 10 },
    { cx: -2, cy: 4, zoom: 16 },
    { cx: 3, cy: 4, zoom: 16 },
    { cx: 3, cy: 4, zoom: 20 },
  ]);
  const first = blocks[0];
  if (!first) throw new Error('Missing first view');
  expect(worldRect({ viewport: first.viewport, size }, 0)).toEqual({
    minX: -42,
    maxX: 38,
    minY: -16,
    maxY: 24,
  });
});

it('joins visually identical neighbours, respects explicit clearing and keeps a return to an earlier drawing', () => {
  const state = editor(
    '@layer empty',
    '@layer next',
    'A=(0,0)',
    'B=(8,0) [layers=next]',
    '@view start [layers=main] [ask="First?"]',
    '@view emptyLayer [layers=main,empty] [ask="More?"]',
    '@view same [layers=main,empty] [note="No hint"]',
    '@view next [layers=main,next] [ask=""]',
    '@view back [layers=main]',
  );
  const blocks = viewDiagrams(state, size, 1);
  expect(blocks.map((b) => b.caption)).toEqual(['First?\nMore?', '', '']);
  const labels = blocks.map((block) =>
    block.layers.map((id) => state.doc.layers.find((l) => l.id === id)?.name),
  );
  expect(labels).toEqual([['main'], ['main', 'next'], ['main']]);
  for (const b of blocks) expect(b.viewport.cx).toBe(4);
});

it('keeps opacity changes and excludes unlisted layers, marks and ink from both fit and diagram', () => {
  const state = editor(
    '@layer dim [opacity=0.5]',
    '@layer secret',
    'A=(0,0) [layers=main,dim]',
    'B=(8,0) [layers=main,dim]',
    'Z=(1000,500) [layers=secret]',
    '@view bright [layers=main] [ask="Find $$x^2$$"]',
    '@view fade [layers=dim]',
    'claim equal(A,A)',
    '@stroke "#334455" 3 1000 1000 1200 1200',
  );
  const blocks = viewDiagrams(state, size, 1);
  expect(blocks).toHaveLength(2);
  for (const block of blocks) {
    expect(block.caption).toBe('Find $$x^2$$');
    expect(block).toMatchObject({ marks: false, ink: false, viewport: { cx: 4, cy: 0 } });
    const result = diagramFrame(state, size, block);
    if (!result.ok) throw new Error(result.problem);
    expect(result.frame.scene.primitives.map((p) => p.name)).toEqual(['A', 'B']);
    expect(result.frame.doc.claims).toEqual([]);
    expect(result.frame.doc.strokes).toEqual([]);
  }
});

it('uses only the shown derived layer in an image-only view and keeps the original inputs', () => {
  const state = editor(
    '@layer inv = image(f, main) [suffix=*]',
    'O=(0,0)',
    'A=(2,0)',
    'w=circle(O,A) [noimage]',
    'f=inversion(w)',
    'P=(1,1)',
    '@view image [layers=inv] [ask="What changed?"]',
  );
  const block = viewDiagrams(state, size, 1)[0];
  if (!block) throw new Error('Missing inversion');
  const result = diagramFrame(state, size, block);
  if (!result.ok) throw new Error(result.problem);
  const names = result.frame.scene.primitives.map((p) => p.name);
  expect(names).toContain('P*');
  expect(names).not.toContain('P');
  expect(state.doc.layers.every((l) => l.visible)).toBe(true);
  expect(viewDiagrams(editor('A=(0,0)'), size, 1)).toEqual([]);
});
