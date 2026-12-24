/** What a test of a claim hands back is a figure with its commands (ADR-0279). */
import { describe, expect, it } from 'vitest';
import { testClaim } from '@geomira/claims/job';
import { formatExpr } from '@geomira/kernel/selector';
import { APOLLONIUS, text, TRIANGLE } from './helpers/commands';
import { parseOk, registry } from './helpers/lang';

const figure = (claim: string) =>
  parseOk(text(APOLLONIUS, TRIANGLE, 'c = apollonius(A, B, 2)\nX = on(c, 1/3)\n', claim));

const run = (claim: string, regime: 'local' | 'global') => {
  const doc = figure(claim);
  const r = testClaim(
    { kind: 'testClaim', doc, claim: doc.claims[0]?.id ?? -1, regime, n: 40, seed: 7 },
    { registry },
  );
  if (r.kind !== 'verdict') throw new Error(JSON.stringify(r));
  return r.verdict;
};

describe('testing a claim on a command', () => {
  it('XA = 2·XB holds in every sample, near the figure and away from it', () => {
    expect(run('claim XA/XB = 2\n', 'local')).toMatchObject({ kind: 'holds' });
    expect(run('claim XA/XB = 2\n', 'global')).toMatchObject({ kind: 'holds-across' });
  });

  it('a counterexample still uses the command', () => {
    const v = run('claim collinear(X, B, C)\n', 'global');
    const doc = v.counterexample;
    if (doc === undefined) throw new Error(`no counterexample: ${v.kind}`);
    expect(doc.commands?.map((c) => c.name)).toEqual(['apollonius']);
    expect(doc.objects.map((o) => o.name)).toEqual(['A', 'B', 'C', 'c', 'X']);
    const c = doc.objects.find((o) => o.name === 'c');
    const name = (id: number) => doc.objects.find((o) => o.id === id)?.name;
    expect(c === undefined ? '' : formatExpr(c.def, name)).toBe('apollonius(A, B, 2)');
  });
});
