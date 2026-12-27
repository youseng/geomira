import { expect, it } from 'vitest';
import { applyMove, checkMove, prepareMove } from '../src/move-such-that';
import { editorOf, env, idOf } from './helpers/editor';

function check(text: string, rule: string, u: number) {
  const s = editorOf(text);
  const p = prepareMove(s, env, idOf(s, 'P'), [rule]);
  if (typeof p === 'string') throw new Error(p);
  const off = { x: u, y: u };
  const valid = { x: 0, y: u };
  const saved = checkMove(s, env, [rule]);
  expect(saved).toMatchObject({ failed: [rule] });
  expect(applyMove(s, env, p, off).ok).toBe(false);
  expect(Math.abs(p.sample(off)[0] ?? 0)).toBeGreaterThan(0.1);
  expect(p.sample(valid)).toEqual([0]);
  expect(applyMove(s, env, p, valid).ok).toBe(true);
}

it.each([
  'PA/1000000000000 = PB/1000000000000',
  'PA * 0.000000000001 = PB * 0.000000000001',
  'PA+1000000000000 = PB+1000000000000',
  '1000000000000+PA = 1000000000000+PB',
  'PA-1000000000000 = PB-1000000000000',
])('retains the bisector when both sides are rescaled or shifted: %s', (rule) => {
  check('A=(-1,0)\nB=(1,0)\nP=(1,1)', rule, 1);
});

it('squared distances on a small triangle keep a nonzero relative discrepancy', () => {
  check('A=(-0.000001,0)\nB=(0.000001,0)\nP=(0.000001,0.000001)', 'PA * PA = PB * PB', 0.000001);
});

it('a zero factor never becomes a nonzero constraint', () => {
  const s = editorOf('A=(-1,0)\nB=(1,0)\nP=(1,1)');
  expect(checkMove(s, env, ['0*PA=0*PB'])).toMatchObject({ failed: [] });
});

it.each([
  'dist(P,l)/1000000000000 = 0',
  '0 = 0.000000000001*dist(P,l)',
  'dist(P,l)*(-0.000000000001) = 0',
  'dist(P,l)+10000000000000000 = 10000000000000000',
  '0 = (dist(P,l)+4-4)/1000000000000',
])('retains the crossing, including its sides, after rescaling %s', (rule) => {
  const s = editorOf('A=(-1,0)\nB=(1,0)\nP=(1,1)\nl=line(A,B)');
  const p = prepareMove(s, env, idOf(s, 'P'), [rule]);
  if (typeof p === 'string') throw new Error(p);
  expect(checkMove(s, env, [rule])).toMatchObject({ failed: [rule] });
  const r = Number(p.sample({ x: 0, y: -1 })[0]);
  expect(Math.abs(r)).toBe(1);
  expect(p.sample({ x: 0, y: 1 })[0]).toBe(-r);
  expect(applyMove(s, env, p, { x: 0, y: 1 }).ok).toBe(false);
  expect(applyMove(s, env, p, { x: 0, y: 0 }).ok).toBe(true);
});

it.each(['PA/0=PB/0', 'PA/PA=PB/PA', '0*(PA/PA)=0*(PB/PA)'])(
  'does not strip an undefined term in %s',
  (rule) => {
    const s = editorOf('A=(-1,0)\nB=(1,0)\nP=(-1,0)');
    const p = prepareMove(s, env, idOf(s, 'P'), [rule]);
    if (typeof p === 'string') throw new Error(p);
    expect(p.sample({ x: -1, y: 0 })).toEqual([null]);
    expect(checkMove(s, env, [rule])).toMatchObject({ failed: [rule] });
  },
);
