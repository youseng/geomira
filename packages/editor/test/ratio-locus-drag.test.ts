import { expect, it } from 'vitest';
import { print } from '@geomira/lang/print';
import { edit, editorOf, idOf, xyOf } from './helpers/editor';

it('retains the dragged local ratio position across saving and the exact bisector', () => {
  const source = 'A=(0,0)\nB=(3,0)\nk=1.0000000000000002\nP such that PA/PB=k';
  let state = editorOf(source);
  state = edit(state, { kind: 'dragStart', id: idOf(state, 'P') });
  state = edit(state, { kind: 'dragMove', to: { x: 1.5, y: 0.7 } });
  state = edit(state, { kind: 'dragEnd' });
  const saved = print(state.doc);
  expect(saved).toContain('"ratio"');
  for (const k of ['1.0000000000000002', '1.00002', '1', '0.99998']) {
    const current = editorOf(saved.replace(/^k = .*$/mu, 'k = ' + k));
    const [x, y] = xyOf(current, 'P');
    expect(y).toBeCloseTo(0.7, 8);
    expect(Math.hypot(x, y) / Math.hypot(3 - x, y)).toBeCloseTo(Number(k), 12);
  }
});

it('keeps the global angle in an existing untagged ratio member', () => {
  const open = editorOf('A=(0,0)\nB=(3,0)\nk=2\nP such that PA/PB=k');
  const saved = print(open.doc).replace(
    /condition_member\(branch_P, [^)]+\)/u,
    'condition_member(branch_P, 0.25)',
  );
  expect(xyOf(editorOf(saved), 'P')[0]).toBeCloseTo(4, 12);
  expect(xyOf(editorOf(saved), 'P')[1]).toBeCloseTo(2, 12);
  const nearUnit = saved.replace(/^k = .*$/mu, 'k = 1.0000000000000002');
  const radius = 7.5e15;
  const [x, y] = xyOf(editorOf(nearUnit), 'P');
  expect(x / radius).toBeCloseTo(1, 12);
  expect(y / radius).toBeCloseTo(1, 12);
  const [x2, y2] = xyOf(editorOf(nearUnit.replace('0.25)', '0.37)')), 'P');
  expect(x2 / radius).toBeCloseTo(1 + Math.cos(0.37 * 2 * Math.PI), 12);
  expect(y2 / radius).toBeCloseTo(Math.sin(0.37 * 2 * Math.PI), 12);
});
