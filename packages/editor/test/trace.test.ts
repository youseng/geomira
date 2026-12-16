import { it, expect } from 'vitest';
import { print } from '@geomira/lang/print';
import { tracePlan, reverseTrace } from '@geomira/kernel/trace';
import { runCommand } from '../src/command';
import { toolInput } from '../src/machine';
import { chooseTool } from '../src/selection-tool';
import {
  drawTraces,
  traceInput,
  traceOptions,
  addTraceFit,
  moveTrace,
  traceFraction,
} from '../src/trace';
import { edit, editorOf, env, idOf, xyOf } from './helpers/editor';
import type { EditorState } from '../src/state';
import type { EditResult } from '../src/result';

function ok(v: EditResult) {
  if (!v.ok) throw new Error(v.reason);
  return v.state;
}
const base = 'A=(0,0)\nB=(6,0)\nD=on(segment(A,B),1/4)\nX=midpoint(A,D)\nY=midpoint(B,D)';
const display = base + '\nk=trace(X,D)';
function command(s: EditorState, input: string) {
  const v = runCommand(s, input, env);
  if (v.kind === 'error') throw new Error(v.reason);
  return v.result.state;
}
function at(s: EditorState, name: string) {
  return s.values.values.get(idOf(s, name));
}
function explore(s: EditorState) {
  return ok(
    chooseTool(edit(s, { kind: 'select', mode: 'replace', ids: [idOf(s, 'k')] }), 'trace', env),
  );
}

it('two simultaneous traces in one batch are real objects and survive editing and reopening', () => {
  const initial = editorOf(base);
  const s = command(initial, 'trace X,Y by D');
  const paths = traceOptions(s).traces;
  expect(paths.map((o) => o.name)).toEqual(['locus', 'locus_1']);
  expect(paths[0]?.style.color).not.toEqual(paths[1]?.style.color);
  expect(at(s, 'locus')).toMatchObject({ kind: 'trace', fit: { kind: 'line' } });
  expect(print(edit(s, { kind: 'undo' }).doc)).toBe(print(initial.doc));
  const renamed = edit(s, { kind: 'rename', id: idOf(s, 'X'), name: 'Z' });
  expect(print(renamed.doc)).toContain('trace(Z, D)');
  const reloaded = editorOf(print(renamed.doc));
  expect(at(reloaded, 'locus')).toEqual(at(s, 'locus'));
  const removed = edit(reloaded, { kind: 'remove', id: idOf(reloaded, 'D') });
  expect(traceOptions(removed).traces).toHaveLength(0);
});

it('supports guided picks, adding a target and ordinary fit objects', () => {
  let s = ok(chooseTool(editorOf(base), 'trace', env));
  s = ok(toolInput(s, { kind: 'object', id: idOf(s, 'X') }, env));
  s = ok(traceInput(s, env, [idOf(s, 'Y')], undefined, true));
  s = ok(toolInput(s, { kind: 'object', id: idOf(s, 'D') }, env));
  const created = ok(drawTraces(s, env));
  const id = idOf(created, 'locus');
  expect(traceOptions(created).traces).toHaveLength(2);
  const fitted = ok(addTraceFit(created, id, env));
  expect(at(fitted, 'l')?.kind).toBe('line');
  expect(print(fitted.doc)).toContain('l = trace_fit(locus, "line")');
  const after = command(fitted, 'P=on(locus,1/4); g=perp(P,l)');
  expect(xyOf(after, 'P')).toEqual([0.75, 0]);
  expect(at(after, 'g')?.kind).toBe('line');
});

it('recovers a configuration from a stroke click with one undo and plays through a coalesced drag', () => {
  const s = explore(editorOf(display)),
    id = idOf(s, 'k'),
    d = idOf(s, 'D');
  const p = tracePlan(s.doc, s.values, id);
  if (typeof p === 'string') throw new Error(p);
  expect(traceFraction(s, p)).toBeCloseTo(0.25, 5);
  const reversed = ok(traceInput(s, env, [id], { x: 2.1, y: 0 }));
  expect(xyOf(reversed, 'D')[0]).toBeCloseTo(4.2, 8);
  expect(xyOf(reversed, 'X')[0]).toBeCloseTo(2.1, 8);
  expect(print(edit(reversed, { kind: 'undo' }).doc)).toBe(print(s.doc));
  let drag = edit(s, { kind: 'dragStart', id: d });
  for (let i = 0; i <= 10; i++) drag = ok(moveTrace(drag, env, { id }, i / 10));
  const moved = edit(drag, { kind: 'dragEnd' });
  expect(xyOf(moved, 'D')).toEqual([6, 0]);
  expect(print(edit(moved, { kind: 'undo' }).doc)).toBe(print(s.doc));
});
it('supports free drivers on inline curves and multiple preimages', () => {
  const start = editorOf('O=(0,0)\nA=(4,0)\nB=(2,1)\nP=(2,2)\nX=foot(P,line(O,A))');
  const s = command(start, 'trace X by P along circle(O,A)');
  const id = idOf(s, 'locus'),
    v = at(s, 'locus'),
    p = tracePlan(s.doc, s.values, id);
  if (typeof p === 'string' || v?.kind !== 'trace') throw new Error('invalid plan');
  const choices = reverseTrace(p, v, { x: 1, y: 0 }, 0.01, 5);
  expect(choices.length).toBe(2);
  const ys = choices.map((q) => p.position(q.t)?.y ?? 0);
  expect(ys[0]).toBeCloseTo(-(ys[1] ?? 0), 6);
  expect(xyOf(s, 'P')).toEqual([2, 2]);
});
it('allows a batch to declare inputs, trace them and construct a dependent point', () => {
  const s = command(editorOf(''), base.replaceAll('\n', '; ') + '; trace X by D; Q=on(locus, 1/2)');
  expect(xyOf(s, 'Q')).toEqual([1.5, 0]);
});
