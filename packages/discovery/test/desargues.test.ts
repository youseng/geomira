import { expect, it } from 'vitest';
import { evalClaim } from '@geomira/claims/eval-claim';
import { createRng } from '@geomira/num/rng';
import { c, Figure, n, REGISTRY as registry } from '../../claims/test/helpers/build';
import { asFact, withFact } from '../src/confirm';
import { auxiliaryUnits } from '../src/auxiliary';
import { begin } from '../src/find-state';
import { drain } from '../src/ticking';
import { DEFAULT_FIND_BUDGET } from '../src/types';
import { abc, environment } from './triangle-library-helpers';
import { find } from '../src/find';

function perspective(x: number, y: number, k: number, l: number, m: number) {
  return new Figure()
    .point('A', x, y)
    .point('B', -5, 0)
    .point('C', 7, 0)
    .point('O', 1, 1)
    .def('D', 'homothety', 'A', 'O', n(k))
    .def('E', 'homothety', 'B', 'O', n(l))
    .def('F', 'homothety', 'C', 'O', n(m));
}

it('checks the three unmarked side meets together, with a folded configuration label', () => {
  const f = perspective(2, 6, 2, 3, -1);
  const r = find({ kind: 'find', doc: f.doc, seed: 47, budget: { n: 12 } }, { registry });
  if (r.kind !== 'found') throw new Error(r.kind);
  const units = r.facts.filter((u) => u.standard?.name === 'Desargues');
  expect(units).toHaveLength(1);
  const u = units[0];
  if (!u) throw new Error('Desargues');
  expect(u.tier).toBe(4);
  expect(u.kind).toBe('collinear');
  expect(u.verdict.tally.true).toBe(12);
  expect(u.standard?.triangle).toEqual(['A', 'B', 'C'].map((x) => f.id(x)));
  const side = (a: string, b: string) => c('line', a, b);
  const meet = (a: string, b: string, x: string, y: string) =>
    f.expr(c('intersect', side(a, b), side(x, y)));
  expect(u.expressions).toEqual([
    meet('A', 'B', 'D', 'E'),
    meet('B', 'C', 'E', 'F'),
    meet('C', 'A', 'F', 'D'),
  ]);
  const w = withFact(f.doc, u);
  expect(evalClaim(w.doc, w.id, registry)).toEqual({ value: 'true', rung: 'exact over Q' });
});

function scan(f: Figure, patternLimit = 50) {
  const { doc, kinds, screen, knowledge } = environment(f, []);
  const s = begin(doc, { ...DEFAULT_FIND_BUDGET, patternLimit }, kinds, screen, knowledge);
  const t = abc(f);
  const all = drain(
    auxiliaryUnits({ kind: 'find', doc, seed: 73 }, { registry }, s, [t, [t[2], t[0], t[1]]]),
  );
  const units = all.filter((x) => x.standard?.name === 'Desargues');
  return { units, caps: s.caps };
}

it('checks only true incidences over rational and mirrored perspective triangles', () => {
  const rng = createRng(12364);
  let hits = 0;
  for (let i = 0; i < 80; i++) {
    const f = perspective(
      rng.nextInt(19) - 9,
      (i % 2 ? 1 : -1) * (4 + rng.nextInt(15)),
      2 + rng.nextInt(4),
      6 + rng.nextInt(4),
      -1 - rng.nextInt(4),
    );
    const { units } = scan(f);
    expect(units.length).toBeLessThanOrEqual(1);
    for (const u of units) {
      const w = withFact(f.doc, asFact(u));
      expect(evalClaim(w.doc, w.id, registry)).toEqual({ value: 'true', rung: 'exact over Q' });
      expect(u.standard?.parents).toEqual([]);
      expect(u.objects).toHaveLength(6);
      hits++;
    }
  }
  expect(hits).toBeGreaterThanOrEqual(72);
}, 30000);

it('requires a known common point, two proper triangles and three finite distinct intersections', () => {
  const free = new Figure()
    .point('A', 2, 6)
    .point('B', -5, 0)
    .point('C', 7, 0)
    .point('O', 1, 1)
    .def('D', 'homothety', 'A', 'O', n(2))
    .def('E', 'homothety', 'B', 'O', n(3))
    .point('F', -5, 2);
  for (const f of [
    free,
    perspective(2, 0, 2, 3, -1),
    perspective(2, 6, 1, 3, -1),
    perspective(2, 6, 2, 3, 0),
    perspective(2, 6, 3, 3, -1),
  ]) {
    expect(scan(f).units).toEqual([]);
  }
  const stopped = scan(perspective(2, 6, 2, 3, -1), 0);
  expect(stopped.units).toEqual([]);
  expect(stopped.caps.some((s) => s.includes('Desargues'))).toBe(true);
});

it('does not invent a second triangle from unrelated diagonal points of a quadrilateral', () => {
  const f = new Figure()
    .point('A', 0, 0)
    .point('B', 5, 1)
    .point('C', 6, 5)
    .point('D', 1, 3)
    .def('E', 'intersect', c('line', 'A', 'B'), c('line', 'C', 'D'))
    .def('F', 'intersect', c('line', 'A', 'D'), c('line', 'B', 'C'))
    .def('P', 'intersect', c('line', 'A', 'C'), c('line', 'B', 'D'))
    .def('X', 'intersect', c('line', 'A', 'C'), c('line', 'E', 'F'));
  const { doc, kinds, screen, knowledge } = environment(f, []);
  const search = (...triangles: readonly (readonly [number, number, number])[]) => {
    const state = begin(doc, DEFAULT_FIND_BUDGET, kinds, screen, knowledge);
    return drain(
      auxiliaryUnits({ kind: 'find', doc, seed: 73 }, { registry }, state, triangles),
    ).filter((x) => x.standard?.name === 'Desargues');
  };
  expect(search(abc(f))).toEqual([]);
  const groups = search(abc(f), [f.id('E'), f.id('F'), f.id('P')]);
  expect(groups).toHaveLength(1);
  for (const group of groups) {
    const goal = withFact(doc, asFact(group));
    expect(evalClaim(goal.doc, goal.id, registry)).toEqual({ value: 'true', rung: 'exact over Q' });
  }
});
