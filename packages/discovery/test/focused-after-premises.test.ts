/** ADR-0185. Headlines may omit a short consequence of a preceding card. */
import { expect, it } from 'vitest';
import { evalClaim } from '@geomira/claims/eval-claim';
import { createRng } from '@geomira/num/rng';
import { Figure, REGISTRY } from '../../claims/test/helpers/build';
import { withFact } from '../src/confirm';
import { rankFacts } from '../src/rank';
import { drain } from '../src/ticking';
import type { Fact, FoundFact } from '../src/types';
import { environment, statement } from './configuration-library-helpers';

function premise(f: Figure, fact: Fact): FoundFact {
  const w = withFact(f.doc, fact);
  expect(evalClaim(w.doc, w.id, REGISTRY)).toEqual({ value: 'true', rung: 'exact over Q' });
  return { ...fact, verdict: {} as FoundFact['verdict'], exact: true, rungs: 'exact over Q' };
}

function circle(x: number, y: number, scale: number, names: string[]) {
  const f = new Figure()
    .point('O', x, y)
    .point('X', x + 5 * scale, y)
    .point('P', x + 3 * scale, y + 4 * scale)
    .point('Q', x, y - 5 * scale)
    .point('R', x - 4 * scale, y - 3 * scale)
    .def('w', 'circle', 'O', 'X');
  const chain = names.map((p) => premise(f, statement(f, ['length', 'O', 'X', 'O', p, 1])));
  const [head] = chain;
  if (!head) throw Error('Empty class');
  const group = { ...head, key: 'class', chain };
  const on = (p: string) => premise(f, statement(f, ['on', p, 'w']));
  const e = environment(f, []);
  function rank(...rows: FoundFact[]) {
    const env = { ...e, order: new Map<number, number>(), values: e.screen.values };
    return drain(rankFacts(rows, env, e.knowledge));
  }
  return { group, on, rank };
}

it('keeps the full checked class and highlights only links still new after earlier incidences', () => {
  const rng = createRng(10852);
  const names = ['P', 'R', 'Q'];
  for (let i = 0; i < 12; i++) {
    const j = i % names.length;
    const s = (1 + rng.nextInt(12)) * (i % 2 === 0 ? 1 : -1);
    const { group, on, rank } = circle(rng.nextInt(32), rng.nextInt(32), s, names);
    const before = names.filter((_, k) => k !== j).map(on);
    const r = rank(group, ...before);
    expect(r.shown).toHaveLength(3);
    expect(r.shown.at(-1)).toMatchObject({ ...group, focusLinks: [j] });
    expect(r.hidden).toHaveLength(0);
    expect(rank(group).shown[0]?.focusLinks).toBeUndefined();
  }
});

it('never resurrects redundant components or replaces class-level short derivations', () => {
  const { group, on, rank } = circle(2, -7, 1, ['P', 'Q', 'R']);
  const short = { ...group, focusLinks: [0, 2] };
  expect(rank(on('P'), short).shown.at(-1)?.focusLinks).toEqual([2]);
  const complete = rank(on('P'), on('Q'), on('R'), group);
  expect(complete.hidden[0]?.fact.key).toBe(group.key);
  expect(complete.shown).toHaveLength(3);
});
