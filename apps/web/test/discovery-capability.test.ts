/** ADR-0111. Internal builds retain the full typed protocol, including optional defaults. */
import { expect, it } from 'vitest';
import { parse } from '@geomira/lang/parse';
import { canDiscover, canTest, isToWorker } from '../src/worker/protocol';
import { registry } from './helpers';

const doc = parse('A=(0,0)\nB=(1,1)\nclaim equal(A,B)\n', registry).doc;
const claim = doc.claims[0]?.id ?? 0;
const job = { doc, claim, seed: 1, regime: 'local' };

it('accepts the default sample count only for internal branch diagnosis', () => {
  expect(canDiscover({ kind: 'branchFix', ...job })).toBe(true);
  expect(canTest({ kind: 'testClaim', ...job })).toBe(false);
  for (const n of [0, -1, 1.5, NaN, Infinity, '1']) {
    expect(canDiscover({ kind: 'branchFix', ...job, n })).toBe(false);
    expect(canTest({ kind: 'testClaim', ...job, n })).toBe(false);
  }
  expect(canDiscover({ kind: 'branchFix', ...job, n: 40 })).toBe(true);
  expect(canTest({ kind: 'testClaim', ...job, n: 40 })).toBe(true);
});

it('rejects jobs hidden in controls and non-positive or fractional identifiers', () => {
  for (const type of ['stop', 'cancel']) {
    expect(isToWorker({ type, id: 1, job: { kind: 'find', doc, seed: 1 } })).toBe(false);
    for (const id of [0, -1, 1.5, Infinity, NaN, null, '1'])
      expect(isToWorker({ type, id })).toBe(false);
    expect(isToWorker({ type, id: 1 })).toBe(true);
  }
});
