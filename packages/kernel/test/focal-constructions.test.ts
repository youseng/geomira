/** ADR-0307. Check the actual distance loci and the existing conic consumers. */
import { expect, it } from 'vitest';
import { FloatField as F } from '@geomira/num/float-field';
import { RationalField as Q } from '@geomira/num/rational-field';
import { ModPField } from '@geomira/num/modp';
import { createRng } from '@geomira/num/rng';
import { call } from '../src/expr';
import { conicType } from '../src/conic';
import { requireOnConic } from '../src/conic-incidence';
import { pointOf, type Conic, type Value, type Vec } from '../src/value';
import { REGISTRY, evalCall, must, pt } from './helpers/doc';

const ctx = { scale: 10 };
const p = (x: number, y: number) => pointOf(x, y);
const line = (x: number, y: number, dx: number, dy: number) =>
  ({ kind: 'line', p: { x, y }, d: { x: dx, y: dy }, lo: null, hi: null, chiral: false }) as const;
const run = (tool: string, ...args: Value<number>[]) =>
  must(REGISTRY.get(tool), tool).compute(F, args, ctx);

function locus(id: string, ...args: Value<number>[]) {
  const k = run(id, ...args);
  if (k.kind !== 'conic') throw new Error(JSON.stringify(k));
  expect(conicType(F, k, ctx)).toBe(id);
  expect(k.anchor).toBeDefined();
  return k;
}

function on(k: Conic<number>, ...points: Vec<number>[]) {
  for (const x of points) expect(requireOnConic(F, x, k, ctx, 'off')).toBeUndefined();
}

function recovers(k: Conic<number>, ...foci: Vec<number>[]) {
  const got = must(REGISTRY.get('foci')).candidates?.(F, [k], ctx) ?? [];
  expect(got).toHaveLength(foci.length);
  for (const focus of foci) {
    const gaps = got.map((v) =>
      v.kind === 'point' ? Math.hypot(focus.x - v.x, focus.y - v.y) : Infinity,
    );
    expect(Math.min(...gaps)).toBeLessThan(1e-7);
  }
}

it('one ellipse runs through the specified point, both vertices and the opposite point', () => {
  const a = p(-4, 0),
    b = p(4, 0);
  const k = locus('ellipse', a, b, p(0, 3));
  on(k, p(-5, 0), p(5, 0), p(0, 3), p(0, -3), p(3, 12 / 5));
  expect(k.anchor).toMatchObject({ x: 0, y: 3 });
  const center = run('conic_center', k);
  if (center.kind !== 'point') throw new Error('missing center');
  expect(center.x).toBeCloseTo(0, 10);
  expect(center.y).toBeCloseTo(0, 10);
  recovers(k, a, b);
  recovers(locus('ellipse', b, a, p(5, 0)), a, b);
});

it('the absolute difference locus includes both branches, whichever branch supplied P', () => {
  for (const sign of [-1, 1]) {
    const a = p(-5, 0),
      b = p(5, 0);
    const k = locus('hyperbola', a, b, p((sign * 15) / 4, 3));
    on(k, p(-3, 0), p(3, 0), p(15 / 4, 3), p(-15 / 4, 3), p(-15 / 4, -3));
    expect(requireOnConic(F, p(0, 0), k, ctx, 'off')).toMatchObject({ kind: 'undefined' });
    recovers(k, a, b);
    recovers(locus('hyperbola', b, a, p(sign * 3, 0)), a, b);
  }
});

it('the parabola uses the supporting line and anchors the vertex independently of line direction', () => {
  for (const d of [-7, 1, 43]) {
    const k = locus('parabola', p(0, 1), line(10, -1, d, 0));
    on(k, p(0, 0), p(-2, 1), p(2, 1), p(6, 9));
    expect(k.anchor?.x).toBeCloseTo(0, 10);
    expect(k.anchor?.y).toBeCloseTo(0, 10);
    recovers(k, p(0, 1));
  }
});

it('the metric definitions commute with rotations, similarities, reflection and translation', () => {
  const rng = createRng(17305);
  for (let i = 0; i < 64; i++) {
    const theta = rng.uniform(-Math.PI, Math.PI),
      s = 2 ** rng.uniform(-2, 2);
    const c = s * Math.cos(theta),
      t = s * Math.sin(theta),
      flip = i % 2 === 0 ? 1 : -1;
    const a = rng.uniform(-8, 8),
      b = rng.uniform(-8, 8);
    const u = (x: number, y: number) => p(a + c * x - flip * t * y, b + t * x + flip * c * y);
    const ang = rng.uniform(-2, 2);
    const e = locus('ellipse', u(-4, 0), u(4, 0), u(5 * Math.cos(ang), 3 * Math.sin(ang)));
    on(e, u(-5, 0), u(0, -3));
    recovers(e, u(-4, 0), u(4, 0));
    const h = locus('hyperbola', u(-5, 0), u(5, 0), u(3 * Math.cosh(ang), 4 * Math.sinh(ang)));
    on(h, u(-3, 0), u(15 / 4, -3));
    recovers(h, u(-5, 0), u(5, 0));
    const x = u(0, -1);
    const k = locus('parabola', u(0, 1), line(x.x, x.y, c, t));
    on(k, u(0, 0), u(2 * ang, ang * ang));
    recovers(k, u(0, 1));
  }
});

it('the through point stays on the chart after a large translation', () => {
  const o = 2 ** 30;
  const k = locus('ellipse', p(o - 4, o), p(o + 4, o), p(o, o + 3));
  on(k, p(o, o + 3), p(o - 5, o), p(o, o - 3));
  const h = locus('hyperbola', p(o - 5, o), p(o + 5, o), p(o + 3, o));
  on(h, p(o - 3, o), p(o + 3, o), p(o + 15 / 4, o + 3));
  const w = locus('parabola', p(o, o + 1), line(o, o - 1, 1, 0));
  on(w, p(o, o), p(o - 2, o + 1));
});

it('coincident ellipse foci describe a round conic, while collapsed loci have no unique conic', () => {
  const z = p(0, 0),
    a = p(-2, 0),
    b = p(2, 0);
  const round = locus('ellipse', z, z, a);
  on(round, a, b, p(0, 2));
  recovers(round, z);
  for (const args of [
    [a, b, z],
    [a, b, a],
    [z, z, z],
  ])
    expect(run('ellipse', ...args).kind).toBe('undefined');
  for (const args of [
    [a, b, z],
    [a, b, p(0, 4)],
    [a, b, b],
    [a, b, p(5, 0)],
    [z, z, a],
  ])
    expect(run('hyperbola', ...args).kind).toBe('undefined');
  for (const l of [line(0, 0, 2, 1), line(3, 2, 0, 0)])
    expect(run('parabola', z, l).kind).toBe('undefined');
  for (const id of ['ellipse', 'hyperbola', 'parabola']) expect(run(id, z).kind).toBe('undefined');
});

it('keeps rational coefficients when the product of distances is rational and refuses unsupported radicals', () => {
  const l = call('line', [pt(-4, -1), pt(2, -1)]);
  expect(evalCall(Q, 'parabola', [pt(0, 1), l]).kind).toBe('conic');
  expect(evalCall(ModPField, 'parabola', [pt(0, 1), l]).kind).toBe('conic');
  expect(evalCall(Q, 'ellipse', [pt(-1, 0), pt(1, 0), pt(0, 2)]).kind).toBe('conic');
  expect(evalCall(Q, 'hyperbola', [pt(0, 0), pt(3, 3), pt(1, 1)]).kind).toBe('conic');
  for (const id of ['ellipse', 'hyperbola'])
    expect(evalCall(Q, id, [pt(-2, 0), pt(2, 0), pt(1, 1)]).kind).toBe('inexact');
});
