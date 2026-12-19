/**
 * The maintainer's request after Run 17 (ADR-0039): "What is special?" must not show trivial
 * facts. Case 1: facts that hold by a map alone (an inversion, a reflection). Case 2:
 * consequences of shown or construction facts (inscribed angles, isosceles base angles). Case 3:
 * one fact per configuration (the nine points, one equal-length class), not one per subset.
 * Each hidden fact stays listed: under the construction facts, or under the fact it follows from.
 */
import { describe, expect, it } from 'vitest';
import type { Document } from '@geomira/kernel/document';
import { call, ref } from '@geomira/kernel/expr';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { evalClaim } from '@geomira/claims/eval-claim';
import { withFact } from '../src/confirm';
import { knowledgeSteps } from '../src/derive';
import { LONG_DERIVATION_COST } from '../src/explain';
import { find } from '../src/find';
import { inspectHidden } from '../src/inspect';
import { drain } from '../src/ticking';
import { statement } from './configuration-library-helpers';
import type { FindResult, FoundFact } from '../src/types';
import {
  homothetyFigure,
  incenterExcenterFigure,
  incenterInversionFigure,
  inversionCurvesFigure,
  inversionFigure,
  ninePointFigure,
  reflectionFigure,
  rotationFigure,
  spiralFigure,
} from './figures';
import { lawCount } from '../../claims/test/helpers/laws';
import { REGISTRY, show } from './helpers';

function found(doc: Document): FindResult {
  const r = find({ kind: 'find', doc, seed: 1, budget: { n: 20 } }, { registry: REGISTRY });
  if (r.kind !== 'found') throw new Error(JSON.stringify(r));
  return r;
}

/**
 * The job's result, run once by the first test that needs it (inside a test, so that the
 * mutation runs attribute its coverage to the tests: packages/claims/test/helpers/laws.ts).
 */
function lazy(doc: Document): () => FindResult {
  let r: FindResult | undefined;
  return () => (r ??= found(doc));
}

/**
 * The nine-point figure and the more expensive map figures run at full scale only (`pnpm
 * verify`, CI); the mutation runs (GEOMIRA_LAW_SCALE) keep the cheaper ones.
 */
const FULL = lawCount(4) === 4;

/** Every text a reported fact shows: the fact itself, or the links of its class. */
function shownTexts(doc: Document, f: FoundFact): string[] {
  return (f.chain ?? [f]).map((x) => show(doc, x));
}

/** Every hidden fact the result lists: construction facts and each fact's consequences. */
function hiddenTexts(doc: Document, r: FindResult): string[] {
  return [
    ...r.construction.shown.map((x) => show(doc, x)),
    ...r.facts.flatMap((f) => (f.consequences?.shown ?? []).map((x) => show(doc, x))),
  ];
}

describe('case 1: facts that hold by the map alone are never findings', () => {
  it('inversion in w: nothing beyond the map is reported', () => {
    const f = inversionFigure();
    const r = found(f.doc);
    expect(r.facts.flatMap((x) => shownTexts(f.doc, x))).toEqual([]);
    const hidden = hiddenTexts(f.doc, r);
    for (const t of ['equal(A, A*)', 'collinear(O, B, B*)', 'concyclic(B, B*, C, C*)'])
      expect(hidden, t).toContain(t);
  });

  it('reflection in l: nothing beyond the map is reported', () => {
    const f = reflectionFigure();
    const r = found(f.doc);
    expect(r.facts.flatMap((x) => shownTexts(f.doc, x))).toEqual([]);
    const hidden = hiddenTexts(f.doc, r);
    for (const t of ['equal(A, A*)', 'length(C*, D*, C, D, 1)', 'concyclic(C, C*, D, D*)'])
      expect(hidden, t).toContain(t);
  });
});

describe('case 2: consequences of shown or construction facts are not findings', () => {
  const f = incenterExcenterFigure();
  const result = lazy(f.doc);

  it('identifies M, then folds the one equal-length class MB = MC = MI = MI_a (ADR-0110)', () => {
    const r = result();
    const [identified, first] = r.facts;
    expect(identified).toMatchObject({
      tier: 3,
      identification: { point: f.id('M'), role: 'arc_midpoint' },
    });
    expect(first).toMatchObject({
      tier: 4,
      standard: { name: 'Incenter–excenter lemma', parents: [identified?.key] },
    });
    if (!first) throw new Error('missing the class');
    expect(shownTexts(f.doc, first)).toEqual([
      'length(B, M, C, M, 1)',
      'length(B, M, I, M, 1)',
      'length(B, M, I_a, M, 1)',
    ]);
    expect(first.kind).toBe('length');
    const names = first.objects.map((id) => f.doc.objects.find((o) => o.id === id)?.name);
    expect(new Set(names)).toEqual(new Set(['B', 'C', 'I', 'I_a', 'M']));
    expect(first.chain?.length).toBe(3);
  });

  it('the collinearity of A, I, I_a, M is one construction fact (the maximal set)', () => {
    const r = result();
    expect(r.construction.shown.map((x) => show(f.doc, x))).toContain('collinear(A, I, I_a, M)');
  });

  it('inscribed angles and isosceles base angles are hidden, and listed', () => {
    const consequences = [
      'dangle(1, A, M, C, A, B, C)',
      'dangle(1, A, C, M, A, B, M)',
      'dangle(1, I, B, M, A, I, B)',
      'dangle(1, I, C, M, A, I, C)',
    ];
    const r = result();
    const shown = r.facts.flatMap((x) => shownTexts(f.doc, x));
    const hidden = hiddenTexts(f.doc, r);
    for (const t of consequences) {
      expect(shown, t).not.toContain(t);
      expect(hidden, t).toContain(t);
    }
    // Angle chasing over the bisectors and the circumcircle gives the base angles from the
    // construction alone; what follows from the class shown (M is the midpoint of I I_a) is
    // listed under it.
    expect(r.construction.shown.map((x) => show(f.doc, x))).toContain(
      'dangle(1, I, B, M, A, I, B)',
    );
    const members = r.facts[1]?.consequences?.shown ?? [];
    const under = members.map((x) => show(f.doc, x));
    expect(under).toContain('length(I, I_a, I, M, 2)');
    for (const h of members) {
      expect(h.parents).toEqual([r.facts[0]?.key, r.facts[1]?.key]);
      expect(h.derivation?.parents).toContain(r.facts[1]?.key);
    }
  });

  it('reports nothing but the identification and its single folded class', () => {
    expect(result().facts.map((x) => x.tier)).toEqual([3, 4]);
  });
});

// The nine-point figure's job runs for seconds: at full scale only (see FULL).
if (FULL)
  describe('case 3: one fact per configuration, not one per subset', () => {
    const f = ninePointFigure();
    const result = lazy(f.doc);
    const name = (id: number) => f.doc.objects.find((o) => o.id === id)?.name;

    it('the nine points are ONE concyclic fact; no subset of them is reported', () => {
      const cyclic = result().facts.filter((x) => x.kind === 'concyclic');
      expect(cyclic).toHaveLength(1);
      expect(new Set(cyclic[0]?.objects.map(name))).toEqual(
        new Set(['M_a', 'M_b', 'M_c', 'D', 'E', 'F', 'K_a', 'K_b', 'K_c']),
      );
    }, 120_000);

    it('equal lengths are classes: no two reported facts share a pair of equal segments', () => {
      const seen = new Set<string>();
      for (const x of result().facts.filter((y) => y.kind === 'length'))
        for (const link of x.chain ?? [x]) {
          const t = show(f.doc, link);
          expect(seen.has(t), t).toBe(false);
          seen.add(t);
        }
    }, 120_000);

    it('folds the circle, the class of three diameters and the three orthic bisectors', () => {
      expect(result().facts.map((x) => [x.tier, x.standard?.name])).toEqual([
        [4, 'Nine-point circle'],
        [4, 'Nine-point circle'],
        [4, 'Orthic triangle'],
        [4, 'Orthic triangle'],
        [4, 'Orthic triangle'],
      ]);
      expect(result().facts.map((x) => shownTexts(f.doc, x).join(' & '))).toEqual([
        'concyclic(M_a, M_b, M_c, D, E, F, K_a, K_b, K_c)',
        'length(M_a, K_a, M_b, K_b, 1) & length(M_a, K_a, M_c, K_c, 1)',
        'dangle(1, E, D, A, A, D, F)',
        'dangle(1, F, E, B, B, E, D)',
        'dangle(1, D, F, C, C, F, E)',
      ]);
    }, 120_000);
  });

const MAPS = [
  ['rotation by 90°', rotationFigure],
  ['homothety with ratio 2', homothetyFigure],
  ['inversion of a line and a circle', inversionCurvesFigure],
  ['spiral similarity', spiralFigure],
] as const;

// ADR-0228. Confirm the original two geometric routes independently of
// which angle witness the finder chooses before spending the local tests.
it('retains the inversion and common-circle explanations with their incidences', () => {
  const f = incenterInversionFigure();
  const extra = ['C', 'I', 'I_a'].map((p) => statement(f, ['on', p, 'k']));
  for (const premise of extra) {
    const { doc, id } = withFact(f.doc, premise);
    expect(evalClaim(doc, id, REGISTRY).value).toBe('true');
  }
  const k = drain(knowledgeSteps(f.doc, REGISTRY, claimKindRegistry(), { extra }));
  const line = k.explainCurrent(statement(f, ['collinear', 'C', 'A*', 'B*']));
  expect(line?.steps.at(-1)?.rule).toBe('Invert a circle through the center');
  expect(line?.parents).toEqual([extra[0]?.key]);
  const circle = k.explainCurrent(statement(f, ['concyclic', 'I', 'B*', 'C*', 'I_a*']));
  expect(circle?.steps.at(-1)?.rule).toBe('Points on one circle');
  expect(circle?.parents.slice().sort()).toEqual(extra.map((x) => x.key).sort());
});

function checkInversionAlignment(f: ReturnType<typeof incenterInversionFigure>, r: FindResult) {
  const index = [...r.construction.shown, ...(r.construction.remaining ?? [])].findIndex(
    (x) => show(f.doc, x) === 'collinear(C, A*, B*)',
  );
  expect(index).toBeGreaterThanOrEqual(0);
  const reading = drain(
    inspectHidden(f.doc, r, { owner: 'construction', index }, { registry: REGISTRY }),
  );
  if ('reason' in reading) throw Error(reading.reason);
  expect(reading.verdict.kind).toBe('holds');
  expect(reading.derivation?.steps.at(-1)?.rule).toBe(
    'Zero doubled angle without a right angle gives collinearity',
  );
  expect(reading.derivation?.cost).toBeLessThan(LONG_DERIVATION_COST);
  expect(reading.parents).toEqual([]);
}

// ADR-0182 and ADR-0213. Account for all eight former configuration units.
function checkInversionRoutes(f: ReturnType<typeof incenterInversionFigure>, r: FindResult) {
  const long = r.facts.filter((x) => x.tier === 2);
  expect(long.map((x) => x.kind)).toEqual(['harmonic', 'on', 'angle_eq', 'angle_sum', 'angle_sum']);
  expect(
    long
      .filter((x) => x.kind === 'harmonic' || x.kind === 'angle_sum')
      .flatMap((x) => shownTexts(f.doc, x)),
  ).toEqual([
    'harmonic(A, A*, I*, I_a*)',
    'angle_sum(C, I_a*, A*, A*, B*, I_a*, 90)',
    'angle_sum(I, C*, B*, B*, I, I_a*, 90)',
  ]);
  expect(long[4]?.derivation?.cost).toBeGreaterThanOrEqual(LONG_DERIVATION_COST);
  expect(long[4]?.derivation?.parents.slice().sort()).toEqual(
    r.facts
      .filter((x) => x.identification)
      .map((x) => x.key)
      .sort(),
  );
  const point = (name: string) => ref(f.id(name));
  expect(long[1]?.expressions).toEqual([
    point('I*'),
    call('bisector', ['A*', 'C', 'A'].map(point)),
  ]);
  expect(long[2]?.chain).toHaveLength(13);
  expect(long[2]?.focusLinks).toHaveLength(1);
  const grouped = r.facts.filter((x) => x.tier === 4);
  expect(grouped.map((x) => x.standard?.name)).toEqual(
    Array.from({ length: 2 }, () => 'Incenter–excenter lemma'),
  );
  expect(grouped.map((x) => x.kind)).toEqual(['length', 'equal']);
  const short = r.facts.flatMap((x) => [
    ...(x.consequences?.shown ?? []),
    ...(x.consequences?.remaining ?? []),
  ]);
  const route = (text: string) => short.find((x) => show(f.doc, x) === text)?.derivation;
  checkInversionAlignment(f, r);
  expect(route('concyclic(I, B*, C*, I_a*)')?.steps.at(-1)?.rule).toBe('Angle chasing');
  expect(route('concyclic(C, I, B*, I_a*)')?.steps.at(-1)?.rule).toBe('Image under inversion');
  expect(route('angle_sum(A*, C*, I_a*, A, C*, I_a*, 180)')?.cost).toBeLessThan(
    LONG_DERIVATION_COST,
  );
  expect(route('angle_sum(C, I_a*, A*, C, B*, I_a*, 90)')?.cost).toBeLessThan(LONG_DERIVATION_COST);
  expect(route('length(I*, I_a*, M, C*, 2)')?.steps.at(-1)?.rule).toBe('Length ratio');
  expect(route('length(I*, I_a*, C, M, 2)')?.steps.at(-1)?.rule).toBe('Length ratio');
  expect(route('angle_eq(I, B, I_a, I, C*, I_a)')).toBeDefined();
  expect(route('equal(C, C*)')?.steps.map((s) => s.rule)).toEqual(
    expect.arrayContaining(['Equal radii from a perpendicular bisector', 'Fixed by the map']),
  );
}

describe('more maps: nothing that holds by the map alone (ADR-0039)', () => {
  for (const [name, make] of MAPS.slice(0, lawCount(MAPS.length)))
    it(
      name,
      () => {
        const f = make();
        expect(found(f.doc).facts.flatMap((x) => shownTexts(f.doc, x))).toEqual([]);
      },
      120_000,
    );

  if (FULL)
    it('the incenter–excenter figure under the inversion in circle(M, B): I and I_a are fixed', () => {
      const f = incenterInversionFigure();
      const r = found(f.doc);
      // The two image identifications and the arc midpoint own the fixed points.
      const ids = r.facts.filter((x) => x.tier === 3);
      expect(ids.map((x) => [x.identification?.point, x.identification?.role])).toEqual([
        [f.id('I_a*'), 'excenter'],
        [f.id('I*'), 'incenter'],
        [f.id('M'), 'arc_midpoint'],
      ]);
      const fixed = ids.flatMap((x) => {
        const list = x.consequences;
        return [...(list?.shown ?? []), ...(list?.remaining ?? [])]
          .filter((h) => h.kind === 'equal')
          .map((h) => {
            expect(h.derivation?.parents).toEqual([x.key]);
            return show(f.doc, h);
          });
      });
      expect(fixed).toEqual(['equal(I_a, I_a*)', 'equal(I, I*)', 'equal(C, C*)']);
      expect(r.facts.filter((x) => x.tier === 1)).toEqual([]);
      checkInversionRoutes(f, r);
      for (const x of r.facts) {
        expect(x.verdict.kind).toBe('holds');
        if (x.tier !== 3) expect(x.derivation?.steps.at(-1)?.output).toBe(x.key);
      }
    }, 120_000);
});
