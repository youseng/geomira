import { expect, it } from 'vitest';
import { createRegistry } from '../../packages/kernel/src/registry';
import { readFigure } from '../discovery-benchmark/measure';
import { NINE_POINT } from '../../packages/discovery/src/lemmas';
import { catalogue, presentation, review, type Selection } from './review';
import { report, totals } from './report';

const registry = createRegistry();
const source = 'A=(1,0)\nB=(2,1)\nC=(2,0)\nM=midpoint(A,B)\n';
const figure = 'isl-2006-g1';
const selection: Selection = {
  figure,
  source: '2006 G1',
  page: 5,
  solution: '1',
  step: 'In this synthetic fixture the two lengths agree.',
  claim: 'length(A,M,M,B,1)',
  limit: null,
};

it('requires exactly one citation per drawing, including missing expressions', () => {
  const check = (rows: unknown) => catalogue(rows, [figure]);
  expect(check([selection])).toEqual([selection]);
  expect(() => check([selection, selection])).toThrow();
  expect(() => check([])).toThrow();
  expect(() => check([null])).toThrow();
  expect(() => check([{ ...selection, claim: null }])).toThrow();
  expect(() => check([{ ...selection, page: 0 }])).toThrow();
  expect(() => check([{ ...selection, figure: 'isl-1990-g99' }])).toThrow();
});

it('evaluates intermediate steps even without a saved claim and counts hidden ones as misses', () => {
  expect(readFigure(source, registry).goals).toHaveLength(0);
  const row = review(source, selection, registry);
  expect(row.reference).toMatchObject({ value: 'true', tier: 5 });
  expect(totals([row])).toMatchObject({ eligible: 1, hits: 0, hidden: 1, checked: 1 });
  expect(row.presentation).toEqual([]);
  expect(row.packet).toEqual({ figure, source, units: [] });
  expect(report([row])).toContain('2006 G1');
});

it('keeps a coincidental step in the denominator, separate from a failed finding', () => {
  const row = review(source, { ...selection, claim: 'length(A,C,B,C,1)' }, registry);
  expect(row.reference?.diagnostic).toContain('false on draw');
  expect(totals([row])).toMatchObject({ eligible: 1, checked: 0, hits: 0, failures: 0 });
  const wrong = review(source, { ...selection, claim: 'collinear(A,C,B)' }, registry);
  expect(wrong.reference?.value).toBe('false');
  expect(totals([wrong])).toMatchObject({ eligible: 1, checked: 0, failures: 0 });
});

it('rejects a duplicate goal in reverse order or a broken reference', () => {
  const goal = source + 'claim length(B,M,A,M,1)\n';
  expect(() => review(goal, selection, registry)).toThrow(/duplicate/u);
  expect(() => review(source, { ...selection, claim: 'on(M,l)' }, registry)).toThrow();
});

it('reports both missing expressions and unsearched literals', () => {
  const a = review(source, { ...selection, claim: null, limit: 'Inequality' }, registry);
  const b = review(source, { ...selection, claim: 'length(A,B,C,M,3)' }, registry);
  expect(totals([a, b])).toMatchObject({ eligible: 0, absent: 1, excluded: 1 });
  expect(report([a, b])).toContain('Inequality');
  expect(report([a, b])).toContain('searched literals');
});

it('keeps an unstable saved goal distinct from a checked solution step', () => {
  const row = review(source + 'claim length(A,C,B,C,1)\n', selection, registry);
  expect(row.goals).toHaveLength(1);
  expect(row.goals[0]?.diagnostic).toContain('false on draw');
  expect(row.reference?.diagnostic).toBeUndefined();
  expect(totals([row])).toMatchObject({ eligible: 1, checked: 1, failures: 0 });
  expect(report([row])).toContain('Saved goals');
});

it('keeps tier, short titles and collapsed placements out of the review packet', () => {
  expect(presentation({ carrierKnown: true })).toEqual({
    tier: 1,
    placement: true,
    configuration: false,
    focusLinks: null,
  });
  expect(presentation({ tier: 2, focusLinks: [1], tag: NINE_POINT, carrierKnown: true })).toEqual({
    tier: 2,
    placement: false,
    configuration: true,
    focusLinks: [1],
  });
});
