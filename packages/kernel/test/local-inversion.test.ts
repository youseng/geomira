import { FloatField } from '@geomira/num/float-field';
import { expect, it } from 'vitest';
import { Builder, evalDoc, valueOf } from './helpers/doc';

it('keeps inversion_swap defined when a distant point would overwhelm a nonzero power', () => {
  const b = new Builder();
  const o = b.point('O', 0, 0);
  const a = b.point('A', -1, 0);
  const p = b.point('P', 2, 0);
  b.call('m', 'inversion_swap', o, a, p);
  const c = b.call('c', 'diameter_circle', a, p);
  const k = b.call('k', 'power', o, c);
  b.call('direct', 'inversion', o, k);
  b.call('bad', 'inversion_swap', a, a, p);
  const read = (name: string) => valueOf(b.doc, evalDoc(b.doc, FloatField), name);
  const before = read('m');
  expect(before.kind).toBe('transform');
  b.point('U', 100000, 0);
  expect(read('m')).toEqual(before);
  expect(read('direct')).toEqual(before);
  expect(read('bad')).toEqual({ kind: 'undefined', reason: 'inversion: the power k is 0' });
});
