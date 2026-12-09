import { expect, it } from 'vitest';
import { print } from '@geomira/lang/print';
import { call, lit } from '@geomira/kernel/expr';
import { fromNumber } from '@geomira/num/rational';
import { click, edit, editorOf, idOf, input, useTool, xyOf } from './helpers/editor';
import { typedValue } from '../src/tool-ui';
import { toolUI } from '../src/tools';

it('builds X(200) by clicks, follows a moved vertex and reopens with its dependent', () => {
  let state = useTool(editorOf('A=(0,0)\nB=(4,0)\nC=(0,3)'), 'kimberling');
  state = edit(state, { kind: 'toolValue', value: '200' });
  for (const [x, y] of [
    [0, 0],
    [4, 0],
    [0, 3],
  ] as const)
    state = input(state, click(state, x, y));
  const [x, y] = xyOf(state, 'X_200');
  expect(x).toBeCloseTo(2.25, 12);
  expect(y).toBeCloseTo(1, 12);
  state = editorOf(print(state.doc) + '\nM=midpoint(A,X_200)');
  state = edit(state, {
    kind: 'redefine',
    id: idOf(state, 'C'),
    def: call('point', [lit(fromNumber(0), '0'), lit(fromNumber(-3), '-3')]),
  });
  const [mx, my] = xyOf(editorOf(print(state.doc)), 'M');
  expect(mx).toBeCloseTo(1.125, 12);
  expect(my).toBeCloseTo(-0.5, 12);
});
it('rejects an empty, fractional or out-of-range tool field before placing a center', () => {
  const field = toolUI('kimberling')?.value;
  if (!field) throw new Error('Missing index field');
  for (const text of ['', '0', '201', '3.5'])
    expect(typedValue(field, text)).toMatch(/whole number/);
});
