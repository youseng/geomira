import { expect, it } from 'vitest';
import { evalClaim } from '@geomira/claims/eval-claim';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { screenFigure } from '@geomira/claims/screen';
import { createRng } from '@geomira/num/rng';
import { c, Figure, REGISTRY as registry } from '../../claims/test/helpers/build';
import { asFact, withFact } from '../src/confirm';
import { knowledgeSteps } from '../src/derive';
import { ProbePool } from '../src/probe-pool';
import { drain } from '../src/ticking';
import { find } from '../src/find';
import { triangle } from './helpers';
import { identifyAntipodes } from '../src/antipode';
import type { LibraryEnv } from '../src/patterns';
import type { BaseTriangle } from '../src/types';

const kinds = claimKindRegistry();
function example(x: number, y: number) {
  return new Figure()
    .point('A', x, y)
    .point('B', -5, 0)
    .point('C', 5, 0)
    .def('w', 'circumcircle', 'A', 'B', 'C')
    .def('H', 'orthocenter', 'A', 'B', 'C')
    .def('O', 'circumcenter', 'A', 'B', 'C')
    .def('M', 'midpoint', 'B', 'C')
    .def('d', 'circle', 'M', 'C');
}
function ask(f: Figure, flip = false, limit = 50) {
  const { doc } = f;
  const screen = screenFigure(doc, registry, 32);
  if ('reason' in screen) throw new Error(screen.reason);
  const knowledge = drain(knowledgeSteps(doc, registry, kinds));
  const triangle: BaseTriangle = [f.id('A'), f.id('B'), f.id('C')];
  const env: LibraryEnv = {
    doc,
    registry,
    kinds,
    screen,
    knowledge,
    points: [
      {
        triangle,
        point: f.id('H'),
        role: 'orthocenter',
        byDefinition: false,
        factKey: 'checked',
        expression: f.expr(c('orthocenter', 'A', 'B', 'C')),
      },
      {
        triangle,
        point: f.id('O'),
        role: 'circumcenter',
        byDefinition: true,
        expression: f.expr(c('circumcenter', 'A', 'B', 'C')),
      },
      {
        triangle,
        point: f.id('M'),
        role: 'midpoint',
        vertex: f.id('A'),
        byDefinition: true,
        expression: f.expr(c('midpoint', 'B', 'C')),
      },
    ],
    triangles: [triangle],
    patternLimit: limit,
    factLimit: 3,
  };
  const pool = new ProbePool(doc, registry);
  const kind = kinds.get('on');
  if (!kind) throw new Error('missing on');
  const candidates = [
    ['M', 'w'],
    ['M', 'd'],
    ['C', 'w'],
  ].map(([m, circle]) => {
    if (!m || !circle) throw new Error('missing object');
    const pairs = [c('line', 'O', 'A'), c('line', m, 'H')];
    const expr = f.expr(c('intersect', ...(flip ? pairs.reverse() : pairs)));
    const fact = pool.candidate(kind, [{ id: pool.add(expr) }, { id: f.id(circle) }]);
    return { ...fact, parts: [fact], construction: false };
  });
  return drain(identifyAntipodes(env, candidates));
}
it('folds the two-join construction for an antipode together with the reflected points', () => {
  const result = find(
    { kind: 'find', doc: triangle().doc, seed: 1, budget: { n: 12, tests: 40 } },
    { registry },
  );
  if (result.kind !== 'found') throw new Error(result.kind);
  const meets = result.facts.filter((f) =>
    f.expressions?.some((e) => e.kind === 'call' && e.tool === 'intersect'),
  );
  expect(meets.length).toBeGreaterThan(0);
  for (const f of meets) expect(f.standard?.name).toBe('Reflections of the orthocenter');
});
it('checks the original circle, both lines, and carries every identification parent', () => {
  const rng = createRng(334667);
  for (let i = 0; i < 80; i++) {
    const f = example((1 + rng.nextInt(15)) * (i % 2 ? 1 : -1), 6 + rng.nextInt(14));
    const { units } = ask(f, i % 3 === 1);
    const [x, y, z] = units;
    if (!x) throw new Error('no candidate');
    expect(x.standard?.parents).toEqual(['checked']);
    expect(y?.standard).toBeUndefined();
    expect(z?.standard).toBeUndefined();
    const w = withFact(f.doc, asFact(x));
    expect(evalClaim(w.doc, w.id, registry)).toEqual({ value: 'true', rung: 'exact over Q' });
  }
});
it('rejects coincident lines, undefined centers, and reports a truncated match search', () => {
  for (const f of [example(0, 10), example(2, 0), example(0, 5)])
    expect(ask(f).units.every((u) => !u.standard)).toBe(true);
  const capped = ask(example(3, 6), false, 0);
  expect(capped.units.every((u) => !u.standard)).toBe(true);
  expect(capped.caps.length).toBe(1);
});
