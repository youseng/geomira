import { expect, it } from 'vitest';
import { lit } from '@geomira/kernel/expr';
import { fromNumber } from '@geomira/num/rational';
import { positionOnLocus, trackOf } from '@geomira/kernel/condition';
import { print } from '@geomira/lang/print';
import { objectsByLayer } from '../src/panels';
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

it('retains assigned names through a tangent and filters private branch objects out of the panel', () => {
  let s = editorOf('O=(0,0)\nA=(-3,2)\nB=(3,2)\nP on line AB such that PO = 2');
  let visible = buildScene(s.doc, s.values.values).primitives.filter((p) =>
    p.name.startsWith('P_'),
  );
  expect(visible).toHaveLength(1);
  expect(visible[0]?.label?.text).toBe('P');
  const names = objectsByLayer(s).flatMap((l) => l.rows.map((r) => r.name));
  expect(names).not.toContain('branch_P_1');
  expect(names).not.toContain('P_2');
  s = edit(s, { kind: 'dragStart', id: idOf(s, 'O') });
  s = edit(s, { kind: 'dragMove', to: { x: 0, y: 1 } });
  s = edit(s, { kind: 'dragEnd' });
  visible = buildScene(s.doc, s.values.values).primitives.filter((p) => p.name.startsWith('P_'));
  expect(visible.map((p) => p.name)).toEqual(['P_1', 'P_2']);
  const restored = edit(s, { kind: 'undo' });
  expect(
    buildScene(restored.doc, restored.values.values).primitives.filter((p) =>
      p.name.startsWith('P_'),
    ),
  ).toHaveLength(1);
  expect(print(edit(restored, { kind: 'redo' }).doc)).toBe(print(s.doc));
});

it('restores a chosen exterior ray after it disappears from a moving segment', () => {
  let s = editorOf(
    'A=(1,3)\nB=(-2,0)\nC=(3,0)\nD=(-4,0)\nE=(5,0)\nP on segment DE such that angle APB = angle APC\nM=midpoint(P,A)',
  );
  const path = idOf(s, 'branch_P');
  const track = trackOf(s.values.values.get(path));
  if (!track) throw new Error('Expected a locus');
  const pos = positionOnLocus(track, { x: -3, y: 0 }, s.values.ctx);
  if (!pos) throw new Error('Expected a placeable exterior ray');
  s = edit(s, {
    kind: 'redefine',
    id: idOf(s, 'P'),
    def: call('condition_member', [
      ref(path),
      lit(fromNumber(pos.t)),
      { kind: 'str', value: String(pos.index) },
    ]),
  });
  expect(xyOf(s, 'P')).toEqual([-3, 0]);
  const move = (x: number) => {
    s = edit(s, {
      kind: 'redefine',
      id: idOf(s, 'D'),
      def: call('point', [lit(fromNumber(x)), lit(fromNumber(0))]),
    });
  };
  move(0);
  expect(valueOf(s, 'P').kind).toBe('undefined');
  expect(valueOf(s, 'M').kind).toBe('undefined');
  s = editorOf(print(s.doc));
  move(-4);
  expect(xyOf(s, 'P')).toEqual([-3, 0]);
  expect(xyOf(s, 'M')).toEqual([-1, 1.5]);
});

it('shows only the named locus pieces present on the selected carrier', () => {
  const s = editorOf(
    'A=(1,3)\nB=(-2,0)\nC=(3,0)\nP on segment BC such that angle APB = angle APC, show locus',
  );
  const loci = objectsByLayer(s)
    .flatMap((l) => l.rows.map((r) => r.name))
    .filter((n) => n.startsWith('locus_P'));
  expect(loci).toEqual(['locus_P_3']);
});
