import { describe, expect, it } from 'vitest';
import { evalClaim } from '../../packages/claims/src/eval-claim';
import { claimKindRegistry } from '../../packages/claims/src/kind-registry';
import { makeCandidate } from '../../packages/discovery/src/candidates';
import { asFact } from '../../packages/discovery/src/confirm';
import type { Fact } from '../../packages/discovery/src/types';
import { createRegistry } from '../../packages/kernel/src/registry';
import { ONE } from '../../packages/num/src/rational';
import { audit } from './audit';
import { exclusion, matcher } from './match';
import { readFigure, run } from './measure';
import { median, p90 } from './report';

const registry = createRegistry();
const kinds = claimKindRegistry();
const points = 'A=(1,0)\nB=(2,1)\nC=(4,5)\nD=(3,2)\nE=(6,2)\nF=(2,7)\n';

function figure(text: string) {
  const input = readFigure(text, registry);
  const goal = input.goals[0];
  if (goal === undefined) throw new Error('Missing test goal');
  const { doc } = input;
  const fact = (name: string, ...names: string[]): Fact => {
    const spec = kinds.get(name);
    if (spec === undefined) throw new Error(name);
    const args = names.map((s) => {
      const o = doc.objects.find((obj) => obj.name === s);
      if (o === undefined) throw new Error(s);
      return { id: o.id };
    });
    return asFact(makeCandidate(spec, name === 'length' ? [...args, { lit: ONE }] : args));
  };
  return { doc, goal, fact, ...matcher(doc, registry, kinds, goal) };
}

describe('Discovery benchmark protocol', () => {
  it('strips statements, metadata, goals and prose from the job', () => {
    const { doc } = figure(
      `@version 2\n@writeup "Hidden"\n@title "Title"\n# note\n${points}claim collinear(A,B,C)`,
    );
    expect(doc.claims).toEqual([]);
    expect(doc.meta).toEqual({});
    expect(doc).not.toHaveProperty('writeUp');
  });

  it('scores groups by membership and uses only searched arities and literals', () => {
    const { fact, goal, matches } = figure(points + 'claim concyclic(A,B,C,D)');
    expect(exclusion(goal, kinds)).toBeUndefined();
    expect(matches(fact('concyclic', 'A', 'C', 'D', 'E', 'B'))).toBe(true);
    expect(matches(fact('concyclic', 'A', 'C', 'D', 'E'))).toBe(false);
    for (const claim of ['concyclic(A,B,C,D,E)', 'length(A,B,C,D,3)', 'similar(A,B,C,D,E,F)']) {
      expect(exclusion(figure(points + 'claim ' + claim).goal, kinds)).toBeDefined();
    }
  });

  it('counts inline terms, using registry symmetries to match named objects', () => {
    const { fact, goal, matches } = figure(points + 'l=line(B,A)\nclaim on(C,line(A,B))');
    expect(exclusion(goal, kinds)).toBeUndefined();
    expect(matches(fact('on', 'C', 'l'))).toBe(true);
    expect(matches(fact('on', 'B', 'l'))).toBe(false);
  });

  it('finds non-star pairs of a displayed class and rejects other nodes', () => {
    const { fact, unit } = figure(points + 'claim length(D,C,E,F,1)');
    const a = fact('length', 'A', 'B', 'C', 'D');
    const b = fact('length', 'A', 'B', 'F', 'E');
    expect(unit({ ...a, chain: [a, b] })).toBe(true);
    expect(unit({ ...a, chain: [a, fact('length', 'A', 'B', 'A', 'F')] })).toBe(false);
  });

  it('checks the samples independently of the displayed verdict', () => {
    const { fact, doc } = figure(
      'A=(0,0)\nB=(1,0)\nC=(0,1)\nM=midpoint(A,B)\nclaim length(A,B,A,C,1)',
    );
    expect(audit(doc, registry, fact('length', 'A', 'B', 'A', 'C'), 1)).toContain('false on draw');
    expect(audit(doc, registry, fact('length', 'A', 'M', 'B', 'M'), 2)).toBeUndefined();
  });

  it('uses the median and nearest-rank p90, including zero above', () => {
    const xs = [0, 1, 3, 1, 2, 0, 0, 4, 21, 9];
    expect(median(xs)).toBe(1.5);
    expect(p90(xs)).toBe(9);
    expect(median([])).toBeUndefined();
    expect(p90([])).toBeUndefined();
  });
});

it('ADR-0065 • unequal tiny concentric radii with a distant free point are never reported equal', () => {
  const { doc, goal, matches, unit } = figure(
    'O=(0,0)\nF=(1000,0)\nc=circle(O,0.01)\nd=circle(O,0.02)\nA=on(c,0)\nB=on(d,0)\nclaim length(O,A,O,B,1)',
  );
  expect(evalClaim({ ...doc, claims: [goal] }, goal.id, registry).value).toBe('false');
  const { result: r } = run(doc, registry);
  expect(r.kinds.find((k) => k.kind === 'length')?.checked).toBeGreaterThan(0);
  expect(r.facts.some(unit)).toBe(false);
  expect(r.construction.shown.some(matches)).toBe(false);
  expect(r.construction.remaining?.some(matches) ?? false).toBe(false);
  for (const f of r.facts) expect(f.consequences?.shown.some(matches) ?? false).toBe(false);
});
