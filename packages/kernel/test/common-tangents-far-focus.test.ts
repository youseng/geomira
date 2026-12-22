/**
 * Common tangents of a conic near a parabola (ADR-0273, amending ADR-0045 decision 5). Such a
 * conic has one focus far from the figure; the dual frame must not be centred there. Every line
 * is checked against both curves here with the dual form ℓᵀ·adj(M)·ℓ, not with the tool's own
 * answer, and the two orders of the curves must give the same lines.
 */
import { FloatField } from '@geomira/num/float-field';
import { createRng } from '@geomira/num/rng';
import { describe, expect, it } from 'vitest';
import { circleCoeffs, coeffsOf, matrixOf } from '../src/conic';
import { createRegistry } from '../src/registry';
import { adj3 } from '../src/transform/projective';
import type { Circle, Conic, Line, Value } from '../src/value';
import { LAW_TIMEOUT, lawCount } from './helpers/laws';

const reg = createRegistry();
const ctx = { scale: 9 };
type XY = readonly [number, number];
const P = ([x, y]: XY): Value<number> => ({ kind: 'point', x, y });
const make = (tool: string, pts: readonly XY[]) =>
  reg.get(tool)?.compute(FloatField, pts.map(P), ctx);
type Curve = Conic<number> | Circle<number>;

function curve(tool: string, pts: readonly XY[]): Curve {
  const k = make(tool, pts);
  if (k?.kind !== 'conic' && k?.kind !== 'circle') throw new Error(`${tool}: ${k?.kind}`);
  return k;
}

function lines(a: Curve, b: Curve): Line<number>[] {
  const out = reg.get('tangent')?.candidates?.(FloatField, [a, b], ctx) ?? [];
  return out.filter((v): v is Line<number> => v.kind === 'line');
}

/** |ℓᵀ·adj(M)·ℓ| relative to the size of its terms, about the point `o` of the line. */
function gap(l: Line<number>, k: Curve): number {
  const M = matrixOf(k.kind === 'conic' ? coeffsOf(k) : circleCoeffs(FloatField, k));
  const A = adj3(FloatField, M);
  const v = [-l.d.y, l.d.x, l.d.y * l.p.x - l.d.x * l.p.y];
  let [q, n] = [0, 0];
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 3; j++) {
      const t = (v[i] ?? 0) * (v[j] ?? 0) * (A[3 * i + j] ?? 0);
      q += t;
      n = Math.max(n, Math.abs(t));
    }
  return Math.abs(q) / n;
}

/** The slope angle and offset of a line about the origin, comparable between two answers. */
function same(l: Line<number>, m: Line<number>): boolean {
  const unit = (x: Line<number>) => {
    const s = Math.hypot(x.d.x, x.d.y) * (x.d.x < 0 || (x.d.x === 0 && x.d.y < 0) ? -1 : 1);
    return { x: x.d.x / s, y: x.d.y / s, h: (x.d.x * x.p.y - x.d.y * x.p.x) / s };
  };
  const [u, v] = [unit(l), unit(m)];
  const turn = Math.abs(u.x * v.y - u.y * v.x);
  const sign = u.x * v.x + u.y * v.y < 0 ? -1 : 1;
  return turn < 1e-5 && Math.abs(u.h - sign * v.h) < 1e-4;
}

const E: XY = [3.32, 2.23];
const FIGURES: readonly {
  readonly k: readonly XY[];
  readonly w: readonly XY[];
  readonly count: number;
}[] = [
  {
    k: [[-0.24, -0.34], [2.99, 3.51], [1.96, 3.8], [-3.73, 3.88], E],
    w: [
      [0.55, -0.2],
      [-0.04, 1.8],
    ],
    count: 2,
  },
  {
    k: [
      [-3.259, -2.708],
      [2.278, 2.345],
      [3.554, 2.487],
      [-0.568, 0.083],
      [2.844, -2.939],
    ],
    w: [
      [-2.425, -3.055],
      [-2.634, -3.958],
    ],
    count: 2,
  },
  {
    k: [
      [-1.86, 2.35],
      [0.4, 1.59],
      [2.36, 0.24],
      [-3.92, -2.2],
      [-1.53, -1.76],
    ],
    w: [
      [-1.86, 2.35],
      [-2.32, 1.39],
      [-3.39, -1.29],
      [-1, -0.51],
      [-1.48, 3.64],
    ],
    count: 4,
  },
];

describe('common tangents of a conic with a far focus (ADR-0273)', () => {
  FIGURES.forEach(({ k, w, count }, i) => {
    it(`figure ${String(i + 1)}: every line touches both curves, in both orders`, () => {
      const a = curve('conic', k);
      const b = curve(w.length === 2 ? 'circle' : 'conic', w);
      for (const ls of [lines(a, b), lines(b, a)]) {
        expect(ls).toHaveLength(count);
        for (const l of ls) for (const c of [a, b]) expect(gap(l, c)).toBeLessThan(1e-7);
      }
    });
  });

  it('the tangent near E touches the conic at (3.52765, 2.63428)', () => {
    const f = FIGURES[0];
    if (f === undefined) throw new Error('no figure');
    const [k, w] = [curve('conic', f.k), curve('circle', f.w)];
    const pts = reg.get('tangent_point')?.candidates?.(FloatField, [k, w], ctx) ?? [];
    const d = pts.map((p) =>
      p.kind === 'point' ? Math.hypot(p.x - 3.52765, p.y - 2.63428) : Infinity,
    );
    expect(Math.min(...d)).toBeLessThan(1e-4);
  });

  it(
    'conics one digit away from a parabola: the two orders agree',
    () => {
      const rng = createRng(273);
      const r = () => rng.nextFloat() * 8 - 4;
      let seen = 0;
      const wrong: string[] = [];
      for (let i = 0; i < lawCount(400); i++) {
        // Points of y = x²/4 rounded to two digits: a conic whose second focus is far away.
        const th = rng.nextFloat() * 6;
        const [cs, sn] = [Math.cos(th), Math.sin(th)];
        const round = (x: number) => Math.round(x * 100) / 100;
        const k = make(
          'conic',
          [0, 1, 2, 3, 4].map((j): XY => {
            const x = -3 + 1.5 * j + rng.nextFloat() * 0.7;
            const y = (x * x) / 4 - 1;
            return [round(cs * x - sn * y), round(sn * x + cs * y)];
          }),
        );
        const w = make('circle', [
          [r(), r()],
          [r(), r()],
        ]);
        if (k?.kind !== 'conic' || w?.kind !== 'circle') continue;
        const [ab, ba] = [lines(k, w), lines(w, k)];
        if (ba.length === 0) continue;
        seen++;
        const all = ba.every((l) => ab.some((m) => same(l, m)));
        const tangent = ab.every((l) => gap(l, w) < 1e-6);
        if (!all || !tangent || ab.length !== ba.length)
          wrong.push(`${String(i)}: ${String(ab.length)} and ${String(ba.length)} lines`);
      }
      expect(seen).toBeGreaterThan(lawCount(400) / 4);
      expect(wrong).toEqual([]);
    },
    LAW_TIMEOUT,
  );
});
