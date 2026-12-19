import { expect, it } from 'vitest';
import { evalClaim } from '@geomira/claims/eval-claim';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { createRng } from '@geomira/num/rng';
import { Figure, q } from '../../claims/test/helpers/build';
import { lawCount } from '../../claims/test/helpers/laws';
import type { FactData } from '../src/closure';
import { withFact } from '../src/confirm';
import { knowledgeSteps } from '../src/derive';
import { drain } from '../src/ticking';
import { ninePointFigure } from './figures';
import { REGISTRY } from './helpers';

const KINDS = claimKindRegistry();

function fact(f: Figure, kind: string, ...names: string[]): FactData {
  const args = names.map((p) => ({ id: f.id(p) }));
  return { kind, args: kind === 'length' ? [...args, { lit: q(1) }] : args };
}

function exact(f: Figure, target: FactData, value = 'true'): void {
  const claim = withFact(f.doc, target);
  expect(evalClaim(claim.doc, claim.id, REGISTRY)).toEqual({ value, rung: 'exact over Q' });
}

function knowledge(f: Figure, extra: FactData[]) {
  return drain(knowledgeSteps(f.doc, REGISTRY, KINDS, { extra }));
}

it('a common circle with both chord bisectors gives a harmonic division in each vertex order', () => {
  const f = ninePointFigure();
  const given = {
    ...fact(f, 'concyclic', 'M_a', 'M_b', 'M_c', 'D', 'E', 'F', 'K_a', 'K_b', 'K_c'),
    key: 'circle',
  };
  exact(f, given);
  const k = knowledge(f, [given]);
  for (const [x, y, m, p] of [
    ['D', 'E', 'M_c', 'K_c'],
    ['E', 'F', 'M_a', 'K_a'],
    ['F', 'D', 'M_b', 'K_b'],
  ] as const) {
    for (const z of [m, p]) expect(k.derives(fact(f, 'length', z, x, z, y))).toBe('incidence');
    const target = fact(f, 'harmonic', x, y, m, p);
    exact(f, target);
    expect(k.derives(target)).toBe('incidence');
    const d = k.explain(target);
    expect(d?.parents).toEqual(['circle']);
    expect(d?.steps.some((s) => s.rule.includes('diameter'))).toBe(true);
    expect(k.derives(fact(f, 'harmonic', m, p, y, x))).toBe('incidence');
    expect(k.derives(fact(f, 'harmonic', x, m, y, p))).toBeUndefined();
  }
});

function givens(f: Figure): FactData[] {
  return [
    { ...fact(f, 'concyclic', 'M', 'K', 'D', 'E'), key: 'circle' },
    { ...fact(f, 'length', 'M', 'D', 'M', 'E'), key: 'left' },
    { ...fact(f, 'length', 'K', 'D', 'K', 'E'), key: 'right' },
  ];
}

/** Oblique rational coordinates from multiplying (x,±y) by a nonzero complex number. */
function configuration(u: number, v: number, a: number, b: number): Figure {
  const x = u * u - v * v;
  const y = 2 * u * v;
  const r = u * u + v * v;
  return new Figure()
    .point('M', a * r, b * r)
    .point('K', -a * r, -b * r)
    .point('D', a * x - b * y, b * x + a * y)
    .point('E', a * x + b * y, b * x - a * y);
}

it('all premises and the harmonic consequence hold over Q on seeded proper circles', () => {
  const rng = createRng(107);
  for (let i = 0; i < lawCount(48); ++i) {
    const f = configuration(
      1 + rng.nextInt(12),
      1 + rng.nextInt(12),
      1 + rng.nextInt(5),
      rng.nextInt(7) - 3,
    );
    const extra = givens(f);
    const target = fact(f, 'harmonic', 'D', 'E', 'M', 'K');
    for (const item of [...extra, target]) exact(f, item);
    const k = knowledge(f, extra);
    expect(k.derives(target)).toBe('incidence');
    const d = k.explain(target);
    expect(d?.cost).toBe(1);
    expect([...(d?.parents ?? [])].sort()).toEqual(['circle', 'left', 'right']);
    expect(k.explain(fact(f, 'harmonic', 'D', 'K', 'M', 'E'))).toBeUndefined();
  }
});

it('needs all three premises and does not infer them from the drawing', () => {
  const f = configuration(2, 1, 1, 0);
  const target = fact(f, 'harmonic', 'D', 'E', 'M', 'K');
  const facts = givens(f);
  for (let i = 0; i < facts.length; ++i)
    expect(
      knowledge(
        f,
        facts.filter((_, j) => i !== j),
      ).explain(target),
    ).toBeUndefined();
  const g = new Figure().point('D', 0, 1).point('E', 0, -1).point('M', 2, 0).point('K', 3, 0);
  const wrong = fact(g, 'harmonic', 'D', 'E', 'M', 'K');
  exact(g, wrong, 'false');
  expect(knowledge(g, givens(g).slice(1)).derives(wrong)).toBeUndefined();
});

it('a repeated chord endpoint or diameter endpoint is degenerate', () => {
  const f = configuration(1, 0, 1, 0);
  const g = new Figure().point('D', 0, 1).point('E', 0, -1).point('M', 1, 0).point('K', 1, 0);
  for (const fig of [f, g]) {
    const k = knowledge(fig, givens(fig));
    const target = fact(fig, 'harmonic', 'D', 'E', 'M', 'K');
    expect(k.derives(target)).toBeUndefined();
    expect(k.explain(target)).toBeUndefined();
  }
});
