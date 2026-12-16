import { expect, it } from 'vitest';
import { tracePlan } from '@geomira/kernel/trace';
import { findObject } from '@geomira/kernel/document';
import { toNumber } from '@geomira/num/rational';
import { print } from '@geomira/lang/print';
import { applyEdit } from '../src/edit';
import { chooseTool } from '../src/selection-tool';
import { moveTrace, traceFraction, traceInput } from '../src/trace';
import { edit, editorOf, env, idOf, ok, valueOf, xyOf } from './helpers/editor';
import type { EditorState } from '../src/state';

// The midpoint of D and its reflection traverses the same segment twice. Moving C
// changes the division ratio and separates those visits into two halves of an ellipse.
const folded = [
  'A=(0,0)',
  'B=(6,0)',
  'C=(3,0)',
  'D=on(circle(A,B),90)',
  'M=divide(D,reflect(D,line(A,B)),dist(A,C)/dist(A,B))',
  'h=trace(M,D)',
  'P=on(h,0.75)',
  'X=midpoint(P,A)',
  'j=trace(X,P)',
].join('\n');

function explore(text: string) {
  const s = ok(chooseTool(editorOf(text), 'trace', env));
  return ok(traceInput(s, env, [idOf(s, 'j')]));
}

function plan(s: EditorState) {
  const p = tracePlan(s.doc, s.values, idOf(s, 'j'));
  if (typeof p === 'string') throw new Error(p);
  return p;
}

function parameter(s: EditorState) {
  const def = findObject(s.doc, idOf(s, 'P'))?.def;
  const t = def?.kind === 'call' && def.tool === 'on' ? def.args[1] : undefined;
  if (t?.kind !== 'lit') throw new Error('P must remain a glider');
  return toNumber(t.value);
}

it('retains the visit selected by the slider when a folded path opens into an ellipse', () => {
  const s = explore(folded);
  const id = idOf(s, 'j');
  const placed = ok(moveTrace(s, env, { id }, 0.8));
  expect(parameter(placed)).toBe(0.8);
  const reopened = editorOf(print(placed.doc).replace('C = (3, 0)', 'C = (2, 0)'));
  expect(xyOf(reopened, 'P')[1]).toBeLessThan(-1.9);
  expect(print(edit(placed, { kind: 'undo' }).doc)).toBe(print(s.doc));
});

it('preserves the requested visit during playback and restores the prior visit on undo', () => {
  const s = explore(folded);
  const id = idOf(s, 'j');
  let drag = edit(s, { kind: 'dragStart', id: idOf(s, 'P') });
  for (const t of [0.625, 0.8, 0.875, 0.25]) {
    drag = ok(moveTrace(drag, env, { id }, t));
    expect(parameter(drag)).toBe(t);
  }
  const moved = edit(drag, { kind: 'dragEnd' });
  expect(traceFraction(moved, plan(moved), 0.75)).toBe(0.25);
  const restored = edit(moved, { kind: 'undo' });
  expect(print(restored.doc)).toBe(print(s.doc));
  expect(traceFraction(restored, plan(restored), 0.25)).toBe(0.75);
});

it('persists the exact parameter recovered by a reverse lookup on a retraced stroke', () => {
  const s = explore(folded);
  const id = idOf(s, 'j');
  const hit = plan(s).contact(0.875);
  if (!hit) throw new Error('missing contact');
  const reversed = ok(traceInput(s, env, [id], hit));
  const view = reversed.toolState.trace;
  if (!view || !('id' in view) || !view.solutions?.length) throw new Error('missing lookup');
  expect(view.solutions).toHaveLength(2);
  for (const t of view.solutions) {
    const placed = ok(moveTrace(reversed, env, view, t));
    expect(parameter(placed)).toBe(t);
  }
  expect(parameter(reversed)).toBe(view.fraction);
});

it('remembers a glider inside a gap and resumes from its parameter even through an alias', () => {
  const s = explore(
    [
      'A=(-2,0)',
      'B=(2,0)',
      'D=on(segment(A,B),1/4)',
      'M=intersect(line(D,(0,1)),line((1,0),(1,1)))',
      'h=trace(M,D)',
      'k=h',
      'P=on(k,1/2)',
      'X=midpoint(P,A)',
      'j=trace(X,P)',
    ].join('\n'),
  );
  const id = idOf(s, 'j');
  expect(valueOf(s, 'P').kind).toBe('undefined');
  expect(traceFraction(s, plan(s), 0.8)).toBe(0.5);
  const moved = ok(moveTrace(s, env, { id }, 0.75));
  expect(parameter(moved)).toBe(0.75);
  expect(valueOf(moved, 'P').kind).toBe('point');
  const missing = moveTrace(moved, env, { id }, 0.5);
  expect(missing.ok).toBe(false);
  expect(missing.state).toBe(moved);
  const restored = edit(moved, { kind: 'undo' });
  expect(traceFraction(restored, plan(restored), 0.75)).toBe(0.5);
});

it('still projects an ordinary pointer drag to a nearby point of the trace', () => {
  const s = explore(folded);
  const dragging = edit(s, { kind: 'dragStart', id: idOf(s, 'P') });
  const moved = edit(dragging, { kind: 'dragMove', to: { x: 3, y: 0.1 } });
  const placed = edit(moved, { kind: 'dragEnd' });
  const [x, y] = xyOf(placed, 'P');
  expect(x).toBeCloseTo(3, 8);
  expect(y).toBeCloseTo(0, 8);
});

it('rejects a stale visit without changing the active drag or its history', () => {
  const s = explore(folded);
  const dragging = edit(s, { kind: 'dragStart', id: idOf(s, 'P') });
  for (const traceParameter of [Number.NaN, -1, 2, 0.5]) {
    const move = { kind: 'dragMove', to: { x: 3, y: 0 }, traceParameter } as const;
    const result = applyEdit(dragging, move, env);
    expect(result.ok).toBe(false);
    expect(result.state).toBe(dragging);
  }
});
