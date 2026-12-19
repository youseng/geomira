/** ADR-0156. The angle subtended by a witnessed diameter is right. */
import { evalClaim } from '@geomira/claims/eval-claim';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { createRng } from '@geomira/num/rng';
import { expect, it } from 'vitest';
import { c, Figure, n, REGISTRY } from '../../claims/test/helpers/build';
import type { FactData } from '../src/closure';
import { withFact } from '../src/confirm';
import { knowledgeSteps } from '../src/derive';
import { LONG_DERIVATION_COST } from '../src/explain';
import { inspectHidden } from '../src/inspect';
import { find } from '../src/find';
import { drain } from '../src/ticking';

const kinds = claimKindRegistry();
function read(f: Figure, extra: FactData[] = []) {
  return drain(knowledgeSteps(f.doc, REGISTRY, kinds, { extra }));
}
function at(f: Figure, kind: string, ...names: string[]): FactData {
  return { kind, args: names.map((x) => ({ id: f.id(x) })) };
}
function exact(f: Figure, g: FactData, value = 'true') {
  const w = withFact(f.doc, g);
  expect(evalClaim(w.doc, w.id, REGISTRY)).toEqual({ value, rung: 'exact over Q' });
  return g;
}
function arms(f: Figure) {
  return f.def('l', 'segment', 'C', 'A').def('m', 'line', 'B', 'C');
}
function diameter(x: number, y: number, k: number, t: number, inline: boolean) {
  const f = new Figure().point('A', x - 5 * k, y).point('B', x + 5 * k, y);
  const w = c('diameter_circle', 'B', 'A');
  if (!inline) f.add('w', w);
  f.def('C', 'on', inline ? w : 'w', n(3), n(t));
  return arms(f);
}
it('uses a named or inline diameter to explain a right angle and a second normal', () => {
  const rng = createRng(15601);
  for (let i = 0; i < 80; i++) {
    const x = rng.nextInt(60),
      y = rng.nextInt(50),
      k = 1 + rng.nextInt(12);
    const f = diameter(x, y, k, (i % 2 ? 1 : -1) * (1 + rng.nextInt(12)), i % 3 === 0)
      .point('D', x + 12 * k, y + 18 * k)
      .def('U', 'foot', 'D', 'C', 'B')
      .def('u', 'line', 'U', 'D');
    const known = read(f);
    for (const g of [at(f, 'perpendicular', 'l', 'm'), at(f, 'parallel', 'u', 'l')]) {
      const d = known.explain(exact(f, g));
      expect(d?.cost).toBeLessThan(LONG_DERIVATION_COST);
      expect(d?.parents).toEqual([]);
      expect(d?.steps.some((s) => s.rule.includes('diameter'))).toBe(true);
    }
    expect(known.explain(exact(f, at(f, 'perpendicular', 'u', 'l'), 'false'))).toBeUndefined();
  }
});
it('reads actual circle membership, even when a free point starts exactly on the circle', () => {
  const f = arms(
    new Figure()
      .point('A', -5, 0)
      .point('B', 5, 0)
      .point('C', 3, 4)
      .def('w', 'diameter_circle', 'A', 'B'),
  );
  const input = { ...exact(f, at(f, 'on', 'C', 'w')), key: 'given circle point' };
  const right = exact(f, at(f, 'perpendicular', 'm', 'l'));
  expect(read(f).explain(right)).toBeUndefined();
  expect(read(f, [input]).explain(right)?.parents).toEqual([input.key]);
});
it('also uses a witnessed center on the chord line with both circle incidences', () => {
  const f = arms(
    new Figure()
      .point('A', -5, 0)
      .point('O', 0, 0)
      .def('B', 'homothety', 'A', 'O', n(-1))
      .def('w', 'circle', 'O', 'A')
      .def('C', 'on', 'w', n(3), n(4)),
  );
  const given = { ...exact(f, at(f, 'on', 'B', 'w')), key: 'second endpoint' };
  const d = read(f, [given]).explain(exact(f, at(f, 'perpendicular', 'm', 'l')));
  expect(d?.cost).toBeLessThan(LONG_DERIVATION_COST);
  expect(d?.steps.some((x) => x.rule.includes('diameter'))).toBe(true);
});
it('a chord away from the center and a repeated endpoint cannot supply an angle', () => {
  const f = arms(
    new Figure()
      .point('A', -5, 0)
      .point('B', 5, 0)
      .point('O', 0, 3)
      .def('w', 'circle', 'O', 'A')
      .def('C', 'on', 'w', n(1), n(3)),
  );
  const other = { ...exact(f, at(f, 'on', 'B', 'w')), key: 'other endpoint' };
  const goal = exact(f, at(f, 'perpendicular', 'm', 'l'), 'false');
  expect(read(f, [other]).explain(goal)).toBeUndefined();
  const flat = arms(
    new Figure()
      .point('A', -5, 0)
      .point('B', 5, 0)
      .def('w', 'diameter_circle', 'A', 'B')
      .def('C', 'midpoint', 'A', 'A'),
  );
  expect(read(flat).explain(at(flat, 'perpendicular', 'm', 'l'))).toBeUndefined();
});
it('the working list omits the right angle while its short explanation remains inspectable', () => {
  const f = diameter(2, 7, 4, 5, false);
  const result = find(
    { kind: 'find', doc: f.doc, seed: 156, budget: { n: 9 } },
    { registry: REGISTRY },
  );
  if (result.kind !== 'found') throw Error(result.kind);
  const pair = (x: { kind: string; objects: readonly number[] }) =>
    x.kind === 'perpendicular' && ['l', 'm'].every((k) => x.objects.includes(f.id(k)));
  expect(result.facts.filter(pair)).toEqual([]);
  const index = [...result.construction.shown, ...(result.construction.remaining ?? [])].findIndex(
    pair,
  );
  expect(index).toBeGreaterThanOrEqual(0);
  const hidden = drain(
    inspectHidden(f.doc, result, { owner: 'construction', index }, { registry: REGISTRY }),
  );
  if ('reason' in hidden) throw Error(hidden.reason);
  expect(hidden.verdict.kind).toBe('holds');
  expect(hidden.derivation?.steps.some((s) => s.rule.includes('diameter'))).toBe(true);
}, 60000);
