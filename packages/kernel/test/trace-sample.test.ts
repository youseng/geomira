import { describe, expect, it } from 'vitest';
import * as fc from 'fast-check';
import { sampleTrace, traceContact, type TracePaths } from '../src/trace-sample';
import { fitTrace } from '../src/trace-fit';
import type { Point, Line } from '../src/value';

const tau = 2 * Math.PI;
const opts = { scale: 8, envelope: false };
const envelope = { scale: 8, envelope: true };
const point = (x: number, y: number): Point<number> => ({ kind: 'point', x, y });
const line = (x: number, y: number, dx: number, dy: number): Line<number> => ({
  kind: 'line',
  p: { x, y },
  d: { x: dx, y: dy },
  lo: null,
  hi: null,
  chiral: false,
});
const orbit = (t: number) => point(3 + 2 * Math.cos(tau * t), 1 + 2 * Math.sin(tau * t));
function assertSplit(paths: TracePaths, t: number): void {
  const samples = paths.flat();
  expect(samples.some((p) => p.t < t)).toBe(true);
  expect(samples.some((p) => p.t > t)).toBe(true);
  for (const path of paths)
    expect(path.every((p) => p.t <= t) || path.every((p) => p.t >= t)).toBe(true);
}

describe('Sampling a moving point', () => {
  it('sweeps the whole circle, preserves each configuration and does not mutate its inputs', () => {
    const sample = sampleTrace(orbit, opts);
    expect(sample.paths).toHaveLength(1);
    const path = sample.paths.flat();
    expect(path.length).toBeGreaterThan(80);
    expect(path.at(0)?.t).toBe(0);
    expect(path.at(-1)?.t).toBe(1);
    expect(sample.truncated).toBe(false);
    for (const [i, p] of path.entries()) {
      expect(p.t).toBeGreaterThan(path[i - 1]?.t ?? -1);
      expect(p).toMatchObject({ x: orbit(p.t).x, y: orbit(p.t).y });
    }
    expect(sampleTrace(orbit, opts)).toEqual(sample);
  });
  it('keeps the finite samples of a fixed point', () => {
    const result = sampleTrace(() => point(3, 4), opts);
    expect(result.paths).toHaveLength(1);
    expect(result.paths[0]?.[0]).toMatchObject({ x: 3, y: 4 });
    expect(fitTrace(result.paths, opts.scale).kind).toBe('point');
  });
  it('does not connect the tangent branches through an undefined interval or single hole', () => {
    const sampled = sampleTrace((t) => (t > 0.32 && t < 0.48 ? undefined : point(t, t * t)), opts);
    assertSplit(sampled.paths, 0.4);
    expect(sampled.paths.flat().every((p) => p.t <= 0.32 || p.t >= 0.48)).toBe(true);
    const hole = sampleTrace((t) => (t === 0.5 ? undefined : point(t, 1)), opts);
    assertSplit(hole.paths, 0.5);
    expect(hole.paths).toHaveLength(2);
  });
  it('does not draw across unsampled poles or sudden branch changes', () => {
    for (const budget of [36, 80, 150, 290]) {
      const singular = sampleTrace((t) => point(t, 1 / (t - 0.493)), { ...opts, budget });
      assertSplit(singular.paths, 0.493);
      const discontinuous = sampleTrace((t) => point(t, t < 0.373 ? 1 : 2), { ...opts, budget });
      assertSplit(discontinuous.paths, 0.373);
      const jump = sampleTrace((t) => point(t + (t < 0.619 ? 1 : 0), 0), { ...opts, budget });
      assertSplit(jump.paths, 0.619);
    }
  });
  it('keeps a break at 1/2 on two-ray carriers even under smaller budgets', () => {
    for (const budget of [36, 41, 65, 97, 130, 160, 297]) {
      const sample = sampleTrace((t) => (t === 0.5 ? undefined : point(t, 0)), { ...opts, budget });
      assertSplit(sample.paths, 0.5);
    }
  });
  it('prioritizes a small branch switch on a moving arc when the budget is low', () => {
    for (const cut of [0.272, 0.325, 0.562, 0.791]) {
      const r = sampleTrace(
        (t) => point(Math.sin(t * tau) + (t < cut ? 0 : 0.1), Math.cos(t * tau)),
        { ...opts, budget: 36 },
      );
      assertSplit(r.paths, cut);
    }
  });
  it('does not bridge across a tangency sending both sides to the same infinity', () => {
    for (const u of [0.319, 0.493, 0.71]) {
      const sample = sampleTrace((t) => point(t, 1 / (t - u) ** 2), opts);
      assertSplit(sample.paths, u);
    }
  });
  it('avoids falsely treating a periodic path as a single point on a uniform grid', () => {
    const result = sampleTrace(
      (t) => point(Math.sin(128 * tau * t), Math.cos(128 * tau * t)),
      opts,
    );
    expect(fitTrace(result.paths, 8).kind).not.toBe('point');
  });
  it('refines more near bends and level changes than on straight runs', () => {
    const result = sampleTrace((t) => point(t, Math.exp(-((t - 0.5) ** 2) * 600)), opts);
    const ts = result.paths.flat().map((p) => p.t);
    expect(ts.filter((t) => t > 0.4 && t < 0.6).length).toBeGreaterThan(
      ts.filter((t) => t < 0.2).length,
    );
    expect(result.paths).toHaveLength(1);
    expect(result.evaluations).toBeLessThanOrEqual(300);
  });
  it('never emits a non-finite coordinate or the wrong type of object', () => {
    for (const at of [
      () => undefined,
      () => point(NaN, 0),
      () => point(0, Infinity),
      () => line(0, 0, 1, 0),
    ]) {
      expect(sampleTrace(at, opts).paths).toEqual([]);
    }
    const result = sampleTrace((t) => (t === 0.5 ? point(1, Infinity) : orbit(t)), opts);
    expect(result.paths.flat().every((p) => Number.isFinite(p.y))).toBe(true);
    assertSplit(result.paths, 0.5);
  });
  it('respects the evaluation budget even for tiny budgets, gaps and rapid oscillation', () => {
    for (const budget of [0, 1, 2, 3, 9, 35, 36, 61, 120, 150, 299]) {
      for (const useEnvelope of [false, true]) {
        let count = 0;
        const r = sampleTrace(
          (t) => {
            expect(t).toBeGreaterThanOrEqual(0);
            expect(t).toBeLessThanOrEqual(1);
            count++;
            if (t > 0.3 && t < 0.35) return undefined;
            const a = Math.cos(46 * t);
            return useEnvelope ? line(t, a, 1, -46 * Math.sin(46 * t)) : point(t, a);
          },
          { ...opts, envelope: useEnvelope, budget },
        );
        expect(r.evaluations).toBe(count);
        expect(count).toBeLessThanOrEqual(budget);
        if (budget === 36) {
          expect(r.truncated).toBe(true);
          expect(r.paths.flat().length).toBeGreaterThan(3);
        }
      }
    }
  });
});

describe('The contact point of a moving line', () => {
  it('traces the deltoid envelope of the Simson lines through all three cusps', () => {
    // Equilateral triangle on the circle of radius 2, A=(2,0), BC on x=-1.
    // For P at angle a, the line joins (P+H)/2 = (cos a,sin a) to the foot (-1,2 sin a).
    const simson = (t: number) =>
      line(Math.cos(tau * t), Math.sin(tau * t), Math.cos(Math.PI * t), -Math.sin(Math.PI * t));
    const r = sampleTrace(simson, envelope);
    expect(r.paths).toHaveLength(1);
    expect(sampleTrace(simson, { ...envelope, budget: 36 }).paths).toHaveLength(1);
    expect(fitTrace(r.paths, 8).kind).toBe('unclassified');
    const path = r.paths.flat();
    for (const { x, y, t } of path) {
      const a = tau * t;
      expect(x).toBeCloseTo(2 * Math.cos(a) + Math.cos(2 * a), 7);
      expect(y).toBeCloseTo(2 * Math.sin(a) - Math.sin(2 * a), 7);
    }
    for (const t of [0, 1 / 3, 2 / 3]) {
      expect(
        path.some(
          (p) => Math.hypot(p.x - 3 * Math.cos(tau * t), p.y - 3 * Math.sin(tau * t)) < 0.02,
        ),
      ).toBe(true);
    }
  });
  it('keeps a rotated Simson envelope continuous between probes near its cusps', () => {
    // With circumradius 2 and nine-point centre at the origin, the contact is
    // 2 exp(ia) + exp(i(q-2a)). Vary q so cusps are not tied to the initial grid.
    for (let i = 0; i < 90; i++) {
      const q = (tau * i) / 90;
      const r = sampleTrace(
        (t) => {
          const a = tau * t;
          return line(Math.cos(a), Math.sin(a), Math.cos((q - a) / 2), Math.sin((q - a) / 2));
        },
        { scale: 4, envelope: true },
      );
      expect(r.evaluations).toBeLessThanOrEqual(297);
      expect(r.paths, 'rotation ' + String(i)).toHaveLength(1);
      const path = r.paths[0] ?? [];
      expect(path.at(0)?.t).toBe(0);
      expect(path.at(-1)?.t).toBe(1);
      const errors = path.map(({ t, x, y }) => {
        const a = tau * t;
        return Math.hypot(
          x - 2 * Math.cos(a) - Math.cos(q - 2 * a),
          y - 2 * Math.sin(a) - Math.sin(q - 2 * a),
        );
      });
      expect(Math.max(...errors)).toBeCloseTo(0, 7);
    }
  });
  it('still separates envelopes where the moving line jumps between two families', () => {
    for (const cut of [0.273, 0.619, 0.811]) {
      const r = sampleTrace(
        (t) => {
          const a = tau * t;
          const x = Math.cos(a) + (t < cut ? 0 : 1);
          return line(x, Math.sin(a), Math.cos(a / 2), -Math.sin(a / 2));
        },
        { scale: 4, envelope: true },
      );
      assertSplit(r.paths, cut);
    }
  });
  it('is the point of tangency on a circle even when the orientation flips', () => {
    const tangent = (t: number) => {
      const { x, y } = orbit(t);
      const k = t > 0.5 ? 3 : -2;
      return line(x, y, -k * (y - 1), k * (x - 3));
    };
    const r = sampleTrace(tangent, envelope);
    expect(r.paths).toHaveLength(1);
    expect(r.evaluations).toBeLessThanOrEqual(300);
    const path = r.paths.flat();
    expect(path[0]?.t).toBe(0);
    expect(path.at(-1)?.t).toBe(1);
    for (const p of path) {
      const value = traceContact(tangent, p.t, 8);
      expect(value).toMatchObject({ x: p.x, y: p.y });
      expect(p.x).toBeCloseTo(orbit(p.t).x, 7);
      expect(p.y).toBeCloseTo(orbit(p.t).y, 7);
    }
    expect(fitTrace(r.paths, 8).kind).toBe('circle');
  });
  it('recovers the parabola from the perpendicular bisectors of a focus and its directrix', () => {
    // The focus is (0,1), the directrix y=-1. Its point (2u,-1) and the focus have midpoint (u,0).
    const family = (t: number) => {
      const u = 5 * t - 2;
      return line(u, 0, 1, u);
    };
    const r = sampleTrace(family, envelope);
    expect(r.paths).toHaveLength(1);
    for (const { x, y, t } of r.paths.flat()) {
      const u = 5 * t - 2;
      expect(x).toBeCloseTo(2 * u, 6);
      expect(y).toBeCloseTo(u * u, 6);
    }
    expect(fitTrace(r.paths, 8).kind).toBe('parabola');
  });
  it('keeps a common pivot but refuses fixed, parallel or invalid families', () => {
    const pivot = sampleTrace((t) => line(1, 3, Math.sin(tau * t), Math.cos(tau * t)), envelope);
    expect(fitTrace(pivot.paths, 8)).toMatchObject({ kind: 'point', point: { x: 1, y: 3 } });
    for (const at of [
      () => line(0, 0, 1, 1),
      (t: number) => line(t, 0, 0, 1),
      () => line(2, 3, 0, 0),
      () => orbit(0),
      () => undefined,
    ]) {
      expect(sampleTrace(at, envelope).paths).toEqual([]);
    }
    expect(traceContact(() => line(0, 1, NaN, 1), 0, 8)).toBeUndefined();
    expect(traceContact((t) => (t > 0.5 ? undefined : line(0, 1, t, 1)), 0.5, 8)).toBeUndefined();
    expect(traceContact((t) => line(0, 1, t, 1), 1.1, 8)).toBeUndefined();
  });
  it('recognises a common pivot when the moving endpoint represents the line', () => {
    // Near the two tangents from (-5,1), successive lines turn very slowly. The
    // derivative alone amplifies roundoff even though every line contains the pivot.
    const sample = sampleTrace((t) => {
      const { x, y } = orbit(t);
      return line(x, y, -5 - x, 1 - y);
    }, envelope);
    const fit = fitTrace(sample.paths, envelope.scale);
    expect(fit.kind).toBe('point');
    for (const p of sample.paths.flat()) {
      expect(p.x).toBeCloseTo(-5, 12);
      expect(p.y).toBeCloseTo(1, 12);
    }
  });
  it('preserves a small moving contact when the sampled lines do not concur', () => {
    const r = 4e-8;
    const sample = sampleTrace((t) => {
      const c = Math.cos(tau * t),
        s = Math.sin(tau * t);
      return line(1 + r * c, 2 + r * s, -s, c);
    }, envelope);
    const xs = sample.paths.flat().map((p) => p.x);
    expect(Math.max(...xs) - Math.min(...xs)).toBeGreaterThan(r);
    expect(fitTrace(sample.paths, envelope.scale).kind).not.toBe('point');
  });
  it('does not turn an abrupt switch of supporting lines into a spurious contact', () => {
    for (const at of [
      (t: number) => line(0, t < 0.5 ? 1 : 2, 1, t),
      (t: number) => line(t, 2, t < 0.5 ? 0.8 : 1, 0.3),
      (t: number) => line(t, 2, t < 0.5 ? 1 : 0, t < 0.5 ? 0 : 1),
      (t: number) => line(t, 2, t < 0.5 ? 0 : 1, t < 0.5 ? 0 : 1),
    ])
      expect(traceContact(at, 0.5, 8)).toBeUndefined();
  });
  it('is invariant under changing the representative of each tangent', () => {
    fc.assert(
      fc.property(
        fc.double({ min: 0, max: 1, noNaN: true }),
        fc.integer({ min: -5, max: 5 }),
        fc.integer({ min: 1, max: 20 }),
        (t, shift, scale) => {
          const family = (s: number) => {
            const a = tau * s;
            const c = Math.cos(a),
              d = Math.sin(a);
            return line(3 * c - 3 * shift * d, d + shift * c, -3 * d * scale, c * scale);
          };
          const p = traceContact(family, t, 8);
          expect(p?.x).toBeCloseTo(3 * Math.cos(tau * t), 6);
          expect(p?.y).toBeCloseTo(Math.sin(tau * t), 6);
        },
      ),
      { seed: 185, numRuns: 100 },
    );
  });
});
