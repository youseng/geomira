import { describe, expect, it } from 'vitest';
import { print } from '@geomira/lang/print';
import { runCommand } from '../src/command';
import { editorOf, env } from './helpers/editor';
import type { EditorState } from '../src/state';

const size = { width: 300, height: 160 };
function run(state: EditorState, text: string) {
  const r = runCommand(state, text, env, size);
  if (r.kind === 'error') throw Error(r.diagnostics[0]?.message ?? r.reason);
  return r.result.state;
}
function vertex(s: EditorState, name: string) {
  const id = s.doc.objects.find((o) => o.name === name)?.id;
  const pt = id !== undefined && s.values.values.get(id);
  if (!pt || pt.kind !== 'point') throw Error('Missing vertex ' + name);
  return pt;
}
describe('unnamed command constructions', () => {
  it('reserves capital letters for points, including parameterless free points and coordinates', () => {
    const s = run(editorOf('A=(0,0)\nC=(3,0)'), 'point(); (2,3); circle(A, 2); dist(A,C)');
    expect(s.doc.objects.map((o) => o.name)).toEqual(['A', 'C', 'B', 'D', 'c_A', 'd_AC']);
  });
  it('uses the result type, aliases and earlier names in a single undoable batch', () => {
    const s = run(
      editorOf(''),
      'A B C acute; c(ABC); on(c_ABC); line AB; mark_angle(B, A, C); m(AD); s(BC)',
    );
    expect(s.doc.objects.map((o) => o.name)).toEqual([
      'A',
      'B',
      'C',
      'tri_ABC',
      'c_ABC',
      'D',
      'l_AB',
      'angle_BAC',
      'E',
      's_BC',
    ]);
    expect(s.history.past).toHaveLength(1);
    expect(print(editorOf(print(s.doc)).doc)).toBe(print(s.doc));
  });
  it('handles collisions and different return kinds of an overloaded map', () => {
    const s = run(
      editorOf('A=(0,0)\nB=(3,0)\nC=(1,2)\nl_AB=4\nangle_BAC=5'),
      'line AB; mark_angle(B,A,C,2); reflect(l_AB_2); reflect(C,l_AB_2)',
    );
    expect(s.doc.objects.map((o) => o.name)).toEqual(
      expect.arrayContaining(['l_AB_2', 'angle_BAC_2', 'f', 'D']),
    );
  });
  it('maps errors back to the typed text and leaves the batch untouched', () => {
    const s = editorOf('points A B C');
    const line = 'line AB; mark_angle(B, A, Missing)';
    const r = runCommand(s, line, env);
    if (r.kind !== 'error') throw Error('Accepted an unknown point');
    expect(r.diagnostics[0]?.column).toBe(line.indexOf('Missing') + 1);
    expect(s.doc.objects).toHaveLength(3);
  });
});

describe('triangle commands', () => {
  it('fits an acute scalene triangle in an empty panned and zoomed canvas', () => {
    const s = run(editorOf('@viewport 170 -40 100'), 'A B C acute');
    const pts = ['A', 'B', 'C'].map((n) => vertex(s, n));
    const lengths = pts
      .map((p, i) => {
        const q = pts[(i + 1) % 3];
        const r = pts[(i + 2) % 3];
        if (!q || !r) throw Error('Missing triangle vertex');
        expect((q.x - p.x) * (r.x - p.x) + (q.y - p.y) * (r.y - p.y)).toBeGreaterThan(0);
        expect(Math.abs(p.x - 170) * 100).toBeLessThan(size.width / 2);
        expect(Math.abs(p.y + 40) * 100).toBeLessThan(size.height / 2);
        return Math.hypot(q.x - r.x, q.y - r.y);
      })
      .sort((a, b) => a - b);
    const [short, middle, long] = lengths;
    if (!short || !middle || !long) throw Error('Missing triangle side');
    expect(middle / short).toBeGreaterThan(1.1);
    expect(long / middle).toBeGreaterThan(1.1);
  });
  it('places near an existing cluster even when it is away from the world origin', () => {
    const s = run(editorOf('P=(300,500)\nQ=(302,500)'), 'XYZ acute');
    for (const n of ['X', 'Y', 'Z']) {
      const p = vertex(s, n);
      expect(Math.hypot(p.x - 301, p.y - 500)).toBeLessThan(4);
    }
  });
  for (const shape of ['right', 'isosceles']) {
    it('constructs ' + shape + ' at the first vertex and reuses any existing pair', () => {
      for (const existing of [
        '',
        'A=(-1,3)',
        'B=(-3,1)\nC=(2,0)',
        'A=(-1,3)\nB=(-3,1)',
        'A=(-1,3)\nC=(2,0)',
      ]) {
        const before = editorOf(existing);
        const s = run(before, 'A B C ' + shape);
        for (const o of before.doc.objects)
          expect(vertex(s, o.name)).toEqual(vertex(before, o.name));
        const [a, b, c] = [vertex(s, 'A'), vertex(s, 'B'), vertex(s, 'C')];
        const ab = Math.hypot(b.x - a.x, b.y - a.y),
          ac = Math.hypot(c.x - a.x, c.y - a.y);
        if (shape === 'right') {
          expect((b.x - a.x) * (c.x - a.x) + (b.y - a.y) * (c.y - a.y)).toBeCloseTo(0, 10);
          expect(ab / ac).toBeCloseTo(0.75, 10);
        } else expect(ab).toBeCloseTo(ac, 10);
        expect(print(s.doc)).toMatch(/ = on\(/u);
      }
    });
  }
  it('rejects repeated, coincident or incompatible existing vertices without editing them', () => {
    for (const [src, line] of [
      ['', 'A A C acute'],
      ['A=(0,0)\nB=(0,0)', 'ABC right'],
      ['A=(0,0)\nB=(4,0)\nC=(1,0)', 'ABC acute'],
      ['A=(0,0)\nB=(4,0)\nC=(1,2)', 'ABC isosceles'],
    ] as const)
      expect(runCommand(editorOf(src), line, env).kind).toBe('error');
  });
});
