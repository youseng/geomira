import { expect, it } from 'vitest';
import { evalClaim } from '@geomira/claims/eval-claim';
import { print } from '@geomira/lang/print';
import { edit, editorOf, env, idOf, valueOf, xyOf } from './helpers/editor';

const midpoint = 'A=(0.1,0)\nB=(2,0)\nM=midpoint(A,B)';
const decimal = 'A=(1,0)\nB=(1.2,0)\nM=(1.1,0)';

function expectMidpoint(s: ReturnType<typeof editorOf>) {
  const [x, y] = xyOf(s, 'M');
  const [px, py] = xyOf(s, 'P');
  expect(px).toBeCloseTo(x, 12);
  expect(py).toBeCloseTo(y, 12);
  expect(valueOf(s, 'P_2').kind).toBe('undefined');
  expect(valueOf(s, 'locus_P').kind).toBe('line');
  const d = valueOf(s, 'd');
  expect(d.kind === 'number' && d.v).toBeCloseTo(0, 12);
  expect(evalClaim(s.doc, s.doc.claims[0]?.id ?? -1, env.registry)).toEqual({
    value: 'true',
    rung: 'exact over Q',
  });
}

it.each(['PA/PB=k', 'PA=k·PB'])(
  'solves a computed unit ratio once across edits and reopening for %s',
  (condition) => {
    for (const preamble of [midpoint, decimal]) {
      for (const host of ['line', 'ray', 'segment']) {
        const s = editorOf(
          preamble +
            '\nk=dist(M,B)/dist(A,M)\nP on ' +
            host +
            ' AB such that ' +
            condition +
            ', show locus\nd=dist(P,M)\nclaim P=M',
        );
        expectMidpoint(s);
        expectMidpoint(editorOf(print(s.doc)));
        if (preamble === midpoint) {
          let moved = edit(s, { kind: 'dragStart', id: idOf(s, 'A') });
          moved = edit(moved, { kind: 'dragMove', to: { x: 0.2, y: 0 } });
          moved = edit(moved, { kind: 'dragEnd' });
          expectMidpoint(moved);
          expectMidpoint(editorOf(print(moved.doc)));
          expectMidpoint(edit(moved, { kind: 'undo' }));
        }
      }
    }
  },
);

it.each([
  'dist(M,B)/dist(A,M)',
  'dist(M,A)/dist(B,M)',
  'ratio(M,B,A,M)',
  'u/v',
  '1+(u-v)/v',
  '2*u/(2*v)',
  '(-u)/(-v)',
])('keeps the actual midpoint on short, translated segments for %s', (formula) => {
  for (const base of [
    'A=(7.9,5.1)\nB=(8.3,5.2)\nM=midpoint(A,B)',
    'A=(5.1,0)\nB=(5.2,0)\nM=midpoint(A,B)',
    'A=(5.1,0)\nB=(5.2,0)\nM=(5.15,0)',
  ]) {
    const s = editorOf(
      base +
        '\nu=dist(M,B)\nv=dist(A,M)\nk=' +
        formula +
        '\nP on line AB such that PA/PB=k, show locus\nd=dist(P,M)',
    );
    for (const state of [s, editorOf(print(s.doc))]) {
      const dist = valueOf(state, 'd');
      expect(dist.kind === 'number' && dist.v).toBeCloseTo(0, 12);
      expect(valueOf(state, 'P_2').kind).toBe('undefined');
      expect(valueOf(state, 'locus_P').kind).toBe('line');
    }
  }
});

it('uses the measured segments to estimate precision even with unrelated foci', () => {
  const s = editorOf(
    'A=(0,0)\nB=(3,0)\nC=(7.9,5.1)\nE=(8.3,5.2)\nD=midpoint(C,E)\nk=dist(D,E)/dist(C,D)\nP on line AB such that PA=k·PB',
  );
  expect(xyOf(s, 'P')).toEqual([1.5, 0]);
  expect(valueOf(s, 'P_2').kind).toBe('undefined');
});

it('keeps both divisions after a small real displacement on a translated segment', () => {
  const s = editorOf(
    'A=(5.1,0)\nB=(5.2,0)\nM=(5.1501,0)\nk=dist(A,M)/dist(M,B)\nP on line AB such that PA/PB=k, show locus',
  );
  const xs = [xyOf(s, 'P_1')[0], xyOf(s, 'P_2')[0]].sort((a, b) => a - b);
  expect(xs[0]).toBeCloseTo(5.1501, 11);
  expect(xs[1]).toBeCloseTo(30.15, 8);
  expect(valueOf(s, 'locus_P').kind).toBe('circle');
});

it('keeps literal, exact arithmetic and resolved non-unit measurements distinct', () => {
  for (const k of [
    '0.9999999999999999',
    '1.0000000000000002',
    '1+1/100000000000000000',
    'dist(A,C)/dist(A,B)',
  ]) {
    const s = editorOf(
      'A=(0,0)\nB=(1,0)\nC=(1.0000000000001,0)\nk=' +
        k +
        '\nP on line AB such that PA/PB=k, show locus',
    );
    for (const t of [s, editorOf(print(s.doc))]) {
      expect(valueOf(t, 'locus_P').kind).toBe('circle');
      const xs = [xyOf(t, 'P_1')[0], xyOf(t, 'P_2')[0]].map(Math.abs);
      expect(Math.min(...xs)).toBeCloseTo(0.5, 11);
      expect(Math.max(...xs)).toBeGreaterThan(1e12);
    }
  }
});

it('opens an older segment file whose only admissible point was assigned positive slot 1', () => {
  const text = [
    midpoint,
    'k=dist(M,B)/dist(A,M)',
    'locus_P=condition_path("quotient/locus/all/P",A,B,k,segment(A,B),0,A,A,A,A)',
    'branch_P_1=condition_path("quotient/all/all/P/primary",A,B,k,segment(A,B),1,A,A,A,A) [hidden]',
    'P_1=condition_member(branch_P_1,"choose")',
    'branch_P_2=condition_path("quotient/all/all/P/secondary/unbound",A,B,k,segment(A,B),0,A,A,A,A) [hidden]',
    'P_2=condition_member(branch_P_2,"choose")',
    'P=P_1 [hidden]',
    'd=dist(P,M)',
    'claim P=M',
  ].join('\n');
  const s = editorOf(text);
  expectMidpoint(s);
  expectMidpoint(editorOf(print(s.doc)));
});
