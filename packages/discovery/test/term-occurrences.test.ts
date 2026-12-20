/** ADR-0244. One syntax object can represent several independent input slots. */
import { expect, it } from 'vitest';
import { c, Figure, n, REGISTRY } from '../../claims/test/helpers/build';
import { collectTerms } from '../src/terms';

it('keeps slot keys but withholds a shared argument and its enclosing call from identity lookup', () => {
  const f = new Figure().point('O', 0, 0);
  const a = f.expr(c('point', n(3), n(4)));
  const nest = f.expr(c('midpoint', a, 'O'));
  f.add('P', nest).add('Q', nest).add('A', a);
  const t = collectTerms(f.doc, REGISTRY);
  expect([...t.terms.values()].filter((x) => x.expr === a).map((x) => x.key)).toEqual([
    '@2.0',
    '@3.0',
    '@4',
  ]);
  expect(t.exprKeys.get(nest)).toBeUndefined();
  expect(t.exprKeys.get(a)).toBeUndefined();
});

it('retains a deterministic repeated expression and a unique free slot', () => {
  const f = new Figure().point('A', 1, 2).point('B', 3, 4);
  const m = f.expr(c('midpoint', 'A', 'B'));
  const a = f.expr(c('point', n(3), n(4)));
  f.add('U', m).add('V', m).add('P', a);
  const t = collectTerms(f.doc, REGISTRY);
  expect(t.exprKeys.get(m)).toBeDefined();
  expect(t.exprKeys.get(a)).toBe('@5');
});
