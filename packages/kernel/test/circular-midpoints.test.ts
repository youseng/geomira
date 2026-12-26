/** ADR-0307. The chosen arc, including a semicircle, matters. */
import { it, expect } from 'vitest';
import { FloatField as F } from '@geomira/num/float-field';
import { RationalField as Q } from '@geomira/num/rational-field';
import { ModPField } from '@geomira/num/modp';
import { createRng } from '@geomira/num/rng';
import { call } from '../src/expr';
import { pointOf as p, type Value } from '../src/value';
import { evalCall, must, pt, REGISTRY } from './helpers/doc';

const O = p(0, 0),
  A = p(3, -4),
  B = p(3, 4),
  U = p(5, 0),
  V = p(-5, 0);
const c = { kind: 'circle', c: O, r2: 25, arc: null } as const;
const run = (tool: string, ...args: Value<number>[]) =>
  must(REGISTRY.get(tool), tool).compute(F, args, { scale: 10 });
const mid = (...args: Value<number>[]) => run('arc_midpoint', ...args);

it('short and long circular arcs have different midpoints and reversing endpoints changes neither', () => {
  for (const [a, b] of [
    [A, B],
    [B, A],
  ] as const) {
    expect(mid(c, a, b)).toEqual(U);
    for (const m of [U, V]) {
      const P = m === U ? p(4, 3) : p(-4, 3);
      expect(mid(c, a, b, P)).toEqual(m);
      expect(mid(a, P, b)).toEqual(m);
      expect(mid(run('arc', a, P, b))).toEqual(m);
    }
  }
});

it('an antipodal pair needs a witness on the desired semicircle', () => {
  const result = mid(c, U, V);
  if (result.kind !== 'undefined')
    throw new Error('a semicircle cannot be chosen from the diameter alone');
  expect(result.reason).toMatch(/diameter|semicircle/iu);
  expect(mid(c, U, V, A)).toEqual(p(0, -5));
  expect(mid(c, V, U, B)).toEqual(p(0, 5));
});

it('rejects a whole circle alone, noncircular curves, missing, coincident or off-circle inputs', () => {
  const k = run('conic', A, B, U, V, p(0, 5));
  expect(k.kind).toBe('conic');
  for (const args of [
    [],
    [c],
    [c, A],
    [k, A, B],
    [A, A, B],
    [A, O, p(-3, 4)],
    [c, A, A],
    [c, O, B],
    [c, A, O],
    [c, A, B, B],
    [c, A, B, A],
    [c, A, B, O],
    [{ ...c, r2: 0 }, A, B],
  ]) {
    expect(mid(...args).kind).toBe('undefined');
  }
});

it('the arc midpoint lies on its circle, bisects the angle and is equidistant from both ends', () => {
  const rng = createRng(880);
  for (let i = 0; i < 160; i++) {
    const x = rng.uniform(-5, 5),
      y = rng.uniform(-5, 5),
      start = rng.uniform(-4, 4);
    const sweep = rng.uniform(0.1, 2 * Math.PI - 0.1);
    const at = (t: number) =>
      p(x + 5 * Math.cos(start + t * sweep), y + 5 * Math.sin(start + t * sweep));
    const m = mid({ ...c, c: p(x, y) }, at(0), at(1), at(0.1));
    if (m.kind !== 'point') throw new Error(JSON.stringify(m));
    expect(m.x).toBeCloseTo(at(0.5).x, 8);
    expect(m.y).toBeCloseTo(at(0.5).y, 8);
    expect(Math.hypot(m.x - x, m.y - y)).toBeCloseTo(5, 8);
    const dist = (t: number) => Math.hypot(m.x - at(t).x, m.y - at(t).y);
    expect(dist(0)).toBeCloseTo(dist(1), 8);
  }
});

it('preserves rational midpoints and reports unavailable square roots', () => {
  const k = call('circle', [pt(0, 0), pt(5, 0)]);
  expect(evalCall(Q, 'arc_midpoint', [k, pt(3, -4), pt(3, 4)])).toEqual(
    evalCall(Q, 'midpoint', [pt(5, 0), pt(5, 0)]),
  );
  expect(evalCall(Q, 'arc_midpoint', [k, pt(0, 5), pt(5, 0)]).kind).toBe('inexact');
  expect(evalCall(ModPField, 'arc_midpoint', [k, pt(3, -4), pt(3, 4)]).kind).toBe('inexact');
});
