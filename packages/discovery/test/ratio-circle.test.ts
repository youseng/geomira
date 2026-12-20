/** ADR-0112. Two proper secants, with a finite point inside or outside their circle. */
import { expect, it } from 'vitest';
import { c, Figure, n } from '../../claims/test/helpers/build';
import { givenKey } from '../src/provenance';
import { figures } from './configuration-library-helpers';
import { KINDS, audit, checked, excluded, fact, mutants, read, trace } from './ratio-helpers';

function secants(f: Figure, inside: boolean) {
  if (inside) f.def('P', 'midpoint', 'A', 'B');
  else f.def('P', 'homothety', 'B', 'A', n(2));
  return f.def('w', 'circumcircle', 'A', 'B', 'C').def('D', 'other', c('line', 'P', 'C'), 'w', 'C');
}

for (const inside of [true, false])
  it(
    'checks unsigned products with P ' + (inside ? 'inside' : 'outside') + ' on both exact rungs',
    () => {
      for (const f of figures(7112)) {
        const k = read(secants(f, inside));
        for (const target of [
          fact(f, 'length_product', 'P A P B P C P D'),
          fact(f, 'ratio', 'B P C P D P A P'),
        ]) {
          const d = trace(k, target);
          expect(d.steps.map((x) => x.rule)).toContain('Power of a point');
          expect(d.parents).toEqual([]);
          audit(f, target);
        }
        excluded(k, fact(f, 'ratio', 'P A P C P B P D'));
      }
    },
  );

it('composes two different midpoint ratios with the product from the same secants', () => {
  const f = secants(new Figure().point('A', -4, 0).point('B', 3, 0).point('C', 1, 5), false)
    .def('E', 'midpoint', 'P', 'D')
    .def('F', 'midpoint', 'P', 'A');
  const k = read(f);
  const item = fact(f, 'length_product', 'P F P B P C P E');
  const d = trace(k, item);
  expect(d.steps.map((x) => x.rule)).toContain('Power of a point');
  expect(d.steps.filter((x) => x.coefficient)).toHaveLength(3);
  audit(f, item);
  mutants(f, k, item);
});

function chords() {
  return new Figure()
    .point('A', -3, 4)
    .point('B', 3, -4)
    .point('C', -4, -3)
    .point('D', 4, 3)
    .point('P', 0, 0)
    .point('Q', '1/1000000000', 0);
}

it('requires all three incidences supplied as shown facts and replays each actual parent', () => {
  const f = chords();
  const parents = [
    fact(f, 'collinear', 'A B P'),
    fact(f, 'collinear', 'P D C'),
    fact(f, 'concyclic', 'A B D C'),
  ];
  const unrelated = fact(f, 'length', 'A C B D', 1);
  const goal = fact(f, 'length_product', 'P A P B P C P D');
  const d = trace(read(f, [unrelated, ...parents]), goal);
  expect(d.steps.some((s) => s.rule === 'Power of a point')).toBe(true);
  expect(new Set(d.parents)).toEqual(new Set(parents.map((x) => givenKey(KINDS, x))));
  expect(checked(f, goal)).toMatchObject({ value: 'true', rung: 'exact over Q' });
  expect(trace(read(f, parents), goal).parents).toEqual(d.parents);
  for (const p of parents)
    excluded(
      read(
        f,
        parents.filter((q) => q !== p),
      ),
      goal,
    );
  excluded(read(f, parents), fact(f, 'length_product', 'Q A Q B Q C Q D'));
});

it('does not use a free point placed at the meet, a missing circle or a nearly flat base', () => {
  const f = chords()
    .def('ab', 'line', 'A', 'B')
    .def('cd', 'line', 'C', 'D')
    .def('w', 'circle', 'A', 'B', 'C');
  const goal = fact(f, 'length_product', 'P A P B P C P D');
  expect(checked(f, goal).value).toBe('true');
  excluded(read(f, [fact(f, 'on', 'D w')]), goal);
  const g = new Figure()
    .point('P', 0, 0)
    .point('A', -3, 0)
    .point('B', 3, 0)
    .point('C', -4, 0)
    .point('D', 4, 0);
  const parents = [
    fact(g, 'collinear', 'A B P'),
    fact(g, 'collinear', 'C D P'),
    fact(g, 'concyclic', 'A C D B'),
  ];
  excluded(read(g, parents), fact(g, 'length_product', 'P A P B P C P D'));
  excluded(read(g, parents), fact(g, 'length_product', 'A A A B A C A D'));
});

it('rejects coincident endpoints and an intersection at infinity', () => {
  const f = new Figure()
    .point('A', -3, 4)
    .point('B', 3, 4)
    .point('C', -3, -4)
    .point('D', 3, -4)
    .point('X', 3, 4)
    .point('Q', 0, 0)
    .def('P', 'intersect', c('line', 'A', 'B'), c('line', 'C', 'D'));
  const k = read(f, [fact(f, 'concyclic', 'A B C D')]);
  excluded(k, fact(f, 'length_product', 'P A P B P C P D'));
  excluded(k, fact(f, 'ratio', 'A Q B X C Q D Q'));
});

it('keeps a shown identification when the two secants name the same point differently', () => {
  const f = chords().point('R', 0, 0);
  const same = fact(f, 'equal', 'P R');
  const given = [
    fact(f, 'collinear', 'A B P'),
    fact(f, 'collinear', 'C D R'),
    fact(f, 'concyclic', 'A B C D'),
  ];
  const goal = fact(f, 'length_product', 'P A P B R C R D');
  excluded(read(f, given), goal);
  const d = trace(read(f, [...given, same]), goal);
  expect(new Set(d.parents)).toEqual(new Set([...given, same].map((x) => givenKey(KINDS, x))));
});

it('declines two almost parallel chords even when the product is exactly right', () => {
  const f = new Figure()
    .point('A', -2, 0)
    .point('B', 4, '3/100000000')
    .point('C', 2, 0)
    .point('D', -4, '3/100000000')
    .point('P', 0, '1/100000000');
  const given = [
    fact(f, 'collinear', 'A B P'),
    fact(f, 'collinear', 'C D P'),
    fact(f, 'concyclic', 'A B C D'),
  ];
  const goal = fact(f, 'length_product', 'P A P B P C P D');
  expect(checked(f, goal)).toMatchObject({ value: 'true', rung: 'exact over Q' });
  excluded(read(f, given), goal);
});

it('never turns an observed tangency into a second secant', () => {
  const f = new Figure()
    .point('A', -5, 0)
    .point('B', 5, 0)
    .point('C', 3, 4)
    .def('P', 'homothety', 'B', 'A', n('4/3'))
    .def('w', 'circumcircle', 'A', 'B', 'C')
    .def('l', 'line', 'P', 'C');
  const goal = fact(f, 'length_product', 'P A P B P C P C');
  expect(checked(f, goal)).toMatchObject({ value: 'true', rung: 'exact over Q' });
  excluded(read(f), goal);
});
