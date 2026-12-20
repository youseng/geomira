/** ADR-0173. A checked length can expose the symmetry of two displayed chords. */
import { evalClaim } from '@geomira/claims/eval-claim';
import { createRng } from '@geomira/num/rng';
import { expect, it } from 'vitest';
import { c, Figure, REGISTRY } from '../../claims/test/helpers/build';
import { asFact, withFact } from '../src/confirm';
import { knowledgeSteps } from '../src/derive';
import { ProbePool } from '../src/probe-pool';
import { parallelChords } from '../src/parallel-chords';
import { objectKey } from '../src/terms';
import { rankFacts } from '../src/rank';
import { drain } from '../src/ticking';
import type { Fact, FoundFact } from '../src/types';
import { environment, statement } from './configuration-library-helpers';

function pair(x: number, y: number, a: number, b: number, cross: boolean) {
  return new Figure()
    .point('X', x - a, y + b)
    .point('Y', x + a, y + b)
    .point('U', x - b, y - a)
    .point('V', x + b, y - a)
    .def('s', 'line', 'X', 'Y')
    .def('t', 'line', 'U', 'V')
    .def('D', 'intersect', c('line', 'X', cross ? 'V' : 'U'), c('line', 'Y', cross ? 'U' : 'V'));
}

/** Exercise the deduction stage with explicit premises, independent of the search.
 * They hold in this figure. No stability of the free-point hypotheses is assumed. */
function checked(f: Figure, fact: Fact): FoundFact {
  const w = withFact(f.doc, fact);
  expect(evalClaim(w.doc, w.id, REGISTRY)).toEqual({ value: 'true', rung: 'exact over Q' });
  return { ...fact, verdict: {} as FoundFact['verdict'], exact: true, rungs: 'exact over Q' };
}

function hypotheses(f: Figure) {
  const cyclic = checked(f, statement(f, ['concyclic', 'X', 'Y', 'U', 'V']));
  const parallel = checked(f, statement(f, ['parallel', 's', 't']));
  return { cyclic, parallel };
}

function rank(f: Figure, rows: FoundFact[], limit = 10) {
  const e = environment(f, []);
  const env = { ...e, order: new Map(), values: e.screen.values, limit };
  return drain(rankFacts(rows, env, e.knowledge));
}

it('folds the symmetry only after the two chords are checked, citing both premises', () => {
  const f = pair(0, 0, 4, 3, false);
  const { cyclic, parallel } = hypotheses(f);
  const length = checked(f, statement(f, ['length', 'D', 'X', 'D', 'Y', 1]));
  const rows = [length, cyclic, parallel];
  const r = rank(f, rows);
  const d = r.shown.find((x) => x.key === length.key);
  expect(d).toMatchObject({ tier: 4, standard: { name: 'Parallel chords' } });
  expect(d?.derivation?.parents.slice().sort()).toEqual([cyclic.key, parallel.key].sort());
  expect(d?.derivation?.steps.at(-1)?.output).toBe(length.key);
  for (const h of [[cyclic], [parallel], []])
    expect(rank(f, [...h, length]).shown.some((x) => x.standard)).toBe(false);
  expect(rank(f, rows, 2).shown.map((x) => x.key)).not.toContain(length.key);
});

it('checks both meets and both pairs of reflected joins in seeded rational figures', () => {
  const rng = createRng(17301);
  for (let i = 0; i < 48; i++) {
    const b = 1 + rng.nextInt(8);
    const f = pair(rng.nextInt(20), rng.nextInt(20), b + 1 + rng.nextInt(10), b, i % 2 === 0);
    const { cyclic, parallel } = hypotheses(f);
    for (const [p, q, u, v] of [
      ['X', 'D', 'D', 'Y'],
      ['U', 'D', 'V', 'D'],
      ['X', 'V', 'U', 'Y'],
      ['U', 'X', 'Y', 'V'],
    ] as const) {
      const length = checked(f, statement(f, ['length', p, q, u, v, 1]));
      const row = rank(f, [parallel, cyclic, length]).shown.find((x) => x.key === length.key);
      expect(row?.tier).toBe(4);
      const supplied = new Set(row?.derivation?.parents);
      for (const s of row?.derivation?.steps ?? []) {
        for (const x of s.inputs) expect(supplied.has(x)).toBe(true);
        supplied.add(s.output);
      }
      expect(supplied.has(length.key)).toBe(true);
    }
  }
}, 60000);

it('rules out a missing meet, a different scale, the wrong joins and a collapsed chord', () => {
  for (const f of [pair(0, 0, 4, 3, false), pair(0, 0, 3, 3, false), pair(0, 0, 3, 0, false)]) {
    f.point('Z', 0, 9);
    const e = environment(f, []);
    const premises = [
      statement(f, ['concyclic', 'X', 'Y', 'U', 'V']),
      statement(f, ['parallel', 's', 't']),
    ];
    const k = drain(knowledgeSteps(f.doc, REGISTRY, e.kinds, { extra: premises }));
    const row = (v: Fact): FoundFact => ({
      ...v,
      verdict: {} as FoundFact['verdict'],
      rungs: '',
      exact: true,
    });
    const shown = premises.map(row);
    for (const args of [
      ['Z', 'X', 'Z', 'Y', 1],
      ['X', 'U', 'V', 'Y', 2],
      ['X', 'Y', 'U', 'V', 1],
      ['D', 'X', 'D', 'U', 1],
    ] as const) {
      const eq = row(statement(f, ['length', ...args]));
      expect(parallelChords(k.closure, eq, shown)).toBeUndefined();
    }
    const goal = row(statement(f, ['length', 'D', 'X', 'D', 'Y', 1]));
    if (
      !k.closure.at(objectKey(f.id('D'))) ||
      !k.closure.apart(objectKey(f.id('U')), objectKey(f.id('V')))
    )
      expect(parallelChords(k.closure, goal, shown)).toBeUndefined();
    expect(parallelChords(k.closure, { ...goal, chain: [goal] }, shown)).toBeUndefined();
    expect(parallelChords(k.closure, goal, [])).toBeUndefined();
  }
});

it('keeps a checked midpoint identification when a longer equality class supplies the distances', () => {
  const f = new Figure()
    .point('X', -4, 0)
    .point('Y', 4, 0)
    .point('A', 0, 4)
    .point('B', 0, -7)
    .def('M', 'intersect', c('line', 'X', 'Y'), c('line', 'A', 'B'));
  const e = environment(f, []);
  const spec = e.kinds.get('equal');
  if (!spec) throw Error('equal');
  const pool = new ProbePool(f.doc, REGISTRY);
  const args = [{ id: f.id('M') }, { id: pool.add(f.expr(c('midpoint', 'X', 'Y'))) }];
  const id = checked(f, asFact(pool.candidate(spec, args)));
  const a = checked(f, statement(f, ['length', 'M', 'A', 'M', 'X', 1]));
  const b = checked(f, statement(f, ['length', 'M', 'A', 'M', 'Y', 1]));
  const group = { ...a, key: 'group', chain: [a, b] };
  const doc = pool.document();
  const k = drain(knowledgeSteps(doc, REGISTRY, e.kinds));
  const env = {
    doc,
    registry: REGISTRY,
    kinds: e.kinds,
    order: new Map(),
    values: k.closure.terms.checked?.values ?? new Map(),
    arguments: new Map([[id.key, args]]),
  };
  const result = drain(rankFacts([group, { ...id, tier: 2 }], env, k));
  expect(result.shown.map((x) => x.tier)).toEqual([1, 3]);
  expect(result.shown[1]?.derivation?.parents).toEqual([group.key]);
  const folded = {
    ...group,
    standard: { name: 'Radii', reason: 'Equal distances from the center.', parents: [] },
  };
  const other = drain(rankFacts([folded, id], env, k));
  expect(other.hidden.map((x) => x.fact.key)).toContain(id.key);
});
