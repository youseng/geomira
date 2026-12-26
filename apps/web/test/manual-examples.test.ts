/** ADR-0294. Worked files must survive the public share format; use only public inputs. */
import { readdirSync, readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { parsePortable } from '@geomira/lang/portable';
import { decodeShare, encodeShareChecked } from '@geomira/editor/share';
import { currentClaims } from '../src/claim-current';
import { figureOf } from '../src/figure';
import { createWriteUpFormatter } from '../src/writeup-layout';
import { registry } from './helpers';
import { diagram } from './imo-geometry';

const dir = new URL('../../../examples/manual/', import.meta.url);
const files = readdirSync(dir).filter((f) => f.endsWith('.geo'));
function example(file: string) {
  const { doc, diagnostics } = parsePortable(readFileSync(new URL(file, dir), 'utf8'), registry);
  expect(diagnostics, file).toEqual([]);
  const encoded = encodeShareChecked(doc);
  if (!encoded.ok) throw new Error(file + ' ' + encoded.reason);
  const loaded = decodeShare(encoded.fragment, registry);
  if (!loaded.ok) throw new Error(loaded.reason);
  const f = figureOf(loaded.doc, registry);
  expect(f.scene.unavailable, file).toEqual([]);
  expect(loaded.doc.writeUp).toEqual(doc.writeUp);
  for (const entry of currentClaims(f.doc, registry).values())
    expect(entry.value, file).toBe('true');
  for (const formula of createWriteUpFormatter()(doc.writeUp ?? '').formulas)
    expect(formula.error).toBe('');
  return { f, d: diagram(file, f), writeUp: loaded.doc.writeUp };
}
it('the printed Nagel line has the advertised centres and division ratios', () => {
  const { d, writeUp } = example('nagel.geo');
  expect(writeUp).toContain('Nagel');
  const sideDistance = (a: string, b: string) => Math.abs(d.side(a, b, 'I')) / d.length(a, b);
  expect(sideDistance('A', 'B')).toBeCloseTo(sideDistance('B', 'C'), 9);
  expect(sideDistance('A', 'B')).toBeCloseTo(sideDistance('C', 'A'), 9);
  for (const axis of ['x', 'y'] as const)
    expect(d.point('G')[axis]).toBeCloseTo(
      (d.point('A')[axis] + d.point('B')[axis] + d.point('C')[axis]) / 3,
      9,
    );
  d.collinear('I', 'G', 'N');
  d.midpoint('S', 'I', 'N');
  expect(d.length('G', 'N') / d.length('I', 'G')).toBeCloseTo(2, 9);
});
it('the medians and their isogonal images meet the base at the two advertised ratios', () => {
  const { d } = example('symmedian.geo');
  d.collinear('A', 'G', 'M');
  d.collinear('A', 'K', 'D');
  d.midpoint('M', 'B', 'C');
  expect(d.length('B', 'D') / d.length('C', 'D')).toBeCloseTo(
    (d.length('A', 'B') / d.length('A', 'C')) ** 2,
    9,
  );
});
it('an exterior point and its two contact points give the polar of the example conic', () => {
  const { d } = example('contacts.geo');
  for (const name of ['U', 'V']) {
    const { x, y } = d.point(name);
    expect((x / 4) ** 2 + (y / 2.5) ** 2).toBeCloseTo(1, 9);
    expect((d.point('P').x * x) / 16 + (d.point('P').y * y) / 6.25).toBeCloseTo(1, 9);
  }
  expect(d.length('U', 'V')).toBeGreaterThan(1);
});
it('both the range and the pencil are harmonic in the projective example', () => {
  const { d } = example('harmonic.geo');
  d.collinear('A', 'B', 'C');
  d.collinear('A', 'B', 'D');
  const x = (n: string) => d.point(n).x;
  const t = (p: string, q: string) => x(p) - x(q);
  expect((t('A', 'C') * t('B', 'D')) / (t('A', 'D') * t('B', 'C'))).toBeCloseTo(-1, 10);
});
it('the same direct similarity carries all three sides by the same factor', () => {
  const { d } = example('spiral.geo');
  const k = d.length('C', 'D') / d.length('A', 'B');
  expect(d.length('C', 'Q') / d.length('A', 'P')).toBeCloseTo(k, 10);
  expect(d.length('D', 'Q') / d.length('B', 'P')).toBeCloseTo(k, 10);
  expect(d.length('O', 'Q') / d.length('O', 'P')).toBeCloseTo(k, 10);
});
it('the trace point has a constant sum of distances to the two foci', () => {
  const { d } = example('trace.geo');
  d.collinear('O', 'X', 'P');
  expect(d.length('O', 'X') + d.length('F', 'X')).toBeCloseTo(d.length('O', 'P'), 10);
});
it('the altitude square and the matching ticks mark actual relations', () => {
  const { d } = example('marks.geo');
  d.perpendicular('A', 'H', 'B', 'C');
  d.midpoint('M', 'B', 'C');
});
it('the two arc midpoints are antipodal and lie on the specified sides', () => {
  const { d } = example('arc-halves.geo');
  for (const m of ['M', 'N']) {
    expect(d.length('A', m)).toBeCloseTo(d.length('B', m), 10);
    expect(d.length('O', m)).toBeCloseTo(d.length('O', 'A'), 10);
  }
  d.midpoint('O', 'M', 'N');
  const witness = d.side('A', 'B', 'P');
  expect(witness * d.side('A', 'B', 'M')).toBeLessThan(0);
  expect(witness * d.side('A', 'B', 'N')).toBeGreaterThan(0);
});
it('the perpendicular foot and focus are equidistant from the glider', () => {
  const { d } = example('parabola.geo');
  d.perpendicular('P', 'H', 'A', 'B');
  d.collinear('A', 'H', 'B');
  expect(d.length('P', 'F')).toBeCloseTo(d.length('P', 'H'), 10);
  expect(d.point('V').x).toBeCloseTo(0, 10);
  expect(d.point('V').y).toBeCloseTo(0, 10);
});
it.each(files)('%s opens as an editable public document', (file) => {
  const { f } = example(file);
  expect(f.scene.primitives.length).toBeGreaterThan(1);
});
