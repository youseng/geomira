import { describe, expect, it } from 'vitest';
import { evalContextFor } from '@geomira/kernel/context';
import type { Document } from '@geomira/kernel/document';
import { evaluate } from '@geomira/kernel/evaluate';
import { call, ref, type Expr } from '@geomira/kernel/expr';
import { pointOf, undef, type Value } from '@geomira/kernel/value';
import { FloatField } from '@geomira/num/float-field';
import { ONE } from '@geomira/num/rational';
import { bandThreshold } from '@geomira/num/tolerance';
import { c, Figure, n, REGISTRY } from '../../claims/test/helpers/build';
import { AffineIncidence } from '../src/affine';

function goal(f: Figure, kind: string, ...names: string[]) {
  return { kind, key: kind + names.join('/'), args: names.map((name) => ({ id: f.id(name) })) };
}

function setup(doc: Document) {
  const r = evalContextFor(doc);
  if (!r.ok) throw new Error(r.reason);
  const values = evaluate(doc, REGISTRY, FloatField, r.ctx).values;
  const band = bandThreshold('length', r.ctx);
  return { values, band, k: new AffineIncidence(doc, values, band) };
}

function base() {
  return new Figure()
    .point('A', 0, 0)
    .point('B', 4, 0)
    .point('C', 0, 6)
    .def('l', 'line', 'A', 'B')
    .def('M', 'midpoint', 'A', 'B')
    .def('N', 'midpoint', 'A', 'C')
    .def('D', 'translate', 'B', 'A', 'C')
    .def('R', 'midpoint', 'B', 'C')
    .def('S', 'reflect', 'A', 'R')
    .def('m', 'line', 'C', 'D');
}

describe('affine incidence guards', () => {
  it('never reads weights from numerical coincidences, names or a special placement', () => {
    for (const delta of [0, 1e-12]) {
      const f = base()
        .point('G', 2, delta)
        .point('H', 4, 6 + delta)
        .def('h', 'line', 'C', 'H')
        .def('I', 'divide', 'A', 'B', n('1/2'))
        .def('J', 'reflect', 'C', 'l')
        .def('K', 'reflect', 'C', 'A')
        .def('L', 'midpoint', c('point', n(0), n(0)), 'B')
        .def('p', 'parallel', 'C', 'l');
      const { k } = setup(f.doc);
      for (const x of [
        goal(f, 'equal', 'M', 'G'),
        goal(f, 'equal', 'M', 'I'),
        goal(f, 'equal', 'M', 'L'),
        goal(f, 'equal', 'J', 'K'),
        goal(f, 'on', 'I', 'l'),
        goal(f, 'on', 'G', 'l'),
        goal(f, 'on', 'D', 'p'),
        goal(f, 'collinear', 'G', 'A', 'B'),
        goal(f, 'parallel', 'l', 'h'),
      ])
        expect(k.explain(x)).toBeUndefined();
    }
  });

  it('uses other finite named points as independent symbols', () => {
    const f = base()
      .def('O', 'circumcenter', 'A', 'B', 'C')
      .def('E', 'midpoint', 'A', 'O')
      .def('F', 'midpoint', 'O', 'C');
    const { k } = setup(f.doc);
    expect(k.explain(goal(f, 'collinear', 'E', 'O', 'A'))?.cost).toBe(1);
    // The right triangle places O at R. This rule knows neither that theorem nor the right angle.
    expect(k.explain(goal(f, 'equal', 'O', 'R'))).toBeUndefined();
    expect(k.explain(goal(f, 'collinear', 'E', 'R', 'A'))).toBeUndefined();
  });

  it('requires finite, distinct point arguments, full joins, proper arities and supported kinds', () => {
    const f = base()
      .def('s', 'segment', 'A', 'B')
      .def('r', 'ray', 'A', 'B')
      .def('t', 'ray', 'B', 'M')
      .def('X', 'reflect', 'A', 'B')
      .def('v', 'line', 'M', 'A')
      .def('i', 'intersect', 'l', 'm')
      .def('w', 'line', 'A', 'i')
      .def('u', 'line', 'S', 'D')
      .def('Z', 'midpoint', 'A', 'A');
    const { k } = setup(f.doc);
    for (const x of [
      goal(f, 'on', 'M', 's'),
      goal(f, 'on', 'M', 'r'),
      goal(f, 'on', 'X', 't'),
      goal(f, 'on', 'M', 'w'),
      goal(f, 'on', 'M', 'u'),
      goal(f, 'on', 'A', 'l'),
      goal(f, 'parallel', 's', 'm'),
      goal(f, 'parallel', 'l', 'v'),
      goal(f, 'parallel', 'm', 'm'),
      goal(f, 'parallel', 'l', 'm', 'A'),
      goal(f, 'equal', 'A', 'A'),
      goal(f, 'equal', 'Z', 'A'),
      goal(f, 'equal', 'm', 'l'),
      goal(f, 'equal', 'D', 'S', 'M'),
      goal(f, 'equal', 'M'),
      goal(f, 'collinear', 'A', 'D', 'S'),
      goal(f, 'collinear', 'A', 'A', 'B'),
      goal(f, 'collinear', 'A', 'B', 'M', 'M'),
      goal(f, 'perpendicular', 'M', 'l'),
      goal(f, 'collinear', 'M', 'l', 'A'),
      goal(f, 'collinear', 'A', 'B'),
      goal(f, 'on', 'l', 'M'),
      goal(f, 'on', 'M', 'A'),
      goal(f, 'on', 'M', 'l', 'B'),
      goal(f, 'length', 'A', 'M', 'M', 'B'),
      goal(f, 'concyclic', 'A', 'B', 'C', 'D'),
      goal(f, 'unknown'),
      { kind: 'on', args: [{ id: f.id('M') }, { lit: ONE }], key: 'literal' },
    ])
      expect(k.explain(x)).toBeUndefined();
  });

  it('refuses coincidences and ambiguous separation at figure scale', () => {
    for (const h of [0, 1e-6]) {
      const f = new Figure()
        .point('A', 0, 0)
        .point('B', 5, 0)
        .point('C', 3, h)
        .point('F', 1000, 0)
        .point('E', 0, h)
        .def('G', 'centroid', 'A', 'B', 'C')
        .def('H', 'centroid', 'B', 'A', 'C')
        .def('M', 'midpoint', 'A', 'E')
        .def('N', 'midpoint', 'E', 'A')
        .def('D', 'translate', 'B', 'A', 'C')
        .def('P', 'reflect', 'E', 'A')
        .def('Q', 'translate', 'B', 'A', 'E')
        .def('l', 'line', 'A', 'B')
        .def('m', 'line', 'C', 'D')
        .def('g', 'line', 'A', 'E');
      const { k } = setup(f.doc);
      for (const x of [
        goal(f, 'equal', 'G', 'H'),
        goal(f, 'equal', 'M', 'N'),
        goal(f, 'collinear', 'A', 'M', 'E'),
        goal(f, 'collinear', 'A', 'P', 'E'),
        goal(f, 'parallel', 'l', 'm'),
        goal(f, 'on', 'M', 'g'),
      ])
        expect(k.explain(x)).toBeUndefined();
    }
  });

  it('requires three full, pairwise transversal joins with a common formal point', () => {
    const f = base()
      .point('X', 2, 3)
      .def('a', 'line', 'A', 'R')
      .def('b', 'line', 'B', 'N')
      .def('c', 'line', 'C', 'M')
      .def('d', 'line', 'A', 'X')
      .def('p', 'line', 'R', 'A')
      .def('s', 'segment', 'C', 'M');
    const { k } = setup(f.doc);
    expect(k.explain(goal(f, 'concurrent', 'a', 'b', 'c'))).toBeDefined();
    for (const ids of [
      ['a', 'b'],
      ['a', 'b', 'c', 'l'],
      ['a', 'b', 'C'],
      ['a', 'b', 's'],
      ['l', 'm', 'b'],
      ['a', 'b', 'a'],
      ['a', 'b', 'p'],
      // X coincides with R only in this drawing. Try it in every pivot position.
      ['d', 'b', 'c'],
      ['b', 'd', 'c'],
      ['b', 'c', 'd'],
    ])
      expect(k.explain(goal(f, 'concurrent', ...ids))).toBeUndefined();
  });

  it('declines three nearly parallel medians', () => {
    for (const h of [0, 1e-8]) {
      const f = new Figure()
        .point('A', 0, 0)
        .point('B', 7, 0)
        .point('C', 1, h)
        .def('M', 'midpoint', 'A', 'B')
        .def('N', 'midpoint', 'A', 'C')
        .def('P', 'midpoint', 'B', 'C')
        .def('a', 'line', 'A', 'P')
        .def('b', 'line', 'B', 'N')
        .def('c', 'line', 'C', 'M');
      expect(setup(f.doc).k.explain(goal(f, 'concurrent', 'a', 'b', 'c'))).toBeUndefined();
    }
  });

  it('rejects missing or invalid values and invalid bands even with matching formulas', () => {
    const f = base();
    const x = goal(f, 'on', 'M', 'l');
    const { values, band, k } = setup(f.doc);
    expect(k.explain(x)).toBeDefined();
    const l = values.get(f.id('l'));
    if (l?.kind !== 'line') throw new Error('Expected line');
    const corrupt = (name: string, value?: Value<number>) => {
      const v = new Map(values);
      if (value === undefined) v.delete(f.id(name));
      else v.set(f.id(name), value);
      expect(new AffineIncidence(f.doc, v, band).explain(x)).toBeUndefined();
    };
    for (const name of ['l', 'A', 'B', 'M']) {
      corrupt(name);
      corrupt(name, undef('Unavailable'));
      corrupt(name, { kind: 'inexact', reason: 'No value' });
    }
    corrupt('l', { ...l, d: { x: 0, y: 0 } });
    corrupt('l', { ...l, d: { x: 0, y: 1 } });
    corrupt('l', { ...l, p: { x: 0, y: 1 } });
    corrupt('l', { ...l, outside: true });
    corrupt('l', { ...l, lo: 0 });
    corrupt('l', { ...l, hi: 1 });
    corrupt('A', { kind: 'ideal_point', d: { x: 1, y: 0 }, chiral: false });
    corrupt('A', pointOf(NaN, 0));
    corrupt('B', pointOf(4, Infinity));
    corrupt('M', pointOf(2, 2));
    for (const b of [0, -1, Infinity, NaN, 10]) {
      expect(new AffineIncidence(f.doc, values, b).explain(x)).toBeUndefined();
    }
  });

  it('declines positions whose resolution exceeds the figure band', () => {
    const x = 2 ** 50;
    const f = new Figure()
      .point('A', x, 0)
      .point('B', x + 4, 0)
      .def('M', 'midpoint', 'A', 'B')
      .def('l', 'line', 'A', 'B');
    const { k, values } = setup(f.doc);
    expect(values.get(f.id('M'))).toEqual(pointOf(x + 2, 0));
    expect(k.explain(goal(f, 'on', 'M', 'l'))).toBeUndefined();
  });

  it('ignores aliases and refuses selector-bearing or malformed definitions', () => {
    const f = base();
    const { values, band } = setup(f.doc);
    const m = f.id('M');
    const args = [ref(f.id('A')), ref(f.id('B'))];
    for (const def of [
      ref(f.id('A')),
      call('midpoint', args, [{ kind: 'along', sign: 1 }]),
      call('midpoint', [...args, ref(f.id('C'))]),
    ]) {
      const doc = { ...f.doc, objects: f.doc.objects.map((o) => (o.id === m ? { ...o, def } : o)) };
      const k = new AffineIncidence(doc, values, band);
      expect(k.explain(goal(f, 'on', 'M', 'l'))).toBeUndefined();
    }
  });

  it('limits the whole replay and does not traverse a deeply nested expression', () => {
    const f = base();
    for (let i = 1; i <= 32; i++) {
      f.def('P' + String(i), 'translate', i === 1 ? 'D' : 'P' + String(i - 1), 'A', 'B');
    }
    const { k, values, band } = setup(f.doc);
    expect(k.explain(goal(f, 'on', 'P10', 'm'))?.steps).toHaveLength(16);
    expect(k.explain(goal(f, 'on', 'P11', 'm'))).toBeUndefined();
    expect(k.explain(goal(f, 'on', 'P32', 'm'))).toBeUndefined();
    const many = Array.from({ length: 32 }, (_, i) => 'P' + String(i + 1));
    expect(k.explain(goal(f, 'collinear', ...many))).toBeUndefined();
    let deep: Expr = ref(f.id('A'));
    for (let i = 0; i < 10000; i++) deep = call('midpoint', [deep, ref(f.id('B'))]);
    const mid = f.id('M');
    const doc = {
      ...f.doc,
      objects: f.doc.objects.map((o) => (o.id === mid ? { ...o, def: deep } : o)),
    };
    expect(new AffineIncidence(doc, values, band).explain(goal(f, 'on', 'M', 'l'))).toBeUndefined();
  });
});
