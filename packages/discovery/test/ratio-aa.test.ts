/** ADR-0112. Corresponding angles must be lattice congruences in one orientation. */
import { expect, it } from 'vitest';
import { c, Figure, n } from '../../claims/test/helpers/build';
import { givenKey, expand } from '../src/provenance';
import { termArgs, type FactData } from '../src/closure';
import type { Knowledge } from '../src/derive';
import { TriangleRatios } from '../src/ratio-aa';
import { powers } from '../src/ratio-theorems';
import { RatioBasis, targetEquation } from '../src/ratio-lattice';
import type { Derivation } from '../src/types';
import { figures } from './configuration-library-helpers';
import { base, right } from './triangle-library-helpers';
import { KINDS, audit, checked, excluded, fact, mutants, read, trace } from './ratio-helpers';

function transversal(f: Figure, mid = false) {
  if (mid) f.def('P', 'midpoint', 'A', 'B');
  else f.def('P', 'on', c('line', 'B', 'A'), n('1/3'));
  return f.def('Q', 'intersect', c('line', 'A', 'C'), c('parallel', 'P', c('line', 'B', 'C')));
}

function feet(f: Figure) {
  return f.def('D', 'foot', 'B', 'A', 'C').def('E', 'foot', 'C', 'A', 'B');
}

function aa(d: Derivation) {
  const row = d.steps.find((s) => s.rule === 'AA similarity');
  if (!row) throw new Error('Missing AA step');
  const inputs = row.inputs.filter((x) => x.startsWith('dangle('));
  expect(inputs).toHaveLength(2);
  for (const key of inputs)
    expect(d.steps.find((s) => s.output === key)?.rule).toBe('Angle chasing');
  expect(d.steps.some((s) => s.rule === 'Orientation in this drawing')).toBe(true);
}

// The same ratio sometimes has a shorter power proof. Exercise AA independently as well.
function isolated(k: Knowledge, item: FactData, rule: 'aa' | 'power') {
  const row = targetEquation(k.closure, item.kind, termArgs(item.args));
  if (!row) throw new Error('Invalid product');
  const triangles = new TriangleRatios(k.closure, k.vars, k.lattice);
  const empty = new RatioBasis();
  if (rule === 'power') powers(k.closure, empty);
  const basis = rule === 'power' ? empty : triangles.extend(empty, row);
  const root = basis?.explain(row, givenKey(KINDS, item));
  const route = root && expand('ratio', root);
  return route;
}

it('proves direct similarity from parallels on seeded triangles and their reflections', () => {
  for (const f of figures(11239)) {
    const k = read(transversal(f));
    for (const item of [
      fact(f, 'ratio', 'A P A Q A B A C'),
      fact(f, 'length_product', 'P Q A B A P B C'),
      fact(f, 'ratio', 'B C C A Q P Q A'),
    ]) {
      const d = trace(k, item);
      aa(d);
      expect(d.parents).toEqual([]);
      expect(k.explainCurrent(item)).toEqual(d);
      audit(f, item);
    }
    excluded(k, fact(f, 'ratio', 'A P A Q A C A B'));
  }
});

it('handles opposite orientation in two right triangles and keeps both perpendiculars', () => {
  for (const f of figures(1177)) {
    const k = read(feet(f));
    const power = fact(f, 'ratio', 'A D A B A E A C');
    for (const item of [
      fact(f, 'ratio', 'D B A B E C A C'),
      power,
      fact(f, 'length_product', 'A E D B A D E C'),
    ]) {
      const d = trace(k, item);
      const byAngles = isolated(k, item, 'aa');
      if (!byAngles) throw new Error('Missing AA product');
      aa(byAngles);
      expect(d.cost).toBeLessThanOrEqual(byAngles.cost);
      if (item === power) {
        const byPower = isolated(k, item, 'power');
        // A seeded triangle is right at C, so the foot D and C coincide.
        // Two right triangles still give AA but three marks cannot give two secants.
        if (!k.closure.apart('#3', '#4')) {
          expect(byPower).toBeUndefined();
          aa(d);
        } else {
          if (!byPower) throw new Error('Missing power product');
          expect(byPower.steps.some((s) => s.rule === 'Power of a point')).toBe(true);
          expect(d.cost).toBe(Math.min(byAngles.cost, byPower.cost));
        }
      } else aa(d);
      expect(d.steps.some((s) => s.rule === 'Perpendicular directions')).toBe(true);
      audit(f, item);
    }
    excluded(k, fact(f, 'length_product', 'A B A D A C A E'));
  }
});

it('uses a midpoint ratio to fix a scale and cancel a corresponding side', () => {
  for (const f of figures(1010)) {
    const k = read(transversal(f, true));
    for (const item of [
      fact(f, 'length', 'C A A Q', 2),
      fact(f, 'length', 'B C Q P', 2),
      fact(f, 'ratio_value', 'Q P B C', '1/2'),
    ]) {
      const d = trace(k, item);
      aa(d);
      expect(d.steps.some((s) => s.rule === 'By construction (midpoint)')).toBe(true);
      audit(f, item);
    }
    excluded(k, fact(f, 'length', 'Q P B C', 2));
  }
});

function copy() {
  return new Figure()
    .point('A', 0, 0)
    .point('B', 5, 0)
    .point('C', 1, 3)
    .point('D', 10, 0)
    .point('E', 10, 10)
    .point('F', 4, 2);
}

it('requires both shown angles, including when a scale is provided', () => {
  const f = copy();
  const angles = [fact(f, 'dangle', 'B A C E D F', 1), fact(f, 'dangle', 'A B C D E F', 1)];
  const scale = fact(f, 'length', 'D E A B', 2);
  const product = fact(f, 'length_product', 'F E A B D E B C');
  const length = fact(f, 'length', 'F E B C', 2);
  const unrelated = fact(f, 'length', 'A D A B', 2);
  for (const item of [...angles, scale, product, length, unrelated])
    expect(checked(f, item).value).toBe('true');
  for (const item of [product, length]) {
    excluded(read(f), item);
    for (const p of angles) excluded(read(f, [scale, p]), item);
  }
  const k = read(f, angles);
  excluded(k, length);
  const d = trace(k, product);
  aa(d);
  expect(d.cost).toBe(3);
  expect(new Set(d.parents)).toEqual(new Set(angles.map((x) => givenKey(KINDS, x))));
  const all = [...angles, scale, unrelated];
  const derived = trace(read(f, all, k), length);
  aa(derived);
  expect(derived.cost).toBe(4);
  const next = read(f, [...angles, scale], k);
  expect(trace(next, length)).toEqual(derived);
  expect(trace(read(f, all, next), length)).toEqual(derived);
  expect(new Set(derived.parents)).toEqual(
    new Set([...angles, scale].map((x) => givenKey(KINDS, x))),
  );
  expect(trace(read(f, all), length)).toEqual(derived);
  expect(trace(read(f, all), product).cost).toBeLessThanOrEqual(d.cost);
});

it('can mix an AA row with a midpoint on a different pair of endpoints', () => {
  const f = copy().def('M', 'midpoint', 'A', 'B').def('N', 'midpoint', 'D', 'E');
  const angles = [fact(f, 'angle_eq', 'B A C E D F'), fact(f, 'dangle', 'A B C D E F', 1)];
  const k = read(f, angles);
  const goal = fact(f, 'ratio', 'M B B C D N F E');
  expect(checked(f, goal).value).toBe('true');
  const d = trace(k, goal);
  aa(d);
  expect(
    d.steps.filter((s) => s.rule === 'By construction (midpoint)').length,
  ).toBeGreaterThanOrEqual(2);
  expect(new Set(d.parents)).toEqual(new Set(angles.map((x) => givenKey(KINDS, x))));
  excluded(read(f, angles.slice(0, 1)), goal);
});

it('rejects a supplementary pair despite two true directed-angle equations with mixed senses', () => {
  const f = new Figure()
    .point('A', 0, 0)
    .point('B', 3, 0)
    .point('C', 1, 1)
    .point('D', 0, 3)
    .point('E', 3, 3)
    .point('F', -3, 6);
  const mixed = [fact(f, 'dangle', 'B A C F D E', 1), fact(f, 'dangle', 'A B C D E F', 1)];
  for (const item of mixed) expect(checked(f, item).value).toBe('true');
  const goal = fact(f, 'ratio', 'A B A C D E D F');
  expect(checked(f, goal).value).toBe('false');
  excluded(read(f, mixed), goal);
});

it('rejects both flat and nearly flat triangles with two matching angle rows', () => {
  for (const y of [0, '1/100000000']) {
    const f = new Figure()
      .point('A', 0, 0)
      .point('B', 3, 0)
      .point('C', 1, y)
      .point('D', 0, 3)
      .point('E', 3, 3)
      .point('F', 1, y === 0 ? 3 : '300000001/100000000');
    const angles = [fact(f, 'dangle', 'B A C E D F', 1), fact(f, 'dangle', 'A B C D E F', 1)];
    excluded(read(f, angles), fact(f, 'ratio', 'A B A C D E D F'));
  }
  const g = feet(right());
  excluded(read(g), fact(g, 'ratio', 'A D A B A E A C'));
});

it('keeps all false one-point substitutions out of both similarity configurations', () => {
  const f = transversal(base());
  mutants(f, read(f), fact(f, 'ratio', 'A P A Q A B A C'));
  const g = feet(base());
  mutants(g, read(g), fact(g, 'ratio', 'D B A B E C A C'));
});

it('cancels a common diagonal and never identifies unequal adjacent sides', () => {
  for (const f of figures(1441)) {
    f.def(
      'D',
      'intersect',
      c('parallel', 'A', c('line', 'B', 'C')),
      c('parallel', 'C', c('line', 'A', 'B')),
    );
    const k = read(f);
    const goals = [fact(f, 'length', 'A B D C', 1), fact(f, 'length', 'A D B C', 1)];
    const forward = goals.map((item) => trace(k, item));
    const fresh = read(f);
    expect(
      [...goals]
        .reverse()
        .map((item) => trace(fresh, item))
        .reverse(),
    ).toEqual(forward);
    for (const [i, item] of goals.entries()) {
      const d = forward[i];
      if (!d) throw new Error('Missing side equality');
      aa(d);
      expect(d.parents).toEqual([]);
      audit(f, item);
    }
    excluded(k, fact(f, 'length', 'A D A B', 1));
  }
});

it('keeps shown group keys and actual aliases in a translated correspondence', () => {
  const f = copy().point('G', 4, 2);
  const angles = [fact(f, 'dangle', 'B A C E D F', 1), fact(f, 'dangle', 'A B C D E G', 1)];
  const same = { ...fact(f, 'equal', 'F G'), key: 'shown-identification' };
  const goals = angles.map((angle) => ({ ...angle, key: 'shown-angles' }));
  const item = fact(f, 'ratio', 'B A B C D E E F');
  expect(checked(f, item).value).toBe('true');
  excluded(read(f, goals), item);
  const d = trace(read(f, [...goals, same]), item);
  aa(d);
  expect([...d.parents].sort()).toEqual(['shown-angles', 'shown-identification']);
});

it('requires two triangles even when a permutation of one gives matching angles', () => {
  for (const f of figures(11260)) {
    f.def('X', 'rotate', 'A', 'B', n(60)).def('Y', 'rotate', 'A', 'B', n(60));
    const k = read(f);
    expect(k.derives(fact(f, 'equal', 'X Y'))).toBeDefined();
    expect(k.derives(fact(f, 'length', 'B X B A', 1))).toBeDefined();
    expect(k.derives(fact(f, 'dangle', 'A B X X A B', 1))).toBe('angles');
    for (const names of ['A X B X', 'A Y B X']) {
      const item = fact(f, 'length', names, 1);
      expect(checked(f, item).value).toBe('true');
      excluded(k, item);
    }
  }
});

it('does not manufacture a second triangle from a displayed identification', () => {
  const f = new Figure().point('A', 0, 3).point('B', -4, 0).point('C', 4, 0).point('D', -4, 0);
  const a = fact(f, 'dangle', 'A B C D C A', 1);
  const match = fact(f, 'equal', 'B D');
  const k = read(f, [a, match]);
  const item = fact(f, 'ratio', 'A B B C A C C D');
  for (const p of [a, match, item]) expect(checked(f, p).value).toBe('true');
  excluded(k, item);
});
