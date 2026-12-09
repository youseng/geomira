import { expect, it } from 'vitest';
import { print } from '@geomira/lang/print';
import { positionLiteral } from '@geomira/kernel/condition';
import { formatRational, parseRational, toNumber } from '@geomira/num/rational';
import { edit, editorOf, idOf, valueOf, xyOf } from './helpers/editor';

function open(source: string) {
  const s = editorOf(source);
  return { text: print(s.doc), value: (name: string) => valueOf(s, name) };
}

const segment = 'A=(0,0)\nB=(-3,0)\nC=(3,0)\n';
it.each([0, 0.37, -0.37, 1 / 3, -1.25e-12, 3.25e21, Number.MIN_VALUE, Number.MAX_VALUE])(
  'preserves the floating-point position %s as a valid .geo decimal',
  (value) => {
    const l = positionLiteral(value);
    const text = l.text ?? formatRational(l.value);
    expect(text).toMatch(/^-?\d+(?:\.\d+)?$/u);
    expect(parseRational(text)).toEqual({ ok: true, value: l.value });
    expect(toNumber(l.value)).toBe(value);
  },
);
it('saves isolated branches without a position and reads the same IMO-style branch back', () => {
  const s = open(segment + 'P on segment BC such that PA = 2');
  const compact = 'condition_member(branch_P_1, "choose")';
  expect(s.text).toContain(compact);
  expect(open(s.text).value('P_1')).toEqual(s.value('P_1'));
  const prior = s.text.replace(
    compact,
    'condition_member(branch_P_1, 3332663724254167/9007199254740992, "choose")',
  );
  expect(open(prior).text).toBe(s.text);
});
it('waits for a click on a continuous branch and keeps automatic placements away from the start', () => {
  const pending = open(segment + 'P on segment BC such that collinear(B,P,C)');
  expect(pending.text).toContain('condition_member(branch_P, "choose")');
  expect(open(pending.text).value('P')).toMatchObject({
    kind: 'undefined',
    reason: expect.stringContaining('Choose a position'),
  });
  const auto = open('A=(0,0)\nP such that PA = 2');
  expect(auto.text).toMatch(/condition_member\(branch_P, 0\.\d+\)/u);
  expect(auto.value('P')).toEqual(open(auto.text).value('P'));
});

it('saves the dragged parameter as a decimal and restores its component and dependent', () => {
  let s = editorOf('A=(0,0)\nB=(1,0)\nP on segment AB such that collinear(A,P,B)');
  const placed = print(s.doc).replace(
    /condition_member\(branch_P, .*?\)/u,
    'condition_member(branch_P, 1/4, "0")',
  );
  s = editorOf(placed + '\nM=midpoint(A,P)');
  expect(xyOf(s, 'P')).toEqual([0.25, 0]);
  s = edit(s, { kind: 'dragStart', id: idOf(s, 'P') });
  s = edit(s, { kind: 'dragMove', to: { x: 0.37, y: 0 } });
  s = edit(s, { kind: 'dragEnd' });
  const saved = print(s.doc);
  expect(saved).toContain('condition_member(branch_P, 0.37, "0")');
  expect(xyOf(editorOf(saved), 'P')).toEqual([0.37, 0]);
  expect(xyOf(editorOf(saved), 'M')).toEqual([0.185, 0]);
});
