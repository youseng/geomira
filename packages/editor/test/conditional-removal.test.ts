import { describe, expect, it } from 'vitest';
import { print } from '@geomira/lang/print';
import { buildScene } from '@geomira/scene/build';
import { selectableIds, selectionEdit } from '../src/selection-actions';
import { edit, editorOf, idOf, xyOf } from './helpers/editor';

const BASE = 'A=(0,0)\nB=(3,0)\n';
const POINT = 'P lies on segment AB such that PA = 2\n';
const plain = print(editorOf(BASE).doc);

describe('removing a point satisfying a condition (ADR-0273)', () => {
  it('takes its private helpers, so the same name can be entered again', () => {
    const before = editorOf(BASE + POINT);
    const after = edit(before, { kind: 'remove', id: idOf(before, 'P_1') });
    expect(print(after.doc)).toBe(plain);
    const again = editorOf(`${print(after.doc)}P lies on segment AB such that PA = 1\n`);
    expect(xyOf(again, 'P')).toEqual([1, 0]);
    expect(print(edit(after, { kind: 'undo' }).doc)).toBe(print(before.doc));
  });

  it('keeps the other solution while it is there, and its regions with it', () => {
    let s = editorOf('A=(0,0)\nB=(-3,0)\nC=(3,0)\nP lies on segment BC such that PA = 2\n');
    s = edit(s, { kind: 'remove', id: idOf(s, 'P_1') });
    const names = s.doc.objects.map((o) => o.name);
    expect(xyOf(s, 'P_2')).toEqual([2, 0]);
    expect(names).not.toContain('branch_P_1');
    expect(names).toContain('region_P_1');
    s = edit(s, { kind: 'remove', id: idOf(s, 'P_2') });
    expect(s.doc.objects.map((o) => o.name)).toEqual(['A', 'B', 'C']);
  });

  it('keeps an unseen solution, its branch and the regions something else uses', () => {
    let s = editorOf(`${BASE + POINT}M = midpoint(P_2, A)\nr = region_P_1\n`);
    s = edit(s, { kind: 'remove', id: idOf(s, 'P_1') });
    const names = s.doc.objects.map((o) => o.name);
    expect(names).toEqual(expect.arrayContaining(['P_2', 'branch_P_2', 'M', 'r', 'region_P_1']));
    expect(names).not.toContain('branch_P_1');
  });

  it('select all and Delete removes the whole figure', () => {
    for (const text of [BASE + POINT, `${BASE + POINT}M = midpoint(P, A)\n`]) {
      let s = editorOf(text);
      s = { ...s, selection: selectableIds(s).filter((id) => ![1, 2].includes(id)) };
      const r = selectionEdit(s, { kind: 'remove' });
      if (!r.ok) throw new Error(r.reason);
      expect(print(edit(s, r.edit).doc)).toBe(plain);
    }
  });
});

it('renaming the point shows the new name on the canvas (ADR-0273)', () => {
  let s = editorOf(BASE + POINT);
  s = edit(s, { kind: 'rename', id: idOf(s, 'P_1'), name: 'Q' });
  const drawn = buildScene(s.doc, s.values.values).primitives.find((p) => p.name === 'Q');
  expect(drawn?.label?.text).toBe('Q');
});
