import { expect, it } from 'vitest';
import { createRegistry } from '@geomira/kernel/registry';
import { evaluate } from '@geomira/kernel/evaluate';
import { evalContextFor } from '@geomira/kernel/context';
import { FloatField } from '@geomira/num/float-field';
import { evalClaim } from '@geomira/claims/eval-claim';
import { parse } from '../src/parse';

const registry = createRegistry();
function figure(source: string) {
  const { doc, diagnostics } = parse('@version 1\n' + source, registry);
  expect(diagnostics).toEqual([]);
  const context = evalContextFor(doc);
  if (!context.ok) throw Error(context.reason);
  const { values } = evaluate(doc, registry, FloatField, context.ctx);
  function point(name: string) {
    const value = values.get(doc.objects.find((o) => o.name === name)?.id ?? -1);
    if (value?.kind !== 'point') throw Error(JSON.stringify(value));
    return value;
  }
  return { point, verdict: () => evalClaim(doc, doc.claims[0]?.id ?? -1, registry) };
}

const axis = 'A=(0,0)\nB=(3,0)\n';
it.each(['0.9999999999999999', '1.0000000000000002'])(
  'places the unhosted near-unit ratio for diagonal foci, k=%s',
  (k) => {
    for (const selector of ['', ', closest to A']) {
      const p = figure('A=(0,0)\nB=(2,2)\nP such that PA/PB=' + k + selector).point('P');
      expect(p.x).toBeCloseTo(1, 13);
      expect(p.y).toBeCloseTo(1, 13);
    }
  },
);
it.each([154, 310])(
  'keeps finite intersections when the squared locus radius overflows at 10^-%i',
  (digits) => {
    const k = '1.' + '0'.repeat(digits - 1) + '1';
    const f = figure(axis + 'O=(1.5,0)\nw=circle(O,1)\nP on circle w such that PA/PB=' + k);
    for (const p of [f.point('P_1'), f.point('P_2')]) {
      expect(p.x).toBeCloseTo(1.5, 14);
      expect(Math.abs(p.y)).toBeCloseTo(1, 14);
    }
  },
);
it('retains both roots of a small ratio circle meeting a much larger host', () => {
  const f = figure(axis + 'O=(10004,0)\nw=circle(O,10000)\nP on circle w such that PA/PB=2');
  const roots = [f.point('P_1'), f.point('P_2')];
  expect(roots[0]?.y).toBeCloseTo(2, 5);
  expect(roots[1]?.y).toBeCloseTo(-2, 5);
});
it.each(['0.9999999999999999', '1.0000000000000002', '1.000000001'])(
  'keeps the measured interior ratio consistent with the exact claim for k=%s',
  (k) => {
    const f = figure(axis + 'P on segment AB such that PA/PB = ' + k + '\nclaim PA/PB = ' + k);
    const { x, y } = f.point('P');
    expect(x).toBeCloseTo((3 * Number(k)) / (1 + Number(k)), 13);
    expect(y).toBe(0);
    expect(x / (3 - x)).toBeCloseTo(Number(k), 13);
    expect(f.verdict()).toEqual({ value: 'true', rung: 'exact over Q' });
  },
);

it.each(['sqrt(2)*sqrt(2)/2', 'sqrt(3)*sqrt(3)/3'])(
  'keeps the midpoint from a computed unit ratio %s',
  (k) => {
    const f = figure(axis + 'k=' + k + '\nP on ray AB such that PA=k·PB\nclaim PA=PB');
    expect(f.point('P').x).toBeCloseTo(1.5, 13);
    expect(f.verdict().value).toBe('true');
  },
);

it.each(['0.9999999999999999', '1.0000000000000002'])(
  'finds both oriented intersections with a circle, for k=%s',
  (k) => {
    const base = axis + 'O=(1.5,0)\nw=circle(O,1)\n';
    for (const [i, selector] of ['orient(+)', 'orient(-)'].entries()) {
      const p = figure(base + 'P on circle w such that PA/PB=' + k + ', ' + selector).point('P');
      expect(p.x).toBeCloseTo(1.5, 13);
      expect(p.y).toBeCloseTo((Number(k) > 1 ? 1 : -1) * (i === 0 ? 1 : -1), 13);
    }
  },
);

it.each([
  ['1.00000000000000001', 3e17],
  ['0.99999999999999999', -3e17],
] as const)('keeps the distant line branch when the exact ratio %s rounds to one', (k, farX) => {
  const f = figure(axis + 'P on line AB such that PA/PB = ' + k);
  const [near, far] = [f.point('P_1').x, f.point('P_2').x].sort(
    (a, b) => Math.abs(a) - Math.abs(b),
  );
  expect(near).toBeCloseTo(1.5, 13);
  expect((far ?? 0) / farX).toBeCloseTo(1, 14);
});

it.each(['0.9999999999999999', '1.0000000000000002'])(
  'places an unhosted near-unit locus on the visible branch, including closest to A, for k=%s',
  (k) => {
    for (const selector of ['', ', closest to A']) {
      const p = figure(axis + 'P such that PA/PB=' + k + selector).point('P');
      expect(p.x).toBeCloseTo(1.5, 13);
      expect(p.y).toBeCloseTo(0, 13);
    }
  },
);
