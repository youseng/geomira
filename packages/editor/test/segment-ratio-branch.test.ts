import { expect, it } from 'vitest';
import { evalClaim } from '@geomira/claims/eval-claim';
import { print } from '@geomira/lang/print';
import { edit, editorOf, env, idOf, valueOf, xyOf } from './helpers/editor';

type State = ReturnType<typeof editorOf>;

function drag(s: State, name: string, x: number, y: number) {
  const picked = edit(s, { kind: 'dragStart', id: idOf(s, name) });
  const moved = edit(picked, { kind: 'dragMove', to: { x, y } });
  return edit(moved, { kind: 'dragEnd' });
}

function checkBisector(s: State, x: number) {
  const ab = Math.hypot(x + 5, 6);
  const ac = Math.hypot(x - 5, 6);
  expect(xyOf(s, 'Q')[0]).toBeCloseTo((5 * (ab - ac)) / (ab + ac), 11);
  expect(xyOf(s, 'Q_1')).toEqual(xyOf(s, 'Q'));
  expect(valueOf(s, 'Q_2').kind).toBe('undefined');
  expect(valueOf(s, 'r').kind).toBe('line');
  expect(s.doc.claims).toHaveLength(3);
  for (const claim of s.doc.claims)
    expect(evalClaim(s.doc, claim.id, env.registry).value).toBe('true');
}

it.each([-1, 0, 1])('keeps the internal bisector from apex x = %s across symmetry', (start) => {
  const s = editorOf(
    [
      'A=(' + String(start) + ',6)',
      'B=(-5,0)',
      'C=(5,0)',
      'Q on segment BC such that BQ/QC=AB/AC',
      'r=segment(A,Q)',
      'U=foot(Q,line(A,B))',
      'V=foot(Q,line(A,C))',
      'claim QU=QV',
      'claim ∠BAQ=∠QAC',
      'claim BQ·AC=QC·AB',
    ].join('\n'),
  );
  const opposite = start < 0 ? 1 : -1;
  const moved = drag(s, 'A', opposite, 6);
  checkBisector(moved, opposite);
  checkBisector(edit(moved, { kind: 'undo' }), start);
  const equal = drag(editorOf(print(moved.doc)), 'A', 0, 6);
  checkBisector(equal, 0);
  checkBisector(drag(equal, 'A', -opposite, 6), -opposite);
});

const base = 'A=(0,0)\nB=(12,0)\nM=(4,0)\nk=dist(A,M)/dist(M,B)\n';

it.each(['PA/PB=k', 'PA=k·PB'])('agrees with exact division in either direction for %s', (rule) => {
  for (const carrier of ['segment AB', 'segment BA', 'segment s']) {
    let s = editorOf(
      base + 's=segment(B,A)\nP on ' + carrier + ' such that ' + rule + '\nclaim P=M',
    );
    for (const x of [8, 6, 3]) {
      s = drag(s, 'M', x, 0);
      const reopened = editorOf(print(s.doc));
      expect(xyOf(reopened, 'P')[0]).toBeCloseTo(x, 12);
      expect(valueOf(reopened, 'P_2').kind).toBe('undefined');
      expect(evalClaim(reopened.doc, reopened.doc.claims[0]?.id ?? -1, env.registry)).toEqual({
        value: 'true',
        rung: 'exact over Q',
      });
    }
  }
});

it('honours explicit orientation and keeps distinct external roots on other carriers', () => {
  for (const carrier of ['line AB', 'ray AB', 'segment DE']) {
    const s = editorOf(base + 'D=(-16,0)\nE=(30,0)\nP on ' + carrier + ' such that PA/PB=k');
    const moved = drag(s, 'M', 8, 0);
    const xs = ['P_1', 'P_2'].map((p) => xyOf(moved, p)[0]).sort((a, b) => a - b);
    expect(xs[0]).toBeCloseTo(8, 12);
    expect(xs[1]).toBeCloseTo(24, 12);
  }
  const signed = editorOf(base + 'P on segment AB such that PA/PB=k, along(+)');
  expect(xyOf(signed, 'P')[0]).toBeCloseTo(4, 12);
  expect(valueOf(drag(signed, 'M', 8, 0), 'P').kind).toBe('undefined');
});
