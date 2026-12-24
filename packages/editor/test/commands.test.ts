/** Commands in the editor (ADR-0279): typing, dragging, undoing and completing them. */
import { describe, expect, it } from 'vitest';
import { formatExpr } from '@geomira/kernel/selector';
import { completions, runCommand } from '../src/command';
import { applyEdit } from '../src/edit';
import type { EditorState } from '../src/state';
import { editorOf, env, ok } from './helpers/editor';

const APOLLONIUS = `command apollonius(A: point, B: point, k: number = 2)
  P = divide(A, B, k / (1 + k))
  Q = divide(A, B, k / (k - 1))
  result c = diameter_circle(P, Q)
end
`;
const FIGURE = `${APOLLONIUS}A = (0, 0)\nB = (3, 0)\n`;

const typed = (s: EditorState, line: string): EditorState => {
  const r = runCommand(s, line, env);
  if (r.kind === 'error') throw new Error(r.reason);
  return r.result.state;
};
const object = (s: EditorState, name: string) => {
  const o = s.doc.objects.find((x) => x.name === name);
  if (o === undefined) throw new Error(`no ${name}`);
  return o;
};
const definition = (s: EditorState, name: string): string =>
  formatExpr(object(s, name).def, (id) => s.doc.objects.find((o) => o.id === id)?.name);
const radius2 = (s: EditorState, name: string): number | undefined => {
  const v = s.values.values.get(object(s, name).id);
  return v?.kind === 'circle' ? v.r2 : undefined;
};

describe('a command of the figure in the command bar', () => {
  it('is typed like any tool, with or without a name', () => {
    const s = typed(editorOf(FIGURE), 'c = apollonius(A, B, 2)');
    expect(definition(s, 'c')).toBe('apollonius(A, B, 2)');
    expect(radius2(s, 'c')).toBeCloseTo(4);
    expect(typed(s, 'apollonius(A, B, 3)').doc.objects).toHaveLength(4);
  });

  it('is offered by the completions with its inputs', () => {
    const [first] = completions(editorOf(FIGURE), 'c = apo', 7, env);
    expect(first).toMatchObject({ label: 'apollonius', insert: 'apollonius(' });
    expect(completions(editorOf('A = (0, 0)\n'), 'c = apo', 7, env)).toEqual([]);
  });

  it('follows a drag of its inputs, and one undo takes the drag back', () => {
    const s = typed(editorOf(FIGURE), 'c = apollonius(A, B, 2)');
    const id = object(s, 'B').id;
    let t = ok(applyEdit(s, { kind: 'dragStart', id }, env));
    t = ok(applyEdit(t, { kind: 'dragMove', to: { x: 6, y: 0 } }, env));
    t = ok(applyEdit(t, { kind: 'dragEnd' }, env));
    expect(radius2(t, 'c')).toBeCloseTo(16);
    expect(ok(applyEdit(t, { kind: 'undo' }, env)).doc).toEqual(s.doc);
  });
});

describe('editing a command', () => {
  const used = typed(editorOf(FIGURE), 'c = apollonius(A, B)');
  const def = used.doc.commands?.[0];
  if (def === undefined) throw new Error('no command');

  it('changes every use, and one undo brings the old one back', () => {
    const inputs = def.inputs.map((i) =>
      i.value === undefined
        ? i
        : { ...i, value: { ...i.value, value: { num: 3n, den: 1n }, text: '3' } },
    );
    const s = ok(
      applyEdit(used, { kind: 'setCommand', def: { ...def, inputs }, was: 'apollonius' }, env),
    );
    expect(radius2(used, 'c')).toBeCloseTo(4);
    expect(radius2(s, 'c')).toBeCloseTo((9 / 8) ** 2);
    expect(ok(applyEdit(s, { kind: 'undo' }, env)).doc).toEqual(used.doc);
  });

  it('cannot delete one in use', () => {
    const r = applyEdit(used, { kind: 'removeCommand', name: 'apollonius' }, env);
    expect(r).toMatchObject({ ok: false });
  });

  it('expands a use into ordinary objects with the same circle', () => {
    const s = ok(applyEdit(used, { kind: 'expandCommand', id: object(used, 'c').id }, env));
    expect(definition(s, 'c')).toBe('diameter_circle(P, Q)');
    expect(radius2(s, 'c')).toBe(radius2(used, 'c'));
    expect(s.doc.commands).toHaveLength(1);
  });
});
