import fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import { layout } from '../src/display';
import { boxesOverlap, labelBox } from '../src/label-box';
import type { PlacedLabel } from '../src/labels';
import type { Path } from '../src/types';
import type { Rect, Vec2, View } from '../src/viewport';
import { Doc } from './helpers/docs';

/** ADR-0274: an automatic point label keeps off the lines and circles drawn near it. */

const view: View = { viewport: { cx: 0, cy: 0, zoom: 50 }, size: { width: 400, height: 300 } };
const quiet = { style: { label: '' } };
const ANGLES = [45, 135, 315, 225, 90, 0, 270, 180];

/** Points every quarter pixel along a path: an oracle that shares no code with the clipping. */
function walk(p: Path): Vec2[] {
  if (p.kind === 'dot') return [];
  if (p.kind === 'arc') {
    const n = Math.ceil(4 * p.r * (p.to - p.from));
    return Array.from({ length: n + 1 }, (_, i) => {
      const a = p.from + ((p.to - p.from) * i) / n;
      return { x: p.c.x + p.r * Math.cos(a), y: p.c.y - p.r * Math.sin(a) };
    });
  }
  return p.pts.slice(1).flatMap((b, i) => {
    const a = p.pts[i] ?? b;
    const n = Math.max(1, Math.ceil(4 * Math.hypot(b.x - a.x, b.y - a.y)));
    return Array.from({ length: n + 1 }, (_, k) => ({
      x: a.x + ((b.x - a.x) * k) / n,
      y: a.y + ((b.y - a.y) * k) / n,
    }));
  });
}

function within(q: Vec2, r: Rect, inset: number): boolean {
  return (
    q.x > r.minX + inset && q.x < r.maxX - inset && q.y > r.minY + inset && q.y < r.maxY - inset
  );
}

/** The label of `name` and whether a stroke runs under it, more than `inset` px inside. */
function labelled(t: Doc, name: string, inset: number): { label: PlacedLabel; under: boolean } {
  const d = layout(t.scene(), view);
  const label = d.labels.find((l) => l.id === t.id(name));
  if (label === undefined) throw new Error(`no label ${name}`);
  const box = labelBox(label);
  const strokes = d.items.filter((i) => i.kind !== 'point').flatMap((i) => i.paths);
  return { label, under: strokes.some((p) => walk(p).some((q) => within(q, box, inset))) };
}

describe('automatic labels keep off strokes (ADR-0274)', () => {
  it('a line past the point, too far away to steer it, still moves the label', () => {
    // The segment runs 16 px above A: through the text of a label at 45°, not through A.
    const t = new Doc().point('A', 0, 0).point('P', -3, 0.32, quiet).point('Q', 3, 0.32, quiet);
    expect(labelled(t, 'A', 2).label.angle).toBe(45);
    t.add('s', t.call('segment', 'P', 'Q'));
    const { label, under } = labelled(t, 'A', 2);
    expect(under).toBe(false);
    expect(label.angle).toBe(315);
  });

  it('a circle around the point moves the label inside or outside its stroke', () => {
    const t = new Doc().point('A', 0, 0).point('O', -2, -2, quiet).point('P', 0.3, 0.2, quiet);
    t.add('w', t.call('circle', 'O', 'P'));
    expect(labelled(t, 'A', 2).under).toBe(false);
  });

  it('the vertex of the Euler line figure: the label leaves the line through it', () => {
    const t = new Doc().point('A', -0.8, 1.6).point('B', -2, -1).point('C', 2.4, -1);
    for (const [n, a, b] of [
      ['c', 'A', 'B'],
      ['b', 'A', 'C'],
      ['a', 'B', 'C'],
    ] as const)
      t.add(n, t.call('segment', a, b));
    t.add('O', t.call('circumcenter', 'A', 'B', 'C')).add(
      'H',
      t.call('orthocenter', 'A', 'B', 'C'),
    );
    t.add('e', t.call('line', 'O', 'H'));
    for (const n of ['A', 'B', 'C']) expect(labelled(t, n, 2).under, n).toBe(false);
  });

  it('when strokes run everywhere, the label keeps its direction and stays placed', () => {
    const t = new Doc().point('A', 0, 0);
    for (let i = 0; i < 24; i++) {
      const y = -0.6 + i * 0.05;
      t.point(`P_${String(i)}`, -1, y, quiet).point(`Q_${String(i)}`, 1, y, quiet);
      t.add(`s_${String(i)}`, t.call('segment', `P_${String(i)}`, `Q_${String(i)}`));
    }
    const { label, under } = labelled(t, 'A', 2);
    expect(under).toBe(true);
    expect(Number.isFinite(label.at.x) && Number.isFinite(label.at.y)).toBe(true);
  });

  it('property: a stroke under the label means it runs under the label in every direction', () => {
    const coord = fc.integer({ min: -60, max: 60 }).map((n) => n / 40);
    const pt = fc.record({ x: coord, y: coord });
    fc.assert(
      fc.property(pt, pt, pt, pt, (p, q, o, r) => {
        const far = (d: number) => d * 50 > 4;
        const len = Math.hypot(p.x - q.x, p.y - q.y);
        const radius = Math.hypot(o.x - r.x, o.y - r.y);
        fc.pre(len > 0.1 && radius > 0.1 && far(Math.abs(Math.hypot(o.x, o.y) - radius)));
        fc.pre(far(Math.abs(p.x * q.y - p.y * q.x) / len));
        const build = (angle?: number) => {
          const style = angle === undefined ? {} : { style: { labelAngle: angle } };
          const t = new Doc().point('A', 0, 0, style);
          t.point('P', p.x, p.y, quiet).point('Q', q.x, q.y, quiet);
          t.point('O', o.x, o.y, quiet).point('R', r.x, r.y, quiet);
          return t.add('s', t.call('segment', 'P', 'Q')).add('w', t.call('circle', 'O', 'R'));
        };
        // A quarter pixel of slack each way: the oracle walks the strokes in steps.
        if (!labelled(build(), 'A', 2.25).under) return;
        for (const a of ANGLES) expect(labelled(build(a), 'A', 1.75).under, String(a)).toBe(true);
      }),
      { numRuns: 200, seed: 20261223 },
    );
  });

  it('labels still keep off each other first', () => {
    const t = new Doc().point('A', 0, 0).point('B', 0.12, 0.1).point('C', -0.1, 0.12);
    t.point('P', -3, 0.3, quiet)
      .point('Q', 3, 0.3, quiet)
      .add('s', t.call('segment', 'P', 'Q'));
    const ls = layout(t.scene(), view).labels.map(labelBox);
    for (const [i, a] of ls.entries())
      for (const b of ls.slice(i + 1)) expect(boxesOverlap(a, b)).toBe(false);
  });
});
