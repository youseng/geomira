/** ADR-0314. Check both slider endpoints, intermediate positions and the two ordinary angles. */
import { expect, it } from 'vitest';
import { parsePortable, printPortable } from '@geomira/lang/portable';
import { WALKTHROUGHS } from '../src/examples';
import { figureOf } from '../src/figure';
import { registry } from './helpers';
import { diagram } from './imo-geometry';

function reopen(code: string, value?: number) {
  const example = WALKTHROUGHS.find((w) => w.id === 'walk-' + code);
  if (!example) throw new Error(code);
  const text =
    value === undefined
      ? example.text
      : example.text.replace(
          /param\(([^,]+), ([^,]+), [^)]+\)/u,
          'param($1, $2, ' + String(value) + ')',
        );
  if (value !== undefined) expect(text).toContain(', ' + String(value) + ')');
  const input = parsePortable(text, registry);
  expect(input.diagnostics).toEqual([]);
  const reopened = parsePortable(printPortable(input.doc), registry);
  expect(reopened.diagnostics).toEqual([]);
  return diagram(code, figureOf(reopened.doc, registry));
}

it.each([0.6, 0.69, 0.75, 0.83, 0.94])(
  'places the two other vertices inside the four tangent segments at %s',
  (value) => {
    const d = reopen('mytst-2025-p12', value);
    const order = ['X', 'M', 'Y', 'N'];
    d.ordered('X', 'M', 'P');
    d.ordered('X', 'N', 'Q');
    d.ordered('Y', 'M', 'S');
    d.ordered('Y', 'N', 'R');
    d.convex(order, 'I');
    d.tangentSides(d.circle('γ'), order);
    d.onCircle('Γ', 'P', 'Q', 'R', 'S');
    expect(d.circle('Γ').radius / d.circle('γ').radius).toBeCloseTo(Math.sqrt(5), 9);
  },
);

it.each([-2, 0, 1, 4, 7])(
  'keeps the two isogonal pairings nondegenerate at %s degrees',
  (value) => {
    const d = reopen('mytst-2026-p12', value);
    d.acute('A', 'B', 'C');
    d.onCircle('ω', 'D');
    expect(d.sameSide('B', 'C', 'A', 'D')).toBe(false);
    d.collinear('A', 'X', 'Y');
    d.collinear('A', 'Z', 'T');
    d.midpoint('M', 'X', 'Z');
    d.midpoint('N', 'Y', 'T');
    d.midpoint('L', 'B', 'C');
    d.collinear('L', 'M', 'N');
    for (const q of ['B', 'C']) {
      d.perpendicular('X', q, q, 'Z');
      d.perpendicular('Y', q, q, 'T');
    }
    for (const p of ['X', 'Y', 'Z', 'T']) {
      expect(Math.abs(d.side('B', 'C', p))).toBeGreaterThan(0.01);
      for (const v of ['A', 'D']) {
        expect(Math.abs(d.side(v, 'B', p))).toBeGreaterThan(0.01);
        expect(Math.abs(d.side(v, 'C', p))).toBeGreaterThan(0.01);
      }
      const { center, radius } = d.circle('ω');
      const { x, y } = d.point(p);
      expect(Math.abs(Math.hypot(center.x - x, center.y - y) - radius)).toBeGreaterThan(0.01);
    }
    for (const p of ['X', 'Y']) expect(Math.abs(d.side('Z', 'T', p))).toBeGreaterThan(0.01);
    for (const p of ['Z', 'T']) expect(Math.abs(d.side('X', 'Y', p))).toBeGreaterThan(0.01);
  },
);

it('preserves all the givens in the second SST angle diagram even when the angles are supplementary', () => {
  const d = reopen('msst-2025-p2');
  for (const suffix of ['', '_2']) {
    const a = 'A' + suffix,
      b = 'B' + suffix,
      c = 'C' + suffix;
    const m = 'M' + suffix,
      p = 'D' + suffix,
      e = 'E' + suffix;
    d.midpoint(m, b, c);
    d.perpendicular(a, c, c, p);
    d.perpendicular(b, c, m, p);
    d.collinear(a, p, e);
    d.parallel(b, e, c, p);
  }
  expect(d.angle('A', 'B', 'C')).toBeCloseTo(d.angle('B', 'E', 'M'), 8);
  expect(d.angle('A_2', 'B_2', 'C_2')).toBeCloseTo(45, 8);
  expect(d.angle('B_2', 'E_2', 'M_2')).toBeCloseTo(135, 8);
});
