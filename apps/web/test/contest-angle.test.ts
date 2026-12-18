/** A fixed ordinary angle in an example has the same meaning after reflection or a save. */
import { expect, it } from 'vitest';
import { parsePortable, printPortable } from '@geomira/lang/portable';
import { printShort } from '@geomira/lang/print-short';
import { printClaim } from '@geomira/lang/print-claim';
import { currentClaims } from '../src/claim-current';
import { figureOf } from '../src/figure';
import { registry } from './helpers';

function build(point: string, relation: string) {
  const text = ['@version 1', 'A = (1, 0)', 'B = (0, 0)', 'C = ' + point, 'claim ' + relation];
  return parsePortable(text.join('\n'), registry);
}
it.each([
  ['rotate(A, B, 120)', '120°', 'true'],
  ['rotate(A, B, -120)', '120', 'true'],
  ['rotate(A, B, 60)', '120°', 'false'],
  ['(2, 0)', '0°', 'true'],
  ['(2, 0)', '180°', 'false'],
  ['(-1, 0)', '180°', 'true'],
  ['(-1, 0)', '0°', 'false'],
  ['(0, 0)', '90°', 'undefined'],
  ['(1, 1)', '45.0°', 'true'],
  ['rotate(A, B, 35/2)', '35/2°', 'true'],
] as const)('checks C = %s against %s before and after reload', (point, degrees, result) => {
  const parsed = build(point, '∠ABC = ' + degrees);
  expect(parsed.diagnostics).toEqual([]);
  const { doc } = parsed;
  expect(doc.claims).toHaveLength(1);
  for (const source of [printPortable(doc), printShort(doc, registry)]) {
    const reopened = parsePortable(source, registry);
    expect(reopened.diagnostics).toEqual([]);
    expect(printPortable(reopened.doc)).toBe(printPortable(doc));
    const [verdict] = currentClaims(reopened.doc, registry).values();
    expect(verdict?.value).toBe(result);
  }
});

it('shows a single ordinary angle and a single mark in the calculator', () => {
  const { doc, diagnostics } = build('rotate(A, B, 120)', 'angle(A, B, C) = 120°');
  expect(diagnostics).toEqual([]);
  const claim = doc.claims[0];
  if (!claim) throw new Error('Missing angle claim');
  expect(printClaim(doc, claim.kind, claim.args)).toBe('∠ABC = 120°');
  expect(printShort(doc, registry)).toContain('claim ∠ABC = 120°');
  expect(
    figureOf(doc, registry).scene.claimMarks?.filter((m) => m.shape.kind === 'angle_mark'),
  ).toHaveLength(1);
});

it('retains number spellings in an existing sum and accepts a bare degree value', () => {
  expect(build('(1, 1)', '∠ABC = 3').diagnostics).toEqual([]);
  for (const relation of [
    '∠ABC + ∠ABC = 90.00',
    '∠ABC + ∠ABC = 900/10',
    '∠(rotate(A, B, 1.0), B, C) + ∠(rotate(A, B, 1.00), B, C) = 88',
  ]) {
    const { doc, diagnostics } = build('(1, 1)', relation);
    expect(diagnostics).toEqual([]);
    const source = printPortable(doc);
    expect(source).toContain('claim ' + relation);
    expect(parsePortable(source, registry).doc.claims).toEqual(doc.claims);
  }
});

it('keeps a sum of two distinct angles and rejects invalid degree literals', () => {
  expect(printPortable(build('(1,1)', '∠ABC + ∠BAC = 90°').doc)).toContain('∠ABC + ∠BAC = 90°');
  for (const bad of ['1/0', '1e2', '∠ABD']) {
    expect(build('(1,1)', '∠ABC = ' + bad).diagnostics.length).toBeGreaterThan(0);
  }
});
