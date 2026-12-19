import { expect, it } from 'vitest';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { Figure, REGISTRY } from '../../claims/test/helpers/build';
import { buildClosure, type FactData } from '../src/closure';
import { knowledgeSteps } from '../src/derive';
import { drain } from '../src/ticking';
import { expand, step } from '../src/provenance';
import type { Derivation } from '../src/types';

const KINDS = claimKindRegistry();
const f = new Figure().point('A', 0, 0).point('B', 2, 0).point('C', 4, 0);
const target: FactData = {
  kind: 'collinear',
  args: ['A', 'B', 'C'].map((x) => ({ id: f.id(x) })),
};
const end = { rule: 'Read a displayed group', inputs: ['shown'], output: 'group' };
const valid: Derivation = { rule: 'library', parents: ['shown'], steps: [end], cost: 1 };

function given(derivation: Derivation) {
  return { extra: [{ ...target, derivation }] };
}

it('accepts a parent group with a different terminal key and real earlier inputs', () => {
  const d = {
    ...valid,
    steps: [end, { rule: 'Read the link', inputs: ['group'], output: 'link', coefficient: -1 }],
  };
  const k = drain(knowledgeSteps(f.doc, REGISTRY, KINDS, given(d)));
  expect(k.derives(target)).toBeDefined();
  const witness = k.explainCurrent(target);
  expect(witness?.steps.slice(0, 2)).toEqual(d.steps);
  expect(witness?.parents).toEqual(['shown']);
  expect(witness?.cost).toBe(1);
});

it('rejects unsafe charges or multiplicities and traces with missing or forward inputs', () => {
  const cases: Derivation[] = [
    ...[-1, 0.5, 2 ** 53].map((cost) => ({ ...valid, cost })),
    ...[0, -0.5, 2 ** 53].map((coefficient) => ({ ...valid, steps: [{ ...end, coefficient }] })),
    { ...valid, steps: [{ ...end, inputs: ['missing'] }] },
    { ...valid, steps: [{ ...end, inputs: ['group'] }] },
    { ...valid, steps: [{ ...end, inputs: ['group'], output: 'link' }, end] },
    { ...valid, steps: [end, end] },
    { ...valid, steps: Array.from({ length: 1025 }, (_, i) => ({ ...end, output: String(i) })) },
  ];
  for (const d of cases) {
    const k = drain(knowledgeSteps(f.doc, REGISTRY, KINDS, given(d)));
    expect.soft(k.derives(target)).toBeUndefined();
    expect.soft(k.explainCurrent(target)).toBeUndefined();
    expect.soft(buildClosure(f.doc, REGISTRY, KINDS, given(d)).isConstruction(target)).toBe(false);
  }
});

it('charges a repeated premise once even when retrieved as different witness objects', () => {
  const short = step('x', 'Short route');
  const long = step('x', 'Long route', [step('y', 'Earlier relation')]);
  const cached = step('z', 'Use one premise twice', [short, short]);
  expect(cached?.cost).toBe(2);
  for (const sources of [
    [short, long],
    [long, short],
    [short, step('x', 'Short route')],
  ]) {
    const root = step('z', 'Use one premise twice', sources);
    if (root === undefined) throw new Error('Expected a complete explanation');
    expect(root).toEqual(cached);
    expect(expand('incidence', root)?.steps.map((x) => x.output)).toEqual(['x', 'z']);
  }
});
