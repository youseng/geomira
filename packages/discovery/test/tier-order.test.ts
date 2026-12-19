import { describe, expect, it } from 'vitest';
import { evalClaim } from '@geomira/claims/eval-claim';
import { c, Figure } from '../../claims/test/helpers/build';
import { find, withFact, runFind } from '../src/find';
import { claimArgsOf, type FindBudget } from '../src/types';
import { REGISTRY as registry, triangle } from './helpers';

const abc = () => new Figure().point('A', 1, 6).point('B', -4, -1).point('C', 6, 1);
const meet = () =>
  abc()
    .def('u', 'perp', 'A', c('line', 'B', 'C'))
    .def('v', 'perp', 'B', c('line', 'A', 'C'))
    .def('P', 'intersect', 'u', 'v')
    .def('O', 'circumcenter', 'A', 'B', 'C')
    .def('G', 'centroid', 'A', 'B', 'C');

function run(f: Figure, budget: Partial<FindBudget> = {}) {
  const result = find(
    { kind: 'find', doc: f.doc, seed: 82, budget: { n: 12, ...budget } },
    { registry },
  );
  if (result.kind !== 'found') throw new Error(result.kind);
  return result;
}

describe('discovery in display order', { timeout: 120_000 }, () => {
  it('tests the point built as an altitude meet and cites that displayed reading for the Euler line', () => {
    const f = meet();
    const r = run(f);
    const id = r.facts.find(
      (x) => x.identification?.point === f.id('P') && x.identification.role === 'orthocenter',
    );
    if (!id) throw new Error('missing orthocenter');
    expect(id.tier).toBe(3);
    expect(id.expressions).toEqual([f.expr('P'), f.expr(c('orthocenter', 'A', 'B', 'C'))]);
    expect(id.verdict.current?.value).toBe('true');
    const euler = r.facts.find(
      (x) =>
        x.kind === 'collinear' && x.objects.includes(f.id('P')) && x.objects.includes(f.id('G')),
    );
    expect(euler?.tier).toBe(4);
    expect(euler?.standard?.parents).toContain(id.key);
    expect(euler?.derivation?.rule).toBe('library');
    expect(euler?.verdict.tally.true).toBe(12);
  });

  it('offers an indirect X(110) construction and checks the exact expression shown', () => {
    const f = abc()
      .def('H', 'orthocenter', 'A', 'B', 'C')
      .def('O', 'circumcenter', 'A', 'B', 'C')
      .def('l', 'line', 'H', 'O')
      .def(
        'W',
        'intersect',
        c('reflect', 'l', c('line', 'B', 'C')),
        c('reflect', 'l', c('line', 'C', 'A')),
      );
    const x = run(f).facts.find(
      (q) => q.identification?.index === 110 && q.identification.point === f.id('W'),
    );
    if (!x) throw new Error('missing X(110)');
    expect(x.tier).toBe(3);
    expect(x.verdict.kind).toBe('holds');
    expect(claimArgsOf(x)[1]).toMatchObject({ tool: 'kimberling' });
    const w = withFact(f.doc, x);
    expect(evalClaim(w.doc, w.id, registry).value).toBe('true');
  });

  it('offers an unnamed intersection on a circle without any probe id in the result', () => {
    const f = abc()
      .def('I', 'incenter', 'A', 'B', 'C')
      .def('w', 'circumcircle', 'A', 'B', 'C')
      .def('m', 'line', 'A', 'I')
      .def('b', 'perp_bisector', 'B', 'C');
    const r = run(f);
    const x = r.facts.find(
      (y) =>
        y.kind === 'on' && y.expressions?.some((a) => a.kind === 'call' && a.tool === 'intersect'),
    );
    expect(x?.verdict.kind).toBe('holds');
    expect(x?.objects.every((id) => id < f.doc.nextId)).toBe(true);
  });

  it('keeps tiers monotone, references visible, and all tests within the caller budget', () => {
    for (const limit of [1, 3, 12, 50]) {
      const f = meet();
      const r = run(f, { tests: 14, results: limit });
      const tiers = r.facts.map((x) => x.tier);
      expect(tiers.every((i) => i !== undefined)).toBe(true);
      expect(tiers).toEqual([...tiers].sort());
      expect(r.facts.length).toBeLessThanOrEqual(limit);
      const keys = r.facts.map((x) => x.key);
      expect(new Set(keys).size).toBe(keys.length);
      expect(r.testsRun).toBeLessThanOrEqual(14);
      for (const [i, x] of r.facts.entries()) {
        for (const parent of x.standard?.parents ?? []) expect(keys.slice(0, i)).toContain(parent);
        for (const parent of x.derivation?.parents ?? []) expect(keys).toContain(parent);
        for (const link of x.chain ?? [x]) {
          const w = withFact(f.doc, link);
          expect(evalClaim(w.doc, w.id, registry).value).toBe('true');
        }
      }
    }
  });

  it('reports independent limits for the triangle, center, match and pattern searches', () => {
    for (const [budget, word] of [
      [{ triangleLimit: 0 }, 'triangle'],
      [{ centerLimit: 0 }, 'position'],
      [{ matchLimit: 0 }, 'match'],
      [{ patternLimit: 0 }, 'pattern'],
      [{ factLimit: 0 }, 'fact'],
    ] as const) {
      const r = run(triangle(), { n: 10, tests: 10, candidatesPerKind: 100, ...budget });
      expect(
        r.caps.some((t) => t.toLowerCase().includes(word) && t.toLowerCase().includes('limit')),
        word,
      ).toBe(true);
    }
  });

  it('supports cancel and a single-step stop during pattern searches', () => {
    for (const command of ['cancel', 'stop'] as const) {
      const it = runFind(
        {
          kind: 'find',
          doc: meet().doc,
          seed: 1,
          budget: { n: 10, tests: 8, candidatesPerKind: 100 },
        },
        { registry },
      );
      let x = it.next();
      while (!x.done && !x.value.phase.includes('recognizing')) x = it.next();
      expect(x.done).toBe(false);
      const end = it.next(command);
      expect(end.done).toBe(true);
      expect(end.value.kind).toBe(command === 'cancel' ? 'cancelled' : 'found');
      if (end.value.kind === 'found') expect(end.value.stopped).toBe(true);
    }
  });
});

it('tests the common circle before spending the last slot on pairs of its inscribed angles', () => {
  const f = abc()
    .def('M', 'midpoint', 'B', 'C')
    .def('H', 'orthocenter', 'A', 'B', 'C')
    .def('D', 'reflect', 'H', 'M');
  const x = run(f, { tests: 1 });
  const selected = x.facts[0];
  expect(selected?.kind).toBe('concyclic');
  expect(selected?.objects).toContain(f.id('D'));
});

it('prefers the diameter line to its angle consequences when only one slot is left', () => {
  const f = abc()
    .def('O', 'circumcenter', 'A', 'B', 'C')
    .def('l', 'line', 'A', 'O')
    .def('M', 'midpoint', 'B', 'C')
    .def('H', 'orthocenter', 'A', 'B', 'C')
    .def('D', 'reflect', 'H', 'M');
  const result = run(f, { tests: 1 });
  const [chosen] = result.facts;
  expect(chosen?.kind).toBe('collinear');
  expect(new Set(chosen?.objects)).toEqual(new Set(['A', 'O', 'D'].map((x) => f.id(x))));
});

it('prefers the single new incidence when a named line already carries three points', () => {
  const f = abc()
    .def('O', 'circumcenter', 'A', 'B', 'C')
    .def('l', 'line', 'A', 'O')
    .def('S', 'midpoint', 'A', 'O')
    .def('M', 'midpoint', 'B', 'C')
    .def('H', 'orthocenter', 'A', 'B', 'C')
    .def('D', 'reflect', 'H', 'M');
  const x = run(f, { tests: 1 });
  expect(x.facts[0]?.kind).toBe('on');
  expect(new Set(x.facts[0]?.objects)).toEqual(new Set([f.id('D'), f.id('l')]));
});

it('expresses concurrence on the full joins even when just the three segments are drawn', () => {
  const f = abc()
    .def('X', 'foot', 'A', 'B', 'C')
    .def('Y', 'foot', 'B', 'C', 'A')
    .def('Z', 'foot', 'C', 'A', 'B')
    .def('u', 'segment', 'A', 'X')
    .def('v', 'segment', 'B', 'Y')
    .def('w', 'segment', 'C', 'Z');
  const r = run(f);
  const three = r.facts.find((x) => x.kind === 'concurrent');
  expect(three).toBeDefined();
  expect(three?.expressions?.map((x) => (x.kind === 'call' ? x.tool : ''))).toEqual([
    'line',
    'line',
    'line',
  ]);
  expect(three?.verdict.current?.value).toBe('true');
  expect(r.facts.filter((x) => x.kind === 'concurrent')).toHaveLength(1);
});
