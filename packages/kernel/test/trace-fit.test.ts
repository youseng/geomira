import { describe, expect, it } from 'vitest';
import * as fc from 'fast-check';
import { FloatField } from '@geomira/num/float-field';
import { coeffsOf, conicProblem, conicType, qValue } from '../src/conic';
import { fitTrace } from '../src/trace-fit';
import type { TracePaths } from '../src/value';

const tau = 2 * Math.PI;
type Pair = readonly [number, number];
function arc(at: (t: number) => Pair, n = 65): TracePaths {
  return [
    Array.from({ length: n }, (_, i) => {
      const t = i / (n - 1),
        [x, y] = at(t);
      return { x, y, t };
    }),
  ];
}

describe('Locus recognition', () => {
  it('finds the supporting line of the traced arc, independent of orientation', () => {
    for (const [a, b] of [
      [1, 0],
      [0, -1],
      [3, 4],
      [-1, 3],
    ] as const) {
      const paths = arc((t) => [4 + a * Math.sin(tau * t), 1 + b * Math.sin(tau * t)]);
      const result = fitTrace(paths, 10);
      expect(result.kind).toBe('line');
      if (result.kind !== 'line') throw new Error('expected a line');
      const { p, d } = result.line;
      expect(Math.hypot(d.x, d.y)).toBeCloseTo(1, 12);
      expect(a * d.y - b * d.x).toBeCloseTo(0, 12);
      expect(a * d.x + b * d.y).toBeGreaterThan(0);
      expect((p.x - 4) * d.y - (p.y - 1) * d.x).toBeCloseTo(0, 12);
      expect(result.maxError).toBeLessThan(1e-11);
    }
  });
  it('combines disconnected components and returns the supporting circle, not a polygon fit', () => {
    const orbit = (t: number): Pair => [1 + 3 * Math.sin(tau * t), 2 + 3 * Math.cos(tau * t)];
    const paths = [...arc((t) => orbit(t / 8)), ...arc((t) => orbit(0.5 + t / 8))];
    const fit = fitTrace(paths, 8);
    expect(fit.kind).toBe('circle');
    if (fit.kind !== 'circle') throw new Error('expected a circle');
    expect(fit.circle.c.x).toBeCloseTo(1, 10);
    expect(fit.circle.c.y).toBeCloseTo(2, 10);
    expect(fit.circle.r2).toBeCloseTo(9, 10);
    expect(fit.maxError).toBeLessThan(1e-11);
    expect(fit.circle.arc).toBeNull();
    expect(fit.circle.anchor?.x).toBeCloseTo(1, 10);
    expect(fit.circle.anchor?.y).toBeCloseTo(5, 10);
    expect(
      fitTrace(
        arc((t) => orbit(t / 4)),
        8,
      ).kind,
    ).toBe('circle');
  });
  it('finds conics at general orientations, with local charts for translated figures', () => {
    const curves: Record<'ellipse' | 'parabola' | 'hyperbola', (t: number) => Pair> = {
      ellipse: (t) => [3 * Math.cos(tau * t), 2 * Math.sin(tau * t)],
      parabola: (t) => [4 * t - 2, (4 * t - 2) ** 2],
      hyperbola: (t) => [Math.cosh(4 * t - 2), Math.sinh(4 * t - 2)],
    };
    for (const [kind, curve] of Object.entries(curves)) {
      for (const offset of [0, 1e6]) {
        const paths = arc((t) => {
          const [x, y] = curve(t);
          return [offset + 0.6 * x + 0.8 * y, 0.8 * x - 0.6 * y - offset];
        });
        const result = fitTrace(paths, 10);
        expect(result.kind).toBe(kind);
        if (!('conic' in result)) throw new Error('expected a conic');
        expect(result.maxError).toBeLessThan(1e-7);
        expect(conicProblem(FloatField, result.conic, { scale: 10 })).toBeUndefined();
        expect(conicType(FloatField, result.conic, { scale: 10 })).toBe(kind);
        for (const p of paths.flat())
          expect(Math.abs(qValue(FloatField, coeffsOf(result.conic), p))).toBeLessThan(1e-6);
      }
    }
    const opposite = arc((t) => [-Math.cosh(2 * t - 1), Math.sinh(2 * t - 1)]);
    expect(fitTrace([...opposite, ...arc(curves.hyperbola)], 8).kind).toBe('hyperbola');
  });
  it('does not infer an exact curve from sparse, unresolved or rank-deficient samples', () => {
    const orbit = (t: number): Pair => [Math.cos(tau * t), Math.sin(tau * t)];
    const cases: TracePaths[] = [
      [],
      [[]],
      arc((t) => [t, t], 1),
      arc(orbit, 5),
      arc((t) => orbit(Math.round(t * 4) / 4)),
      arc((t) => orbit(t / 5000)),
      arc((t) => orbit(t / 10000000)),
      arc((t) => [t, 1e-7 * t * t]),
      arc((t) => [0, t < 0.5 ? 0 : 2]),
      arc((t) => [t, t ** 3]),
      arc((t) => [t, t < 0.33 ? t : 2 * t]),
      arc((t) => [t, NaN]),
      arc((t) => [t, t === 0.25 ? 1e-4 : 0]),
      arc((t) => [(1 + 1e-4 * Math.sin(3 * tau * t)) * Math.cos(tau * t), Math.sin(tau * t)]),
    ];
    for (const paths of cases) expect(fitTrace(paths, 8)).toEqual({ kind: 'unclassified' });
    for (const s of [0, Infinity, NaN]) expect(fitTrace(arc(orbit), s).kind).toBe('unclassified');
  });
  it('does not misclassify a translated parabola as a central conic', () => {
    for (const offset of [1e5, 1e6, 1e8]) {
      const result = fitTrace(
        arc((t) => [offset + 2 * t, offset + 4 * t * t]),
        8,
      );
      expect(result.kind).toBe('parabola');
    }
  });
  it('classifies similarity images of a circular locus, including small figures', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 1, max: 30 }),
        fc.integer({ min: -50, max: 50 }),
        fc.integer({ min: -30, max: 30 }),
        fc.integer({ min: -4, max: 8 }),
        (r, x, y, factor) => {
          const s = 10 ** factor;
          const pts = arc((t) => [
            s * (x + r * Math.cos(tau * t)),
            s * (y + r * Math.sin(tau * t)),
          ]);
          const fit = fitTrace(pts, Math.max(1, 2 * s * r));
          expect(fit.kind).toBe('circle');
          if (fit.kind === 'circle') {
            expect(fit.circle.c.x / s).toBeCloseTo(x, 9);
            expect(fit.circle.c.y / s).toBeCloseTo(y, 9);
            expect(fit.circle.r2 / s ** 2).toBeCloseTo(r * r, 9);
          }
        },
      ),
      { seed: 204, numRuns: 40 },
    );
  });
});
