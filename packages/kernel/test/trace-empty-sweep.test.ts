import { expect, it } from 'vitest';
import { FloatField } from '@geomira/num/float-field';
import { call } from '../src/expr';
import { sampleTrace } from '../src/trace-sample';
import { Builder, evalDoc, num } from './helpers/doc';

function semicircle(t: string) {
  const b = new Builder();
  const A = b.point('A', -4, 1);
  const B = b.point('B', 4, 1);
  const O = b.point('O', '0.16', 0);
  const base = b.call('base', 'line', A, B);
  const P = b.call('P', 'on', base, num(t));
  const l = b.call('l', 'perp', P, base);
  const c = b.call('c', 'circle', O, num('0.15'));
  const X = b.add('X', call('intersect', [l, c], [{ kind: 'along', sign: 1 }]));
  const h = b.call('h', 'trace', X, P);
  const values = evalDoc(b.doc, FloatField).values;
  return { point: values.get(X.id), trace: values.get(h.id) };
}

it('finds a small semicircle between coarse samples even when X is currently undefined', () => {
  // The sweep spans 40 units. The initial two probes at x=0 and x≈0.35
  // straddle the entire diameter 0.01..0.31 without touching it.
  const { point, trace } = semicircle('0.52');
  expect(point?.kind).toBe('point');
  expect(trace?.kind).toBe('trace');
  if (trace?.kind !== 'trace') throw new Error('missing semicircle');
  expect(trace.paths).toHaveLength(1);
  expect(trace.fit.kind).toBe('circle');
  expect(trace.evaluations).toBeLessThanOrEqual(297);
  const vertices = trace.paths.flat();
  expect(vertices.length).toBeGreaterThanOrEqual(8);
  expect(Math.min(...vertices.map((p) => p.x))).toBeLessThan(0.02);
  expect(Math.max(...vertices.map((p) => p.x))).toBeGreaterThan(0.3);
  for (const p of vertices) {
    expect(p.y).toBeGreaterThanOrEqual(0);
    expect(Math.hypot(p.x - 0.16, p.y)).toBeCloseTo(0.15, 8);
  }
  const elsewhere = semicircle('0.25');
  expect(elsewhere.point?.kind).toBe('undefined');
  expect(elsewhere.trace).toEqual(trace);
});

it('uses at most one extra pass on an empty path, respecting point and envelope budgets', () => {
  for (const budget of [0, 1, 2, 3, 9, 17, 33, 36, 68, 128, 129, 160, 255, 296, 297, 1025]) {
    for (const envelope of [false, true]) {
      let calls = 0;
      const result = sampleTrace(
        () => {
          calls++;
          return undefined;
        },
        { budget, envelope, scale: 8 },
      );
      expect(result.paths).toEqual([]);
      expect(result.evaluations).toBe(calls);
      expect(calls).toBeLessThanOrEqual(budget);
      expect(calls).toBeLessThanOrEqual(envelope ? 145 : 257);
    }
  }
});

it('does not spend discovery probes on a defined straight path', () => {
  const result = sampleTrace((t) => ({ kind: 'point', x: t, y: 1 }), { scale: 8, envelope: false });
  expect(result.evaluations).toBe(129);
  expect(result.truncated).toBe(false);
});

it('refines newly found pieces separately when an extra sweep would consume the budget', () => {
  const result = sampleTrace(
    (t) => {
      const x = 40 * t - 20.16;
      if (Math.min(Math.abs(x), Math.abs(x - 10)) > 0.15) return undefined;
      return { kind: 'point', x, y: 1 };
    },
    { budget: 257, scale: 8, envelope: false },
  );
  expect(result.truncated).toBe(true);
  expect(result.evaluations).toBeLessThanOrEqual(257);
  expect(result.paths).toHaveLength(2);
  for (const [i, path] of result.paths.entries()) {
    expect(path.length).toBeGreaterThan(1);
    expect(path.every((p) => Math.abs(p.x - 10 * i) <= 0.15)).toBe(true);
  }
});
