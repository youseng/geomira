import { expect, it } from 'vitest';
import { lit } from '@geomira/kernel/expr';
import { fromNumber } from '@geomira/num/rational';
import { print } from '@geomira/lang/print';
import { buildScene } from '@geomira/scene/build';
import { edit, editorOf, idOf, valueOf, xyOf } from './helpers/editor';
import { call, ref } from '@geomira/kernel/expr';

it('binds the first appearing root to P and keeps both branches and its original dependent across reopening', () => {
  let s = editorOf('A=(0,0)\nB=(3,0)\nC=(4,0)\nP on segment BC such that PA = 2\nM=midpoint(P,A)');
  const move = (x: number) => {
    s = edit(s, {
      kind: 'redefine',
      id: idOf(s, 'B'),
      def: call('point', [lit(fromNumber(x)), lit(fromNumber(0))]),
    });
  };
  move(1);
  expect(xyOf(s, 'P')).toEqual([2, 0]);
  expect(xyOf(s, 'M')).toEqual([1, 0]);
  expect(s.doc.objects.find((o) => o.name === 'P_1')?.style.label).toBe('P');
  move(-3);
  expect(xyOf(s, 'P_1')).toEqual([2, 0]);
  expect(xyOf(s, 'P_2')).toEqual([-2, 0]);
  expect(s.doc.objects.find((o) => o.name === 'P_1')?.style.label).toBeUndefined();
  s = editorOf(print(s.doc));
  move(1);
  expect(valueOf(s, 'P_2').kind).toBe('undefined');
  expect(xyOf(s, 'M')).toEqual([1, 0]);
  move(-3);
  expect(xyOf(s, 'P_2')).toEqual([-2, 0]);
});
it('plots a coincident segment and accepts a saved placement only within the valid half', () => {
  let s = editorOf('A=(-2,0)\nB=(2,0)\nP on segment AB such that collinear(A,P,B), PA < PB');
  expect(valueOf(s, 'P').kind).toBe('undefined');
  const regions = buildScene(s.doc, s.values.values).primitives.filter((p) =>
    p.name.startsWith('region_'),
  );
  expect(regions).toHaveLength(1);
  s = edit(s, {
    kind: 'redefine',
    id: idOf(s, 'P'),
    def: call('condition_member', [
      ref(idOf(s, 'branch_P')),
      lit(fromNumber(0.5)),
      { kind: 'str', value: '0' },
    ]),
  });
  expect(xyOf(s, 'P')).toEqual([-1, 0]);
  expect(xyOf(editorOf(print(s.doc)), 'P')).toEqual([-1, 0]);
});
