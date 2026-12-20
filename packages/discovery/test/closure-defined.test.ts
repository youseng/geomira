import { expect, it } from 'vitest';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { evalClaim } from '@geomira/claims/eval-claim';
import { evalContextFor } from '@geomira/kernel/context';
import { evaluate, expressionValue } from '@geomira/kernel/evaluate';
import { isUnavailable } from '@geomira/kernel/value';
import { FloatField } from '@geomira/num/float-field';
import { createRng } from '@geomira/num/rng';
import { Figure, REGISTRY, c, q } from '../../claims/test/helpers/build';
import { lawCount } from '../../claims/test/helpers/laws';
import { buildClosure, type FactData } from '../src/closure';
import { withFact } from '../src/confirm';
import { constructionFacts } from '../src/construction';
import { knowledgeSteps } from '../src/derive';
import { collectTerms } from '../src/terms';
import { drain } from '../src/ticking';

const KINDS = claimKindRegistry();

function fact(f: Figure, kind: string, ...names: string[]): FactData {
  return { kind, args: names.map((x) => ({ id: f.id(x) })) };
}

function evaluation(f: Figure) {
  const context = evalContextFor(f.doc);
  if (!context.ok) throw new Error('Expected a valid context');
  return evaluate(f.doc, REGISTRY, FloatField, context.ctx);
}

function rejects(f: Figure, target: FactData) {
  const added = withFact(f.doc, target);
  expect(evalClaim(added.doc, added.id, REGISTRY)).toEqual({
    value: 'false',
    rung: 'exact over Q',
  });
  const k = drain(knowledgeSteps(f.doc, REGISTRY, KINDS));
  expect(k.derives(target)).toBeUndefined();
  expect(k.explain(target)).toBeUndefined();
  const raw = collectTerms(f.doc, REGISTRY);
  expect(buildClosure(f.doc, REGISTRY, KINDS, { terms: raw }).isConstruction(target)).toBe(false);
  expect(
    constructionFacts(f.doc, REGISTRY)(
      target.kind,
      ...target.args.flatMap((a) => ('id' in a ? [a.id] : [])),
    ),
  ).toBe(false);
}

function collinear(x: number, y: number) {
  return new Figure()
    .point('A', 0, 0)
    .point('B', x, y)
    .def('M', 'midpoint', 'A', 'B')
    .def('q', 'perp_bisector', 'A', 'M');
}

it('an unavailable circumcentre cannot merge distinct perpendicular bisectors', () => {
  const f = collinear(6, 0).def('k', 'circle', 'M', 'A', 'B');
  expect(evaluation(f).values.get(f.id('k'))?.kind).toBe('undefined');
  rejects(f, fact(f, 'on', 'M', 'q'));
  const g = collinear(6, 0).def('O', 'center', c('circumcircle', 'M', 'A', 'B'));
  rejects(g, fact(g, 'on', 'M', 'q'));
});

it('a degenerate spiral must not identify its two specified images', () => {
  const f = new Figure()
    .point('A', 0, 0)
    .point('B', 4, 0)
    .point('C', 1, 3)
    .def('s', 'spiral', 'A', 'A', 'B', 'C')
    .def('X', 'apply', 's', 'A');
  rejects(f, fact(f, 'equal', 'B', 'C'));
  const g = new Figure()
    .point('A', 0, 0)
    .point('B', 4, 0)
    .point('C', 1, 3)
    .def('X', 'apply', c('spiral', 'A', 'A', 'B', 'C'), 'A');
  rejects(g, fact(g, 'equal', 'B', 'C'));
});

it('valid tools can mention undefined nested terms in their guarantees', () => {
  const f = new Figure()
    .point('A', 0, 0)
    .point('B', 4, 0)
    .point('C', 0, 3)
    .def('H', 'orthocenter', 'A', 'B', 'C')
    .def('P', 'foot', 'A', 'A', 'B')
    .def('l', 'line', 'A', 'B')
    .def('R', 'reflect', 'A', 'l')
    .def('T', 'translate', 'C', 'B', 'B');
  const e = evaluation(f);
  for (const v of e.values.values()) expect(isUnavailable(v)).toBe(false);
  const k = drain(knowledgeSteps(f.doc, REGISTRY, KINDS, { values: e.values }));
  for (const t of k.closure.terms.terms.values())
    expect(isUnavailable(expressionValue(t.expr, e)), t.key).toBe(false);
  const length = {
    kind: 'length',
    args: [...fact(f, 'length', 'C', 'T', 'B', 'B').args, { lit: q(1) }],
  };
  expect(k.derives(length)).toBeUndefined();
  expect(k.explain(fact(f, 'on', 'P', 'l'))).toBeDefined();
});

it('the same bisectors remain distinct for arbitrary rational slopes and scales', () => {
  const rng = createRng(107);
  for (let i = 0; i < lawCount(24); ++i) {
    const f = collinear(1 + rng.nextInt(60), rng.nextInt(61) - 30)
      .def('O', 'circumcenter', 'A', 'M', 'B')
      .def('w', 'circle', 'O', 'A');
    rejects(f, fact(f, 'on', 'M', 'q'));
  }
});

it('incidence and direction information need not give a proper claim', () => {
  const f = new Figure()
    .point('A', 0, 0)
    .point('B', 4, 0)
    .def('l', 'line', 'A', 'B')
    .def('p', 'parallel', 'A', 'l')
    .def('P', 'foot', 'A', 'A', 'B')
    .def('M', 'midpoint', 'A', 'A')
    .def('s', 'circumcenter', 'A', 'B', 'P');
  const k = drain(knowledgeSteps(f.doc, REGISTRY, KINDS));
  const candidates = [
    fact(f, 'parallel', 'p', 'l'),
    fact(f, 'collinear', 'A', 'B', 'P'),
    fact(f, 'angle_eq', 'A', 'P', 'B', 'B', 'P', 'A'),
    fact(f, 'equal', 's', 's'),
    { kind: 'length', args: [...fact(f, 'length', 'A', 'M', 'M', 'A').args, { lit: q(1) }] },
  ];
  for (const target of candidates) {
    const w = withFact(f.doc, target);
    expect(evalClaim(w.doc, w.id, REGISTRY).value).not.toBe('true');
    expect.soft(k.derives(target), target.kind).toBeUndefined();
    expect.soft(k.explain(target), target.kind).toBeUndefined();
    expect.soft(k.closure.isConstruction(target), target.kind).toBe(false);
  }
  expect(k.explain(fact(f, 'on', 'P', 'l'))).toBeDefined();
  expect(k.explain(fact(f, 'on', 'B', 'p'))).toBeDefined();
});

it('terms checked with supplied values cannot leak into an independent reconstruction', () => {
  const f = collinear(6, 0);
  const target = fact(f, 'collinear', 'A', 'M', 'B');
  const values = new Map(evaluation(f).values);
  values.delete(f.id('M'));
  const c = buildClosure(f.doc, REGISTRY, KINDS, { values });
  expect(c.isConstruction(target)).toBe(false);
  const reused = buildClosure(f.doc, REGISTRY, KINDS, { values, terms: c.terms });
  expect(reused.terms).toBe(c.terms);
  const restored = buildClosure(f.doc, REGISTRY, KINDS, { terms: c.terms });
  expect(restored.terms).not.toBe(c.terms);
  expect(restored.isConstruction(target)).toBe(true);
});

function parallelPair(x: number, y: number, h: number) {
  return new Figure()
    .point('A', 0, 0)
    .point('B', x, y)
    .point('C', -y * h, x * h)
    .def('l', 'line', 'A', 'B')
    .def('m', 'parallel', 'C', 'l');
}

it('intersecting parallel lines at infinity cannot identify them', () => {
  const rng = createRng(1107);
  for (let i = 0; i < lawCount(20); ++i) {
    const f = parallelPair(1 + rng.nextInt(15), rng.nextInt(21) - 10, 1 + rng.nextInt(5)).def(
      'I',
      'intersect',
      'l',
      'm',
    );
    expect(evaluation(f).values.get(f.id('I'))?.kind).toBe('ideal_point');
    rejects(f, fact(f, 'on', 'C', 'l'));
    rejects(f, fact(f, 'collinear', 'A', 'B', 'C'));
    const k = drain(knowledgeSteps(f.doc, REGISTRY, KINDS));
    expect(k.explain(fact(f, 'parallel', 'l', 'm'))).toBeDefined();
  }
});

it('anonymous ideal intersections also cannot identify parallel lines', () => {
  const f = parallelPair(2, 1, 2).def('r', 'line', 'A', c('intersect', 'l', 'm'));
  expect(evaluation(f).values.get(f.id('r'))?.kind).toBe('line');
  rejects(f, fact(f, 'on', 'C', 'l'));
});
