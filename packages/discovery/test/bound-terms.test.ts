/** ADR-0197. Reuse the input slot that supplied a construction guarantee. */
import { evalContextFor } from '@geomira/kernel/context';
import { evaluate } from '@geomira/kernel/evaluate';
import { FloatField } from '@geomira/num/float-field';
import { expect, it, vi } from 'vitest';
import { c, Figure, n, REGISTRY as registry } from '../../claims/test/helpers/build';
import { DefinedTerms } from '../src/closure-defined';
import { collectTerms, objectKey, termSteps } from '../src/terms';
import { drain } from '../src/ticking';

it('registers an inner center once, including when its third vertex is an inline free point', () => {
  for (const nested of [false, true]) {
    const f = new Figure().point('A', 2, 1).point('B', 6, 3).point('C', 3, 6).point('D', -1, 3);
    if (!nested) f.point('Z', 5, -2);
    f.def(
      'X',
      'circumcenter',
      'A',
      'B',
      c('circumcenter', 'C', 'D', nested ? c('point', n(5), n(-2)) : 'Z'),
    );
    const expr = f.doc.objects.at(-1)?.def;
    const ctx = evalContextFor(f.doc);
    if (!ctx.ok || expr?.kind !== 'call' || !expr.args[2]) throw Error('Invalid figure');
    const values = evaluate(f.doc, registry, FloatField, ctx.ctx).values;
    const checked = new DefinedTerms(f.doc, registry, values, ctx.ctx, undefined);
    const register = checked.register.bind(checked);
    let calls = 0;
    const spy = vi.spyOn(checked, 'register').mockImplementation((...args) => {
      if (++calls > 200) throw Error('Repeated guarantee expansion');
      return register(...args);
    });
    const t = drain(termSteps(f.doc, registry, checked));
    const inner = t.exprKeys.get(expr.args[2]);
    expect(inner).toBeDefined();
    expect(spy.mock.calls.filter(([k]) => k === inner)).toHaveLength(1);
    const lengths = t.instances.filter(
      (x) => x.claim === 'length' && x.args.includes(objectKey(f.id('X'))),
    );
    expect(lengths).toHaveLength(3);
    expect(lengths.filter((x) => inner && x.args.includes(inner))).toHaveLength(2);
  }
});

it('does not identify independent free occurrences that share one expression object', () => {
  const f = new Figure();
  const same = f.expr(c('point', n(2), n(4)));
  f.def('M', 'midpoint', same, same);
  const table = collectTerms(f.doc, registry);
  const endpoints = [...table.terms.values()].filter((t) => t.expr === same);
  expect(endpoints).toHaveLength(2);
  const ids = endpoints.map((t) => t.key);
  expect(new Set(ids).size).toBe(2);
  const line = table.instances.find((x) => x.claim === 'collinear');
  expect(line?.args).toEqual(expect.arrayContaining(ids));
});
