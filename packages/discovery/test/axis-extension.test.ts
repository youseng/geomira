/** ADR-0221. Complete a perpendicular bisector from two previously established marks. */
import { expect, it } from 'vitest';
import { evalClaim } from '@geomira/claims/eval-claim';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { createRng } from '@geomira/num/rng';
import { Figure, REGISTRY } from '../../claims/test/helpers/build';
import { termArgs } from '../src/closure';
import { withFact } from '../src/confirm';
import { knowledgeSteps } from '../src/derive';
import { Symmetry } from '../src/symmetry-witness';
import { drain } from '../src/ticking';
import { statement } from './configuration-library-helpers';

const kinds = claimKindRegistry();

function configuration(x: number, y: number, s: number, off = 0, second = 5) {
  const f = new Figure()
    .point('A', x - 3 * s, y - 4 * s)
    .point('B', x + 3 * s, y + 4 * s)
    .point('O', x + 4 * s, y - 3 * s)
    .point('R', x + 4 * second * s, y - 3 * second * s)
    .point('P', x - 8 * s + off, y + 6 * s);
  const goals = [
    statement(f, ['length', 'O', 'A', 'B', 'O', 1]),
    statement(f, ['length', 'A', 'R', 'R', 'B', 1]),
    statement(f, ['collinear', 'O', 'P', 'R']),
  ];
  const target = statement(f, ['length', 'P', 'B', 'A', 'P', 1]);
  const verify = (data: typeof target) => {
    const w = withFact(f.doc, data);
    return evalClaim(w.doc, w.id, REGISTRY);
  };
  const use = (extra = goals) => {
    const k = drain(knowledgeSteps(f.doc, REGISTRY, kinds, { extra }));
    const s = new Symmetry(k.closure);
    return { k, s, route: s.equalLengths(termArgs(target.args), target.key) };
  };
  return { f, goals, target, verify, use };
}

it('takes the equal distances along the line with all three premises, in either orientation', () => {
  const rng = createRng(92341);
  for (let i = 0; i < 48; i++) {
    const scale = (i % 2 === 1 ? 1 : -1) * (1 + rng.nextInt(12));
    const { goals, target, verify, use } = configuration(rng.nextInt(30), rng.nextInt(30), scale);
    for (const goal of [...goals, target])
      expect(verify(goal)).toEqual({ value: 'true', rung: 'exact over Q' });
    const { k, route } = use();
    expect(route).toBeDefined();
    const d = k.explain(target);
    expect(d?.parents.slice().sort()).toEqual(goals.map((a) => a.key).sort());
    expect(d?.cost).toBeLessThan(5);
  }
});

it('requires each incidence, both equalities, distinct marks, and a unit scale', () => {
  const { f, goals, use } = configuration(4, 7, 1);
  for (let i = 0; i < goals.length; i++)
    expect(use(goals.filter((_, j) => i !== j)).route).toBeUndefined();
  const wrong = statement(f, ['length', 'P', 'B', 'A', 'P', 2]);
  expect(use().s.equalLengths(termArgs(wrong.args), wrong.key)).toBeUndefined();
  expect(configuration(3, -7, 2, 0, 1).use().route).toBeUndefined();
  const shifted = configuration(0, 0, 1, 1);
  expect(shifted.verify(shifted.target).value).toBe('false');
  expect(shifted.use(shifted.goals.slice(0, 2)).route).toBeUndefined();
});
