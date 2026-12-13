import { expect, it } from 'vitest';
import { print } from '@geomira/lang/print';
import { runCommand } from '../src/command';
import { applyMove, prepareMove, refineMove, scanMove } from '../src/move-such-that';
import { withinMoveTolerance, type Sample } from '../src/move-refine';
import { edit, editorOf, env, idOf, ok, xyOf } from './helpers/editor';

const bounds = { minX: -4, maxX: 4, minY: -3, maxY: 3 };
const start = { x: 1, y: 2 };
const source =
  'A=(1,2)\nB=(-1,0)\nC=(1,0)\nD=(0,2)\nE=(0,0)\nF=(2,1)\nM=midpoint(A,B)\nw=circle(C,F)';
const lines = ['AB = AC', '2AM = CF', 'A lies on circle w', 'AD = AE'];
const state = editorOf(source);
const id = idOf(state, 'A');

function problem(conditions: string[]) {
  const p = prepareMove(state, env, id, conditions);
  if (typeof p === 'string') throw new Error(p);
  return p;
}
function scan(sample: Sample, initial = start) {
  const work = scanMove(sample, bounds, initial, 4);
  let next = work.next();
  while (!next.done) next = work.next();
  return next.value;
}

it('takes one to four conditions in order from a Move command and rejects a fifth', () => {
  for (const n of [1, 2, 3, 4, 5]) {
    const conditions = [...lines, 'AB = CF'].slice(0, n);
    const cmd = runCommand(state, 'Move A such that ' + conditions.join(' AND '), env);
    if (n === 5) {
      if (cmd.kind !== 'error') throw new Error('Accepted five conditions');
      expect(cmd.reason).toMatch(/four|4/u);
      expect(prepareMove(state, env, id, conditions)).toEqual(expect.stringMatching(/four|4/u));
    } else {
      if (cmd.kind !== 'edit') throw new Error(cmd.reason);
      expect(cmd.result.state.toolState.moveRequest).toEqual({ point: 'A', conditions });
      expect(cmd.result.state.doc).toBe(state.doc);
    }
  }
  expect(typeof prepareMove(state, env, id, [])).toBe('string');
  expect(prepareMove(state, env, id, [...lines.slice(0, 3), 'AX=AD'])).toMatch(
    /Condition 4.*Unknown object X/u,
  );
});

it('a fourth locus selects only the upper crossing, including when the others agree below', () => {
  const p = problem(lines);
  const plot = scan(p.sample);
  expect(plot.segments.map((s) => s.length > 0)).toEqual([true, true, true, true]);
  expect(plot.roots).toHaveLength(1);
  const q = plot.roots[0];
  if (!q) throw new Error('Missing upper crossing');
  expect(q.x).toBeCloseTo(0, 9);
  expect(q.y).toBeCloseTo(1, 9);
  expect(applyMove(state, env, p, { x: 0, y: -1 }).ok).toBe(false);
  const after = ok(applyMove(state, env, p, q));
  expect(withinMoveTolerance(p.current(after.values, after.doc))).toBe(true);
  expect(xyOf(after, 'M')[1]).toBeCloseTo(0.5, 9);
  const saved = print(after.doc);
  expect(xyOf(editorOf(saved), 'A')).toEqual(xyOf(after, 'A'));
  expect(print(edit(after, { kind: 'undo' }).doc)).toBe(print(state.doc));
});

it('uses the third and fourth derivatives when the first rows give the same direction', () => {
  for (const count of [3, 4]) {
    const sample: Sample = ({ x, y }) => [...Array<number>(count - 1).fill(x - 0.137), y + 0.741];
    const q = refineMove(sample, bounds, start);
    expect(q?.x).toBeCloseTo(0.137, 9);
    expect(q?.y).toBeCloseTo(-0.741, 9);
  }
});

it('solves shallow and rank-one systems independent of which conditions come first', () => {
  for (let i = 0; i < 4; i++) {
    const q = refineMove(
      ({ x, y }) => {
        const v = [x, x + 1e-6 * (y - 1), 2 * x, -x];
        return [...v.slice(i), ...v.slice(0, i)];
      },
      bounds,
      start,
    );
    expect(q?.x).toBeCloseTo(0, 9);
    expect(q?.y).toBeCloseTo(1, 7);
  }
  const flat = refineMove(({ x, y }) => [x + y, 2 * (x + y), 0, -(x + y)], bounds, start);
  expect(flat).toBeDefined();
  if (flat) expect(flat.x + flat.y).toBeCloseTo(0, 9);
});

it('does not accept a least-squares compromise or ignore undefined later conditions', () => {
  const p = problem([...lines.slice(0, 3), 'AD = AE + 1']);
  expect(scan(p.sample).roots).toEqual([]);
  expect(refineMove(p.sample, bounds, { x: 0, y: 1 })).toBeUndefined();
  expect(refineMove(({ x, y }) => [x, y, x + y, null], bounds, start)).toBeUndefined();
  expect(applyMove(state, env, p, { x: 0, y: 1 }).ok).toBe(false);
});

it('finds an isolated crossing from the grid when two conditions hold everywhere', () => {
  const plot = scan(({ x, y }) => [x < -1 ? null : x, y, 0, 0], { x: -2, y: 2 });
  expect(plot.roots).toHaveLength(1);
  expect(plot.roots[0]?.x).toBeCloseTo(0, 9);
  expect(plot.roots[0]?.y).toBeCloseTo(0, 9);
  expect(plot.segments.slice(2)).toEqual([[], []]);
});

it('keeps an exactly representable crossing after the phone viewport transformation', () => {
  const box = { minX: -3.9, maxX: 3.9, minY: -3.56, maxY: 3.56 };
  const p = problem(['AB = AC', 'A lies on circle w', 'AD = AE', '2AM = CF']);
  const q = refineMove(p.sample, box, start);
  expect(q).toEqual({ x: 0, y: 1 });
  if (!q) throw new Error('Missing crossing');
  const after = ok(applyMove(state, env, p, q));
  expect(xyOf(editorOf(print(after.doc)), 'A')).toEqual([0, 1]);
});

it('keeps precise coordinates if rounding them would spoil even one condition or leave the view', () => {
  const x = 1 + 16 * Number.EPSILON;
  const q = refineMove((p) => [p.y, p.y, p.y, p.x - x], bounds, { x, y: 0 });
  expect(q).toEqual({ x, y: 0 });
  const edge = refineMove(() => [0, 0, 0], { ...bounds, minX: x }, { x, y: 0 });
  expect(edge?.x).toBe(x);
});

it('does not expose a partial match when only the last circle is undefined', () => {
  const p = problem(['AB = AC', '2AM = CF', 'AD = AE', 'A lies on circle BCE']);
  expect(p.sample({ x: 0, y: 1 })).toEqual([0, 0, 0, null]);
  expect(applyMove(state, env, p, { x: 0, y: 1 }).ok).toBe(false);
});

it('does not turn floating point noise in an identity into a mesh of false loci', () => {
  const plot = scan(({ x, y }) => [Math.sin(x + y) * Number.EPSILON, x, y, 0]);
  expect(plot.segments.map((s) => s.length > 0)).toEqual([false, true, true, false]);
  expect(plot.roots).toHaveLength(1);
});

it('finds the same common point for all 24 orderings of four geometric conditions', () => {
  const p = problem(lines);
  const indices = lines.map((_, i) => i);
  for (const a of indices) {
    for (const b of indices.filter((i) => i !== a)) {
      const pair = indices.filter((i) => i !== a && i !== b);
      for (const c of pair) {
        const order = [a, b, c, ...pair.filter((i) => i !== c)];
        const q = refineMove(
          (at) => {
            const values = p.sample(at);
            return order.map((i) => values[i] ?? null);
          },
          bounds,
          start,
        );
        expect(q, order.join(',')).toEqual({ x: 0, y: 1 });
      }
    }
  }
});
