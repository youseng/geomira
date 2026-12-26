import { expect, it } from 'vitest';
import { print } from '@geomira/lang/print';
import { toolInput } from '../src/machine';
import { claimArgs, claimValue } from '../src/claim-tool';
import { docOf, edit, editorOf, env, idOf, input, useTool } from './helpers/editor';

const base = 'A=(0,3)\nB=(-3,-1)\nC=(3,-1)\nI=incenter(ABC)';
const start = () => useTool(editorOf(base), 'claim', 'angle_linear');
const picks = ['B', 'I', 'C', 'B', 'A', 'C'];
const kind = 'angle_linear';

it('allows repeated vertices and writes the scale and offset at their own positions', () => {
  let s = start();
  expect(claimValue(kind)?.initial).toBe('1/2');
  expect(claimValue(kind, 1)?.initial).toBe('90');
  for (const name of picks) s = input(s, { kind: 'object', id: idOf(s, name) });
  expect(print(s.doc)).toContain('claim ∠BIC = 90° + ∠BAC/2');
  expect(docOf(print(s.doc)).claims).toEqual(s.doc.claims);
});

it('keeps the two fields separate across tool changes and reads the last edit before the sixth pick', () => {
  let s = edit(start(), { kind: 'toolValue', value: '3/4' });
  s = edit(s, { kind: 'toolValue', value: '45°', slot: 1 });
  s = useTool(s, 'claim', 'angle_sum');
  expect(s.toolState.value).toBe('180');
  s = useTool(s, 'claim', kind);
  expect(s.toolState.value).toBe('3/4');
  for (const name of picks) s = input(s, { kind: 'object', id: idOf(s, name) });
  expect(print(s.doc)).toContain('claim ∠BIC = 45° + 3·∠BAC/4');
  for (const name of picks.slice(0, 5)) s = input(s, { kind: 'object', id: idOf(s, name) });
  s = edit(s, { kind: 'toolValue', value: '1/2' });
  s = edit(s, { kind: 'toolValue', value: '90', slot: 1 });
  s = input(s, { kind: 'object', id: idOf(s, 'C') });
  expect(print(s.doc)).toContain('claim ∠BIC = 90° + ∠BAC/2');
  expect(docOf(print(s.doc)).claims).toEqual(s.doc.claims);
});

it('rejects a zero factor or bad offset without using up the pending picks', () => {
  let s = start();
  for (const name of picks.slice(0, 5)) s = input(s, { kind: 'object', id: idOf(s, name) });
  const last = { kind: 'object', id: idOf(s, 'C') } as const;
  const empty = toolInput(edit(s, { kind: 'toolValue', value: '', slot: 1 }), last, env);
  expect(empty.ok).toBe(false);
  if (!empty.ok) expect(empty.reason).toContain('θ');
  const zero = toolInput(edit(s, { kind: 'toolValue', value: '0' }), last, env);
  expect(zero.ok).toBe(false);
  if (!zero.ok) expect(zero.reason).toContain('zero');
  expect(s.toolState.picks).toHaveLength(5);
  expect(input(s, last).doc.claims).toHaveLength(1);
  expect(claimArgs(kind, [], '2°', '45')).toContain('factor');
});
