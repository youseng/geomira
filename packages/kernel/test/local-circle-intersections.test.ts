import { BAND } from '@geomira/num/tolerance';
import { FloatField } from '@geomira/num/float-field';
import { expect, it } from 'vitest';
import { call } from '../src/expr';
import { Builder, evalDoc, num, valueOf } from './helpers/doc';

it('keeps circles apart when a hidden point greatly expands the drawing', () => {
  const b = new Builder();
  const a = b.call('a', 'circle', b.point('A', 0, 0), num(1));
  const c = b.call('c', 'circle', b.point('B', '2.5', 0), num(1));
  b.add('X', call('intersect', [a, c], [{ kind: 'orient', sign: 1 }]));
  const read = () => valueOf(b.doc, evalDoc(b.doc, FloatField), 'X');
  const expected = { kind: 'undefined', reason: 'no intersection: the circles are apart' };
  expect(read()).toEqual(expected);
  b.add('U', call('point', [num(10000000), num(0)]), { style: { hidden: true } });
  expect(read()).toEqual(expected);
});

it('keeps the original drawing band when a derived circle is much larger', () => {
  const b = new Builder();
  const origin = b.point('O', 0, 0);
  const radius = b.add('r', num(1000000));
  const c = b.call('c', 'circle', origin, radius);
  const y = b.call('y', 'add', radius, num('0.001'));
  const left = b.call('A', 'point', num(0), y);
  const right = b.call('B', 'point', num(1), y);
  const line = b.call('l', 'line', left, right);
  b.add('X', call('intersect', [line, c], [{ kind: 'along', sign: 1 }]));
  expect(valueOf(b.doc, evalDoc(b.doc, FloatField), 'X')).toEqual({
    kind: 'undefined',
    reason: 'no intersection: the line misses the circle',
  });
});

it('rejects intersections rounded off the curve after a large translation', () => {
  const b = new Builder();
  const x = 1000000000000;
  const c = b.call('c', 'circle', b.point('O', x, x), num(1));
  const d = b.call('d', 'circle', b.point('P', x + 1, x), num(1));
  const l = b.call('l', 'line', b.point('A', x - 2, x + 0.5), b.point('B', x + 2, x + 0.5));
  b.add('X', call('intersect', [c, l], [{ kind: 'along', sign: 1 }]));
  b.add('Y', call('intersect', [d, c], [{ kind: 'orient', sign: 1 }]));
  const ev = evalDoc(b.doc, FloatField);
  for (const name of ['X', 'Y']) {
    const v = valueOf(b.doc, ev, name);
    expect(v.kind).toBe('undefined');
    expect(v.kind === 'undefined' ? v.reason : '').toMatch(/ambiguous/u);
  }
});

it('checks both supports for other(P) and the standalone other tool', () => {
  for (const x of [0, 1000000000000]) {
    const b = new Builder();
    const a = b.point('A', x + 1, x);
    const p = b.point('P', x + 2, x + 3);
    const l = b.call('l', 'line', a, p);
    const d = b.call('d', 'circle', p, a);
    const c = b.call('c', 'circle', b.point('O', x, x), a);
    for (const [curve, name] of [
      [l, 'L'],
      [d, 'D'],
    ] as const) {
      b.call('Q_' + name, 'other', c, curve, a);
      b.add('R_' + name, call('intersect', [c, curve], [{ kind: 'other', p: a }]));
      const e = evalDoc(b.doc, FloatField);
      const q = valueOf(b.doc, e, 'Q_' + name);
      expect(valueOf(b.doc, e, 'R_' + name)).toEqual(q);
      if (x === 0) expect(q.kind).toBe('point');
      else
        expect(q).toEqual({
          kind: 'undefined',
          reason: 'ambiguous: the intersection cannot be located accurately on both curves',
        });
    }
  }
});

it('bisects the internal contact gap on both supports in either operand order', () => {
  const b = new Builder();
  const c = b.call('c', 'circle', b.point('O', 0, 0), num(5));
  const d = b.call('d', 'circle', b.point('K', 0, 1), num('4.0000001'));
  b.add('X', call('intersect', [c, d], [{ kind: 'orient', sign: -1 }]));
  b.add('Y', call('intersect', [d, c], [{ kind: 'orient', sign: 1 }]));
  const result = evalDoc(b.doc, FloatField);
  for (const name of ['X', 'Y']) {
    const v = valueOf(b.doc, result, name);
    if (v.kind !== 'point') throw new Error('Missing contact ' + name);
    expect(v.x).toBe(0);
    expect(v.y).toBeCloseTo(5.00000005, 13);
    expect(Math.abs(v.y - 5)).toBeLessThan(5 * BAND);
    expect(Math.abs(v.y - 1 - 4.0000001)).toBeLessThan(4.0000001 * BAND);
  }
});
