import { describe, expect, it } from 'vitest';
import { layout } from '@geomira/scene/display';
import { hitItem } from '@geomira/scene/hit';
import { loadFigure } from '../src/figure';
import { registry } from './helpers';

const base = '@version 1\nA=(0,3)\nB=(-3,-1)\nC=(3,-1)\nD=(1,-4)\n';
const view = { viewport: { cx: 0, cy: 0, zoom: 40 }, size: { width: 640, height: 480 } };
function figure(...claims: string[]) {
  const f = loadFigure(base + claims.map((c) => 'claim ' + c).join('\n'), registry);
  expect(f.diagnostics).toEqual([]);
  return f;
}
describe('marks derived from claim statements', () => {
  it('places equal arcs at the named vertices with a distinct pattern for a second pair', () => {
    const f = figure('angle ABC = angle ACB', 'angle ABD = angle BDA');
    const arcs = f.scene.claimMarks?.map((m) => m.shape).filter((s) => s.kind === 'angle_mark');
    expect(arcs?.map((s) => [s.b.x, s.b.y, s.arcs])).toEqual([
      [-3, -1, 1],
      [3, -1, 1],
      [-3, -1, 2],
      [1, -4, 2],
    ]);
    expect(f.doc.objects).toHaveLength(4);
  });
  it('marks only literal equal lengths with identical ticks, including nested constructions', () => {
    const f = figure('AB = AC', 'length(midpoint(A,B),B,A,C,2)');
    expect(f.scene.claimMarks?.filter((m) => m.shape.kind === 'segment_mark')).toHaveLength(2);
    expect(f.scene.claimMarks?.filter((m) => m.shape.kind === 'line')).toHaveLength(4);
  });
  it('keeps a reference circle through ABC when D is outside it, without creating pick targets', () => {
    const f = figure('ABCD cyclic');
    const marks = f.scene.claimMarks;
    expect(marks).toHaveLength(1);
    expect(marks?.[0]).toMatchObject({
      shape: { kind: 'circle', c: { x: 0, y: -0.125 }, r: 3.125 },
      style: { dash: 'dashed' },
    });
    const item = layout(f.scene, view).items.find((i) => i.claimMark);
    expect(item?.paths.length).toBeGreaterThan(0);
    if (!item) throw Error('missing circle');
    expect(hitItem(item, { x: 445, y: 245 }, 8)).toBeUndefined();
  });
  it('draws right-angle squares only for a right angle and highlights both carriers otherwise', () => {
    const f = figure(
      'perpendicular(line(B,C), perp(A,line(B,C)))',
      'perpendicular(line(A,B),line(B,C))',
    );
    const squares = f.scene.claimMarks?.filter(
      (m) => m.shape.kind === 'angle_mark' && m.shape.right,
    );
    expect(squares).toHaveLength(1);
    expect(f.scene.claimMarks?.filter((m) => m.shape.kind === 'line')).toHaveLength(4);
  });
  it('uses the first usable circle when the first three points are collinear', () => {
    const f = figure('concyclic(B,midpoint(B,C),C,A)');
    expect(f.scene.claimMarks?.map((m) => m.shape.kind)).toEqual(['circle']);
  });
});
