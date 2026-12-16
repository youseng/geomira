import { expect, it } from 'vitest';
import { chooseTool } from '../src/selection-tool';
import { evaluationOf } from '../src/state';
import { moveTrace } from '../src/trace';
import { edit, editorOf, env, idOf, ok, valueOf, xyOf } from './helpers/editor';

it('a complete sweep reuses paths, keeps the figure live and remains one undo', () => {
  const doc = editorOf(
    [
      'A=(0,0)',
      'B=(6,0)',
      'C=(0,8)',
      'D=on(segment(A,B),1/4)',
      'M=midpoint(A,D)',
      'X=midpoint(C,D)',
      'p=trace(M,D)',
      'q=trace(X,D)',
    ].join('\n'),
  );
  const start = ok(
    chooseTool(edit(doc, { kind: 'select', mode: 'replace', ids: [idOf(doc, 'p')] }), 'trace', env),
  );
  const id = idOf(start, 'p');
  let s = edit(start, { kind: 'dragStart', id: idOf(start, 'D') });
  for (let i = 0; i <= 20; i++) {
    s = ok(moveTrace(s, env, { id }, i / 20));
    expect(valueOf(s, 'p')).toBe(valueOf(start, 'p'));
    expect(valueOf(s, 'q')).toBe(valueOf(start, 'q'));
    expect(xyOf(s, 'M')[0]).toBeCloseTo((3 * i) / 20, 10);
    if (i % 5 === 0) expect(s.values).toEqual(evaluationOf(s.doc, env));
  }
  const end = edit(s, { kind: 'dragEnd' });
  expect(xyOf(end, 'D')).toEqual([6, 0]);
  const undo = edit(end, { kind: 'undo' });
  expect(undo.doc).toEqual(doc.doc);
  expect(undo.values).toEqual(doc.values);
});
