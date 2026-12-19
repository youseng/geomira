/** ADR-0112. The two actual bisector lines cut the same unsigned ratio on the opposite side. */
import { expect, it } from 'vitest';
import { c, Figure } from '../../claims/test/helpers/build';
import { givenKey } from '../src/provenance';
import { figures } from './configuration-library-helpers';
import { right } from './triangle-library-helpers';
import { KINDS, audit, checked, excluded, fact, mutants, read, trace } from './ratio-helpers';

function both(f: Figure) {
  return f
    .def('u', 'bisector', 'B', 'A', 'C')
    .def('s', 'line', 'B', 'C')
    .def('D', 'intersect', 's', 'u')
    .def('E', 'intersect', c('ext_bisector', 'C', 'A', 'B'), 's');
}

it('checks both branches on random reflected triangles using the numeric rung for radicals', () => {
  for (const f of figures(321)) {
    const k = read(both(f));
    for (const [branch, target] of [
      ['Internal', fact(f, 'ratio', 'B D D C B A A C')],
      ['External', fact(f, 'length_product', 'E B C A C E A B')],
    ] as const) {
      const d = trace(k, target);
      expect(d.steps.map((s) => s.rule)).toContain(branch + ' angle bisector theorem');
      expect(d.parents).toEqual([]);
      audit(f, target, 'numeric');
    }
    const joint = fact(f, 'ratio', 'D B C D B E E C');
    const d = trace(k, joint);
    expect(d.steps.filter((s) => s.rule.endsWith('angle bisector theorem'))).toHaveLength(2);
    audit(f, joint, 'numeric');
    excluded(k, fact(f, 'ratio', 'B E E C C A A B'));
  }
});

it('also checks the exact rational case and all false one-mark substitutions', () => {
  const f = both(right());
  const k = read(f);
  for (const name of ['D', 'E']) {
    const item = fact(f, 'ratio', `B ${name} ${name} C A B A C`);
    trace(k, item);
    expect(checked(f, item)).toEqual({ value: 'true', rung: 'exact over Q' });
    mutants(f, k, item);
  }
});

it('a shown incidence on each line is necessary even at an exact numerical coincidence', () => {
  const f = right().def('u', 'bisector', 'B', 'A', 'C').point('X', '12/7', '12/7');
  const onSide = fact(f, 'collinear', 'B X C'),
    onBisector = fact(f, 'on', 'X u');
  const goal = fact(f, 'ratio', 'B X X C A B A C');
  expect(checked(f, goal)).toMatchObject({ value: 'true', rung: 'exact over Q' });
  for (const extra of [[], [onSide], [onBisector]]) excluded(read(f, extra), goal);
  const parents = [onSide, onBisector];
  const d = trace(read(f, parents), goal);
  expect(new Set(d.parents)).toEqual(new Set(parents.map((p) => givenKey(KINDS, p))));
});

it('does not use a right-looking line, the wrong side, an ideal meet or a flat triangle', () => {
  const h = right()
    .point('U', 1, 1)
    .def('D', 'intersect', c('line', 'A', 'U'), c('line', 'B', 'C'));
  const goal = fact(h, 'ratio', 'B D D C A B A C');
  expect(checked(h, goal).value).toBe('true');
  excluded(read(h), goal);
  const g = right()
    .point('Z', 3, 3)
    .def('D', 'intersect', c('bisector', 'B', 'A', 'C'), c('line', 'B', 'Z'));
  excluded(read(g), fact(g, 'ratio', 'B D D C A B A C'));
  const iso = both(new Figure().point('A', 0, 5).point('B', -2, 0).point('C', 2, 0));
  excluded(read(iso), fact(iso, 'ratio', 'B E E C A B A C'));
  const flat = new Figure()
    .point('A', 0, 0)
    .point('B', 1, 0)
    .point('C', 3, 0)
    .point('X', 2, 0)
    .def('b', 'bisector', 'B', 'A', 'C');
  const parents = [fact(flat, 'collinear', 'X B C'), fact(flat, 'on', 'X b')];
  excluded(read(flat, parents), fact(flat, 'ratio', 'B X X C B A A C'));
});

it('requires a proper triangle even for a bisector with a finite intersection', () => {
  const f = both(new Figure().point('B', -2, 0).point('C', 3, 0).point('A', 0, '1/100000000'));
  const k = read(f);
  for (const p of ['D', 'E']) excluded(k, fact(f, 'ratio', `B ${p} ${p} C B A A C`));
});
