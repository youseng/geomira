import { FloatField } from '@geomira/num/float-field';
import { RationalField } from '@geomira/num/rational-field';
import { describe, expect, it } from 'vitest';
import { call } from '../src/expr';
import { evaluateFrom } from '../src/evaluate';
import { Builder, REGISTRY, contextOf, evalDoc, num, pt } from './helpers/doc';

function example() {
  const b = new Builder();
  const A = b.point('A', 0, 0),
    B = b.point('B', 6, 0);
  const D = b.call('D', 'on', call('segment', [A, B]), num('1/4'));
  const X = b.call('X', 'midpoint', D, A);
  const t = b.call('t', 'trace', X, D);
  return { b, A, B, D, X, t };
}

describe('constructible traces', () => {
  it('retains driver positions and follows redefinitions independently of the current drag', () => {
    const { b, t, B, D } = example();
    const f = evalDoc(b.doc, FloatField),
      v = f.values.get(t.id);
    if (v?.kind !== 'trace') throw new Error(JSON.stringify(v));
    expect(v.fit.kind).toBe('line');
    expect(v.paths.length).toBe(1);
    const samples = v.paths.flat();
    expect(samples.length).toBeGreaterThan(5);
    expect(samples[0]?.x).toBeCloseTo(0);
    expect(samples.at(-1)?.x).toBeCloseTo(3);
    for (const p of samples) expect(p.x).toBeCloseTo(3 * p.t);
    const latest = {
      ...b.doc,
      objects: b.doc.objects.map((o) => (o.id === B.id ? { ...o, def: pt(0, 6) } : o)),
    };
    const changed = evaluateFrom(f, latest, REGISTRY, FloatField, contextOf(latest), [B.id]);
    expect(changed).toEqual(evalDoc(latest, FloatField));
    expect(changed.values.get(t.id)).not.toEqual(v);
    expect(evalDoc(b.doc, RationalField).values.get(t.id)?.kind).toBe('inexact');
    expect(f.values.get(D.id)).toMatchObject({ x: 1.5, y: 0 });
  });
  it('supports an independent carrier, a reusable fit and a point on the trace', () => {
    const b = new Builder();
    const O = b.point('O', 1, 1),
      P = b.point('P', 5, 1);
    const c = b.call('c', 'circle', O, num(4));
    const X = b.call('X', 'midpoint', O, P);
    const t = b.call('t', 'trace', X, P, c),
      fit = b.call('k', 'trace_fit', t);
    const Z = b.call('Z', 'on', t, num('1/4'));
    const v = evalDoc(b.doc, FloatField).values;
    const k = v.get(fit.id),
      z = v.get(Z.id);
    if (k?.kind !== 'circle' || z?.kind !== 'point')
      throw new Error('Expected a circle fit and a point on the trace.');
    expect(k.r2).toBeCloseTo(4, 6);
    expect(z.x).toBeCloseTo(1, 4);
    expect(z.y).toBeCloseTo(3, 4);
    expect(v.get(P.id)).toMatchObject({ x: 5, y: 1 });
  });
  it('refuses a carrier moved by its own driver, or a dependent driver', () => {
    const { b, A, B, D, X } = example();
    const bad = b.call('bad', 'trace', X, A, call('line', [A, B]));
    const bad2 = b.call('bad2', 'trace', D, X);
    const ev = evalDoc(b.doc, FloatField).values;
    const x = ev.get(bad.id),
      y = ev.get(bad2.id);
    if (x?.kind !== 'undefined' || y?.kind !== 'undefined')
      throw new Error('Expected two refusals.');
    expect(x.reason).toMatch(/depends|independent/u);
    expect(y.reason).toMatch(/glider|free point/u);
  });
  it('skips an undefined current target and leaves an actual gap at a pole', () => {
    const b = new Builder(),
      A = b.point('A', -2, 0),
      B = b.point('B', 2, 0),
      O = b.point('O', 0, 0);
    const D = b.call('D', 'on', call('segment', [A, B]), num('1/2'));
    const X = b.call('X', 'point', call('div', [num(1), call('dist', [D, O])]), num(1));
    const t = b.call('t', 'trace', X, D),
      P = b.call('P', 'on', t, num('1/2'));
    const v = evalDoc(b.doc, FloatField).values;
    expect(v.get(X.id)?.kind).toBe('undefined');
    const loc = v.get(t.id);
    if (loc?.kind !== 'trace') throw new Error(JSON.stringify(loc));
    expect(loc.paths.length).toBeGreaterThan(1);
    expect(v.get(P.id)?.kind).toBe('undefined');
  });
  it('builds a line envelope and rejects a family of parallels', () => {
    const b = new Builder(),
      O = b.point('O', 0, 0),
      A = b.point('A', 3, 0);
    const c = b.call('c', 'circle', O, A),
      D = b.call('D', 'on', c, num(45));
    const l = b.call('l', 'tangent', D, c);
    const t = b.call('t', 'trace', l, D);
    const k = b.call('k', 'trace', b.call('g', 'parallel', D, call('line', [O, A])), D);
    const values = evalDoc(b.doc, FloatField).values;
    expect(values.get(t.id)).toMatchObject({
      kind: 'trace',
      envelope: true,
      fit: { kind: 'circle' },
    });
    expect(values.get(k.id)?.kind).toBe('undefined');
  });
});
