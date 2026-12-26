/** ADR-0294. Check the files through the exact share format used for the worked examples. */
import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { decodeShare, encodeShareChecked } from '@geomira/editor/share';
import { createEditor } from '@geomira/editor/state';
import { viewPreviews } from '@geomira/editor/views';
import { parsePortable } from '@geomira/lang/portable';
import { figureOf } from '../src/figure';
import { registry } from './helpers';
import { diagram } from './imo-geometry';

function openFigure(name: string, change = (source: string) => source) {
  const file = new URL('../../../examples/guide/' + name + '.geo', import.meta.url);
  const source = change(readFileSync(file, 'utf8'));
  const { doc, diagnostics } = parsePortable(source, registry);
  expect(diagnostics).toEqual([]);
  const encoded = encodeShareChecked(doc);
  if (!encoded.ok) throw new Error(encoded.reason);
  const read = decodeShare(encoded.fragment, registry);
  if (!read.ok) throw new Error(read.reason);
  const fig = figureOf(read.doc, registry);
  return { ...diagram(name, fig), fig };
}

it('starts with a circle through the pole, a secant and a radius-three inversion circle', () => {
  const d = openFigure('inversion');
  expect(d.fig.scene.unavailable).toEqual([]);
  expect(d.circle('w').radius).toBeCloseTo(3);
  d.onCircle('g', 'B', 'C', 'O');
  expect(d.side('B', 'C', 'O')).not.toBeCloseTo(0);
  expect(d.fig.doc.layers).toHaveLength(1);
});

it('exchanges the circle and line, and keeps a new midpoint on the image side', () => {
  for (const b of ['(-3, 3)', '(-4, 1)']) {
    const d = openFigure('images', (s) => s.replace('(-3, 3)', b));
    expect(d.point('B').x).toBe(b === '(-3, 3)' ? -3 : -4);
    for (const p of ['B', 'C']) {
      expect(d.length('O', p) * d.length('O', p + '*')).toBeCloseTo(9, 8);
      d.collinear('O', p, p + '*');
    }
    d.onLine('g*', 'B*');
    d.onLine('g*', 'C*');
    d.onCircle('l*', 'B*', 'C*', 'O');
    d.midpoint('M', 'B*', 'C*');
    expect(d.fig.doc.objects.some((o) => o.name === 'M*')).toBe(false);
  }
});

it('uses the other intersection through the incenter and survives a change to the triangle', () => {
  for (const a of ['(-1, 4)', '(2, 3)']) {
    const d = openFigure('arc', (s) => s.replace('(-1, 4)', a));
    expect(d.point('A').x).toBe(a === '(-1, 4)' ? -1 : 2);
    d.ordered('A', 'I', 'D');
    d.onCircle('g', 'D');
    expect(d.length('D', 'I')).toBeCloseTo(d.length('D', 'B'), 8);
    expect(d.length('D', 'I')).toBeCloseTo(d.length('D', 'C'), 8);
  }
});

it('the two-condition exercise starts at a free point away from either answer', () => {
  const d = openFigure('snap');
  d.midpoint('M', 'A', 'B');
  expect(d.length('B', 'C')).toBeCloseTo(2);
  expect(d.length('A', 'B')).not.toBeCloseTo(d.length('A', 'C'));
});

it('the ratio tool constructs the circle of Apollonius and responds to the ratio', () => {
  for (const ratio of [2, 3]) {
    const d = openFigure('ratio', (s) =>
      s.replace('apollonius(A, B, 2)', 'apollonius(A, B, ' + String(ratio) + ')'),
    );
    const {
      center: { x, y },
      radius,
    } = d.circle('c');
    for (const angle of [0, 1, 2, 3]) {
      const dist = (p: string) =>
        Math.hypot(
          x + radius * Math.cos(angle) - d.point(p).x,
          y + radius * Math.sin(angle) - d.point(p).y,
        );
      expect(dist('A') / dist('B')).toBeCloseTo(ratio, 8);
    }
  }
});

it('lets a coach open the prediction before showing the two inverse points', () => {
  const { fig } = openFigure('lesson');
  const previews = viewPreviews(createEditor(fig.doc, { registry }));
  expect(fig.doc.views.map((v) => v.name)).toEqual(['predict', 'reveal']);
  expect(fig.doc.views.every((v) => v.note === undefined)).toBe(true);
  for (const view of previews) {
    expect(view.warnings).toEqual([]);
    expect(view.question).toBe('Which two points determine the new line?');
  }
  const names = previews.map((v) => v.scene.primitives.map((o) => o.name));
  for (const name of ['B*', 'C*', 'M']) {
    expect(names[0]).not.toContain(name);
    expect(names[1]).toContain(name);
  }
});
