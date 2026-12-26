import type { Field } from '@geomira/num/field';
import { FloatField } from '@geomira/num/float-field';
import { RationalField } from '@geomira/num/rational-field';
import { expect, it } from 'vitest';
import { claimKind } from '../src/kinds';
import { exactTruth, lit, pt, type Xy } from './helpers/values';

function kind() {
  const k = claimKind('angle_linear');
  if (!k) throw new Error('Missing angle_linear');
  return k;
}

// With the two rays pointing left and up, the angles are 135° and 90°.
function args<T>(F: Field<T>, slope = '1/2', offset = 90, end: Xy = [-1, 1]) {
  const o = pt(F, [0, 0]),
    e = pt(F, [1, 0]);
  return [e, o, pt(F, end), e, o, pt(F, [0, 1]), lit(F, slope), lit(F, offset)];
}
const ctx = { scale: 1 };

it('checks the ordinary degrees over Q when available, including the two ends', () => {
  const k = kind(),
    Q = RationalField;
  expect(k.polynomial).toBe(false);
  expect(exactTruth(Q, k, args(Q))).toBe('true');
  expect(exactTruth(Q, k, args(Q, '1/2', 270))).toBe('false');
  expect(exactTruth(Q, k, args(Q, '-1', 90, [1, 0]))).toBe('true');
  expect(exactTruth(Q, k, args(Q, '1', 90, [-1, 0]))).toBe('true');
  expect(exactTruth(Q, k, args(Q, '1/2', 90, [0, 0]))).toBe('degenerate');
  expect(k.algebra(Q, args(Q, '1/2', 90, [-2, 1]), ctx)).toMatchObject({ kind: 'inexact' });
});

it('has an unwrapped residual and refuses a missing or zero angle factor', () => {
  const k = kind(),
    F = FloatField;
  expect(k.residual(args(F), ctx)).toBeCloseTo(0);
  expect(k.residual(args(F, '1/2', 270), ctx)).toBeCloseTo(Math.PI);
  expect(k.residual(args(F, '1/2', 450), ctx)).toBeCloseTo(2 * Math.PI);
  expect(k.algebra(F, args(F, '0'), ctx)).toMatchObject({ kind: 'undefined' });
  expect(k.algebra(F, [], ctx)).toMatchObject({ kind: 'undefined' });
  expect(k.residual([], ctx)).toBe(Infinity);
});
