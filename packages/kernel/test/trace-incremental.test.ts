import { describe, it, expect } from 'vitest';
import { FloatField } from '@geomira/num/float-field';
import { RationalField } from '@geomira/num/rational-field';
import type { Document } from '../src/document';
import { evaluateFrom } from '../src/evaluate';
import { call, type Expr } from '../src/expr';
import { MAX_EXPR_DEPTH } from '../src/limits';
import { createRegistry } from '../src/registry';
import { tracePlan } from '../src/trace';
import { Builder, contextOf, evalDoc, num, pt, REGISTRY } from './helpers/doc';

function replace(doc: Document, id: number, def: Expr): Document {
  return { ...doc, objects: doc.objects.map((o) => (o.id === id ? { ...o, def } : o)) };
}

function step(before: Document, after: Document, changed: number[]) {
  const old = evalDoc(before, FloatField);
  const next = evaluateFrom(old, after, REGISTRY, FloatField, contextOf(after), changed, before);
  expect(next).toEqual(evalDoc(after, FloatField));
  return { old: old.values, next: next.values };
}

function segment() {
  const b = new Builder();
  const A = b.point('A', 0, 0),
    B = b.point('B', 6, 0),
    C = b.point('C', 0, 8);
  const D = b.call('D', 'on', call('segment', [A, B]), num('1/3'));
  const X = b.call('X', 'midpoint', D, C);
  const t = b.call('t', 'trace', X, D);
  return { b, A, B, C, D, X, t };
}

describe('Incremental numerical loci', () => {
  it('reuses each sweep and its fitted support, while rebuilding ordinary children', () => {
    const { b, A, B, C, D, X, t } = segment();
    const k = b.call('k', 'trace_fit', t);
    const Z = b.call('Z', 'on', t, num('1/5'));
    const h = b.call('h', 'trace', call('midpoint', [D, A]), D);
    const Y = b.call('Y', 'midpoint', Z, D);
    const O = b.call('O', 'trace', C, D);
    const doc = replace(b.doc, D.id, call('on', [call('segment', [A, B]), num('3/5')]));
    const { old, next } = step(b.doc, doc, [D.id]);
    for (const q of [t, k, Z, h]) expect(next.get(q.id)).toBe(old.get(q.id));
    for (const q of [X, Y, D]) expect(next.get(q.id)).not.toEqual(old.get(q.id));
    expect(next.get(O.id)).toMatchObject({ kind: 'trace', evaluations: 1 });
  });
  it('reuses the free driver sweep only when figure scale is unchanged', () => {
    const b = new Builder(),
      A = b.point('A', -4, -3),
      B = b.point('B', 4, 3);
    const D = b.point('D', 1, 1),
      X = b.call('X', 'midpoint', A, D);
    const t = b.call('t', 'trace', X, D, call('segment', [A, B]));
    const doc = replace(b.doc, D.id, pt(-2, -1));
    const { old, next } = step(b.doc, doc, [D.id]);
    expect(next.get(t.id)).toBe(old.get(t.id));
    const scaled = step(doc, replace(doc, D.id, pt(8, 0)), [D.id]);
    expect(scaled.next.get(t.id)).not.toBe(scaled.old.get(t.id));
  });
  it('requires the original document and registry, and matching object order', () => {
    const { b, A, B, D, t } = segment();
    const moved = replace(b.doc, D.id, call('on', [call('segment', [A, B]), num('1/2')]));
    const prev = evalDoc(b.doc, FloatField),
      ctx = contextOf(moved);
    const reordered = {
      ...moved,
      objects: [...moved.objects.slice(0, 2).reverse(), ...moved.objects.slice(2)],
    };
    for (const next of [
      evaluateFrom(prev, moved, REGISTRY, FloatField, ctx, [D.id]),
      evaluateFrom(prev, moved, createRegistry(), FloatField, ctx, [D.id], b.doc),
      evaluateFrom(prev, reordered, REGISTRY, FloatField, ctx, [D.id], b.doc),
    ]) {
      expect(next.values).toEqual(evalDoc(moved, FloatField).values);
      expect(next.values.get(t.id)).not.toBe(prev.values.get(t.id));
    }
  });
  it('rebuilds when the carrier, a dependency or another changing object differs', () => {
    const { b, A, B, C, D, X, t } = segment();
    const changed = replace(b.doc, D.id, call('on', [call('segment', [A, C]), num('1/4')]));
    const switched = step(b.doc, changed, [D.id]);
    expect(switched.next.get(t.id)).not.toEqual(switched.old.get(t.id));
    const moved = replace(b.doc, D.id, call('on', [call('segment', [A, B]), num('1/4')]));
    const target = step(b.doc, replace(moved, X.id, call('midpoint', [D, A])), [D.id, X.id]);
    expect(target.next.get(t.id)).not.toEqual(target.old.get(t.id));
    const second = step(b.doc, replace(moved, B.id, pt(5, 0)), [D.id, B.id]);
    expect(second.next.get(t.id)).not.toEqual(second.old.get(t.id));
    const rebuilt = step(
      b.doc,
      {
        ...moved,
        objects: moved.objects.map((o) =>
          o.id === X.id ? { ...o, def: call('midpoint', [D, C]) } : o,
        ),
      },
      [D.id],
    );
    expect(rebuilt.next.get(t.id)).not.toBe(rebuilt.old.get(t.id));
  });
  it('reuses only traces whose own driver moved', () => {
    const { b, A, B, C, D, t } = segment();
    const E = b.call('E', 'on', call('segment', [B, C]), num('1/4'));
    const Y = b.call('Y', 'midpoint', E, D);
    const m = b.call('m', 'trace', Y, D),
      n = b.call('n', 'trace', Y, E);
    const changed = replace(b.doc, D.id, call('on', [call('segment', [A, B]), num('3/4')]));
    const { old, next } = step(b.doc, changed, [D.id]);
    expect(next.get(t.id)).toBe(old.get(t.id));
    expect(next.get(m.id)).toBe(old.get(m.id));
    expect(next.get(n.id)).not.toEqual(old.get(n.id));
  });
  it('recomputes an outer trace when changing a carrier of its driver', () => {
    const { b, A, D, t } = segment();
    const E = b.call('E', 'on', t, num('1/3'));
    const Y = b.call('Y', 'midpoint', E, A);
    const k = b.call('k', 'trace', Y, E);
    const nested = b.call('nested', 'trace', Y, D);
    const moved = replace(b.doc, E.id, call('on', [t, num('2/3')]));
    const { old, next } = step(b.doc, moved, [E.id]);
    expect(next.get(k.id)).toMatchObject({ kind: 'trace' });
    expect(next.get(nested.id)?.kind).toBe('undefined');
    expect(next.get(k.id)).toBe(old.get(k.id));
    const carrier = step(
      moved,
      replace(moved, D.id, call('on', [call('segment', [A, pt(3, 0)]), num('1/3')])),
      [D.id],
    );
    expect(carrier.next.get(k.id)).not.toEqual(carrier.old.get(k.id));
  });
  it('retains moving intersections at an ideal position and refuses stationary ideal targets', () => {
    const b = new Builder(),
      A = b.point('A', 0, 0),
      B = b.point('B', 2, 0);
    const S = b.point('S', 1, 0),
      T = b.point('T', 1, 2),
      O = b.point('O', 0, 1);
    const driver = (u: number) => call('on', [call('segment', [S, T]), num(u)]);
    const D = b.add('D', driver(0.25));
    const g = b.call('g', 'line', A, B);
    const X = b.call('X', 'intersect', call('line', [O, D]), g);
    const k = b.call('k', 'trace', X, D);
    const Y = b.call('Y', 'intersect', call('line', [O, pt(1, 1)]), g);
    const bad = b.call('bad', 'trace', Y, D);
    const moved = replace(b.doc, D.id, driver(0.5));
    const { old, next } = step(b.doc, moved, [D.id]);
    expect(next.get(X.id)?.kind).toBe('ideal_point');
    expect(next.get(k.id)).toMatchObject({ kind: 'trace' });
    expect(next.get(k.id)).toBe(old.get(k.id));
    const rejected = next.get(bad.id);
    expect(rejected?.kind).toBe('undefined');
    if (rejected?.kind === 'undefined')
      expect(rejected.reason).toContain('Y is a point at infinity');
    const restored = step(moved, replace(moved, D.id, driver(0.75)), [D.id]);
    expect(restored.next.get(k.id)).toBe(restored.old.get(k.id));
    expect(evalDoc(moved, RationalField).values.get(k.id)?.kind).toBe('inexact');
  });
  it('keeps a valid trace when the current ordinary target is undefined', () => {
    const { b, A, B, D } = segment();
    const X = b.call('Y', 'point', call('div', [num(1), call('dist', [D, A])]), num(0));
    const m = b.call('m', 'trace', X, D);
    const doc = replace(b.doc, D.id, call('on', [call('segment', [A, B]), num(0)]));
    const { old, next } = step(b.doc, doc, [D.id]);
    expect(next.get(X.id)?.kind).toBe('undefined');
    expect(next.get(m.id)).toMatchObject({ kind: 'trace' });
    expect(next.get(m.id)).toBe(old.get(m.id));
  });
  it('preserves a Simson envelope through a missing line and keeps the stationary trace exact', () => {
    const b = new Builder();
    const O = b.point('O', 0, 0),
      A = b.point('A', 2, 0);
    const B = b.point('B', -1, Math.sqrt(3)),
      C = b.point('C', -1, -Math.sqrt(3));
    const driver = (degrees: number) => call('on', [call('circle', [O, A]), num(degrees)]);
    const D = b.add('D', driver(30));
    const M = b.call('M', 'midpoint', D, O);
    const F = b.call('F', 'foot', D, call('line', [B, C]));
    const l = b.call('l', 'line', M, F);
    const t = b.call('t', 'trace', l, D);
    const fixed = b.call('fixed', 'trace', O, D);
    const rotated = replace(b.doc, D.id, driver(90));
    const first = step(b.doc, rotated, [D.id]);
    expect(first.next.get(t.id)).toBe(first.old.get(t.id));
    const { old, next } = step(rotated, replace(rotated, D.id, driver(180)), [D.id]);
    expect(next.get(l.id)?.kind).toBe('undefined');
    expect(next.get(t.id)).toMatchObject({ kind: 'trace', envelope: true });
    expect(next.get(t.id)).toEqual(old.get(t.id));
    const plan = tracePlan(rotated, evalDoc(rotated, FloatField), t.id);
    if (typeof plan === 'string') throw new Error(plan);
    expect(plan.contact(0.5)).toBeUndefined();
    for (const u of [0, 1 / 3, 2 / 3, 1]) {
      const p = plan.contact(u);
      expect(p?.x).toBeCloseTo(3 * Math.cos(2 * Math.PI * u), 6);
      expect(p?.y).toBeCloseTo(3 * Math.sin(2 * Math.PI * u), 6);
    }
    expect(evalDoc(b.doc, RationalField).values.get(fixed.id)).toMatchObject({
      kind: 'trace',
      evaluations: 1,
      fit: { kind: 'point' },
    });
  });
  it('keeps both endpoints and the gap when a segment is inverted into two rays', () => {
    const b = new Builder(),
      O = b.point('O', 0, 0);
    const R = b.call(
      'R',
      'apply',
      call('inversion', [O, num(4)]),
      call('segment', [pt(-1, 0), pt(2, 0)]),
    );
    const P = b.call('P', 'on', R, num('-1/2'));
    const Q = b.call('Q', 'condition_member', R, num(-1));
    const a = b.call('a', 'trace', P, P),
      c = b.call('c', 'trace', Q, Q);
    const ev = evalDoc(b.doc, FloatField);
    for (const id of [a.id, c.id]) {
      const value = ev.values.get(id);
      if (value?.kind !== 'trace') throw new Error(JSON.stringify(value));
      expect(value.paths).toHaveLength(2);
      const plan = tracePlan(b.doc, ev, id);
      if (typeof plan === 'string') throw new Error(plan);
      expect(plan.position(0)?.x).toBeCloseTo(-4);
      expect(plan.position(0.25)?.x).toBeLessThan(-4);
      expect(plan.position(0.5)).toBeUndefined();
      expect(plan.position(0.75)?.x).toBeGreaterThan(2);
      expect(plan.position(1)?.x).toBeCloseTo(2);
    }
    const ambiguous = replace(b.doc, P.id, call('on', [R, num('-1/12')]));
    const { old, next } = step(b.doc, ambiguous, [P.id]);
    expect(next.get(P.id)?.kind).toBe('undefined');
    expect(next.get(a.id)).toEqual(old.get(a.id));
  });
  it('uses the active conditional component, and a new component invalidates the cache', () => {
    const b = new Builder(),
      A = b.point('A', 0, 0),
      B = b.point('B', 3, 0);
    const s = b.call('s', 'segment', A, B);
    const def = (u: number, key: string) =>
      call('condition_member', [s, num(u), { kind: 'str', value: key }]);
    const D = b.add('D', def(0.2, '0'));
    const t = b.call('t', 'trace', D, D);
    const moved = replace(b.doc, D.id, def(0.4, '0'));
    const { old, next } = step(b.doc, moved, [D.id]);
    expect(next.get(t.id)).toMatchObject({ kind: 'trace' });
    expect(next.get(t.id)).toBe(old.get(t.id));
    expect(step(moved, replace(moved, D.id, def(0.4, '1')), [D.id]).next.get(t.id)?.kind).toBe(
      'undefined',
    );
  });
  it('rejects invalid drivers including malformed glider parameters and unusable stationary cases', () => {
    const { b, A, B, D, t } = segment();
    const fixed = b.call('f', 'trace', A, D);
    for (const bad of [
      call('on', [A, num(1)]),
      call('on', [call('segment', [A, B]), num(1), num(1)]),
      call('on', [call('segment', [A, B]), num(1), num(1), num(1)]),
      call('on', [call('circle', [A, num(3)]), num(1), num(1)]),
      call('on', [call('circle', [A, B]), num(0), num(0)]),
      call('on', [call('segment', [A, B]), call('dist', [A, B])]),
      call('condition_member', [call('segment', [A, B]), num(1), num(1)]),
    ]) {
      const invalid = replace(b.doc, D.id, bad);
      const { next } = step(b.doc, invalid, [D.id]);
      expect(next.get(t.id)?.kind).toBe('undefined');
      expect(next.get(fixed.id)?.kind).toBe('undefined');
      expect(evalDoc(invalid, RationalField).values.get(fixed.id)?.kind).toBe('undefined');
    }
  });
  it('never re-enters an oversized driver definition and ignores unrelated oversized objects', () => {
    const { b, A, B, C, D, t } = segment();
    let host = call('segment', [A, B]);
    for (let i = 0; i < MAX_EXPR_DEPTH; i++) host = call('unknown', [host]);
    const broken = replace(b.doc, D.id, call('on', [host, num(1)]));
    expect(step(b.doc, broken, [D.id]).next.get(t.id)?.kind).toBe('undefined');
    expect(evalDoc(replace(b.doc, C.id, host), FloatField).values.get(t.id)?.kind).toBe(
      'undefined',
    );
    const extra = b.point('E', 0, 0);
    const unrelated = replace(b.doc, extra.id, host);
    expect(evalDoc(unrelated, FloatField).values.get(t.id)?.kind).toBe('trace');
  });
  it('still samples a valid conic glider at a pole of its parametrization', () => {
    const b = new Builder(),
      A = b.point('A', 0, 0);
    const c = b.call('c', 'conic', A, pt(1, 1), pt(-1, 1), pt(2, 4), pt(-2, 4));
    const D = b.call('D', 'on', c, num(0), num(1));
    const t = b.call('t', 'trace', D, D);
    const values = evalDoc(b.doc, FloatField).values;
    expect(values.get(D.id)?.kind).toBe('undefined');
    expect(values.get(t.id)).toMatchObject({ kind: 'trace', fit: { kind: 'parabola' } });
  });
});
