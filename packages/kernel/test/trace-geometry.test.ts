import { describe, expect, it } from 'vitest';
import { FloatField } from '@geomira/num/float-field';
import { call } from '../src/expr';
import { Builder, evalDoc, num } from './helpers/doc';

describe('Constructing with a fitted trace', () => {
  it('places a second glider on the fitted midpoint circle using its anchor', () => {
    const b = new Builder();
    const O = b.point('O', 0, 0),
      A = b.point('A', 4, 0);
    const D = b.call('D', 'on', call('circle', [O, A]), num(30));
    const X = b.call('X', 'midpoint', O, D);
    const h = b.call('h', 'trace', X, D);
    const k = b.call('k', 'trace_fit', h);
    const Q = b.call('Q', 'on', k, num(1), num(1));
    const p = evalDoc(b.doc, FloatField).values.get(Q.id);
    if (p?.kind !== 'point') throw new Error(JSON.stringify(p));
    expect(Math.hypot(p.x, p.y)).toBeCloseTo(2, 10);
  });
  it('constructs a point on the envelope parabola from a focus and a directrix', () => {
    const b = new Builder();
    const F = b.point('F', 0, 1),
      A = b.point('A', -4, -1),
      B = b.point('B', 4, -1);
    const D = b.call('D', 'on', call('segment', [A, B]), num('1/3'));
    const l = b.call('l', 'perp_bisector', F, D);
    const h = b.call('h', 'trace', l, D);
    const k = b.call('k', 'trace_fit', h);
    const Q = b.call('Q', 'on', k, num(1), num(0));
    const v = evalDoc(b.doc, FloatField).values;
    expect(v.get(h.id)).toMatchObject({ kind: 'trace', fit: { kind: 'parabola' } });
    const p = v.get(Q.id);
    if (p?.kind !== 'point') throw new Error(JSON.stringify(p));
    expect(p.x * p.x).toBeCloseTo(4 * p.y, 6);
  });
  it('recognises a midpoint locus on either side of a conic asymptote', () => {
    for (const kind of ['parabola', 'hyperbola']) {
      const b = new Builder();
      const O = b.point('O', 0, 0);
      const pts = ['A', 'B', 'C', 'D', 'E'].map((name, i) => {
        const x = i < 3 ? i + 1 : 2 - i;
        return b.point(name, x, kind === 'parabola' ? x * x : 1 / x);
      });
      const k = b.call('k', 'conic', ...pts);
      const P = b.call('P', 'on', k, num(1), num(0));
      const X = b.call('X', 'midpoint', O, P);
      const h = b.call('h', 'trace', X, P);
      const value = evalDoc(b.doc, FloatField).values.get(h.id);
      if (value?.kind !== 'trace') throw new Error(JSON.stringify(value));
      expect(value.fit.kind).toBe(kind);
      expect(value.paths.length).toBeGreaterThan(1);
    }
  });
  it('recognises a moving midpoint on an unbounded upright parabola', () => {
    const b = new Builder();
    const A = b.point('A', 0, 0),
      B = b.point('B', 1, 1),
      C = b.point('C', -1, 1),
      D = b.point('D', 2, 4),
      E = b.point('E', -2, 4);
    const k = b.call('k', 'conic', A, B, C, D, E);
    const P = b.call('P', 'on', k, num(1), num(0));
    const X = b.call('X', 'midpoint', P, A);
    const h = b.call('h', 'trace', X, P);
    const value = evalDoc(b.doc, FloatField).values.get(h.id);
    if (value?.kind !== 'trace') throw new Error(JSON.stringify(value));
    expect(value.fit.kind).toBe('parabola');
    expect(value.paths.length).toBeGreaterThan(1);
  });
  it('keeps the three Simson envelope cusps and excludes the missing line', () => {
    // A=(2,0), B=(-1,√3), C=(-1,-√3), H=O. The Simson line passes through the
    // midpoint M of PH and the foot F of P on BC. M=F at t=1/2, so this line is missing.
    const b = new Builder();
    const O = b.point('O', 0, 0),
      A = b.point('A', 2, 0);
    const B = b.point('B', -1, Math.sqrt(3)),
      C = b.point('C', -1, -Math.sqrt(3));
    const P = b.call('P', 'on', call('circle', [O, A]), num(30));
    const M = b.call('M', 'midpoint', P, O);
    const F = b.call('F', 'foot', P, call('line', [B, C]));
    const l = b.call('l', 'line', M, F);
    const h = b.call('h', 'trace', l, P);
    const gap = b.call('Z', 'on', h, num('1/2'));
    const v = evalDoc(b.doc, FloatField).values;
    const loc = v.get(h.id);
    if (loc?.kind !== 'trace') throw new Error(JSON.stringify(loc));
    expect(loc.fit.kind).toBe('unclassified');
    expect(v.get(gap.id)?.kind).toBe('undefined');
    for (const t of [0, 1 / 3, 2 / 3, 1]) {
      const a = 2 * Math.PI * t;
      const contact = loc.paths.flat().find((p) => p.t === t);
      expect(contact?.x).toBeCloseTo(3 * Math.cos(a), 6);
      expect(contact?.y).toBeCloseTo(3 * Math.sin(a), 6);
    }
  });
});
