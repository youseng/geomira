/** ADR-0257. Two secants through distinct common marks cut out parallel chords. */
import { expect, it } from 'vitest';
import { evalClaim } from '@geomira/claims/eval-claim';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { testClaim } from '@geomira/claims/job';
import { screenFigure } from '@geomira/claims/screen';
import { createRng } from '@geomira/num/rng';
import { c, Figure, REGISTRY as registry } from '../../claims/test/helpers/build';
import { auxiliaryUnits } from '../src/auxiliary';
import { asFact, withFact } from '../src/confirm';
import { knowledgeSteps } from '../src/derive';
import { find } from '../src/find';
import { begin } from '../src/find-state';
import { drain } from '../src/ticking';
import { DEFAULT_FIND_BUDGET } from '../src/types';

const name = 'Reim’s theorem';

/** Use both orientations of each secant and reverse the order of the defining circles. */
function circles(a = 3, d = -4, shift = 0, height = 3) {
  return new Figure()
    .point('U', shift, 0)
    .point('V', shift, 5)
    .point('A', shift + a, 1)
    .point('D', shift + d, height)
    .def('p', 'circumcircle', 'U', 'V', 'A')
    .def('q', 'circumcircle', 'D', 'V', 'U');
}

function cuts(f: Figure) {
  return f
    .def('B', 'other', c('line', 'U', 'A'), 'q', 'U')
    .def('C', 'other', 'p', c('line', 'D', 'V'), 'V');
}

function join(f: Figure, count: number) {
  if (count > 0) f.def('first', 'line', 'C', 'A');
  if (count > 1) f.def('second', 'line', 'B', 'D');
  return f;
}

function search(f: Figure, patternLimit = DEFAULT_FIND_BUDGET.patternLimit) {
  const r = find(
    { kind: 'find', doc: f.doc, seed: 2570, budget: { n: 6, patternLimit } },
    { registry },
  );
  if (r.kind !== 'found') throw Error(r.kind);
  return r;
}

for (const count of [0, 1, 2]) {
  it(`reports one checked configuration with ${String(count)} named chord lines`, () => {
    const f = join(cuts(circles()), count);
    const r = search(f);
    const hits = r.facts.filter((x) => x.standard?.name === name);
    expect(hits).toHaveLength(1);
    const fact = hits[0];
    if (!fact) throw Error('Missing checked chords');
    expect(fact).toMatchObject({
      kind: 'parallel',
      tier: 4,
      standard: { parents: [] },
      verdict: { kind: 'holds' },
    });
    expect(fact.derivation?.steps.at(-1)?.output).toBe(fact.key);
    expect(
      [...r.construction.shown, ...(r.construction.remaining ?? [])].some(
        (x) => x.key === fact.key,
      ),
    ).toBe(false);
    const w = withFact(f.doc, fact);
    expect(evalClaim(w.doc, w.id, registry)).toEqual({ value: 'true', rung: 'exact over Q' });
  }, 15000);
}

function matches(f: Figure) {
  const { doc } = f;
  const kinds = claimKindRegistry();
  const screen = screenFigure(doc, registry, 2571);
  if ('reason' in screen) throw Error(screen.reason);
  const k = drain(knowledgeSteps(doc, registry, kinds, { values: screen.values }));
  const s = begin(doc, DEFAULT_FIND_BUDGET, kinds, screen, k);
  const rows = drain(auxiliaryUnits({ kind: 'find', doc, seed: 2572 }, { registry }, s));
  return rows.filter((x) => x.standard?.name === name).map(asFact);
}

it('checks rational chords on varied reflected drawings and nearby placements', () => {
  const rng = createRng(2573);
  for (let i = 0; i < 24; i++) {
    const sign = i % 2 === 0 ? 1 : -1;
    const f = join(
      cuts(circles(sign * (4 + rng.nextInt(6)), -sign * (4 + rng.nextInt(7)), rng.nextInt(10))),
      i % 3,
    );
    const rows = matches(f);
    expect(rows).toHaveLength(1);
    for (const fact of rows) {
      const w = withFact(f.doc, fact);
      expect(evalClaim(w.doc, w.id, registry)).toEqual({ value: 'true', rung: 'exact over Q' });
      const check = testClaim(
        { kind: 'testClaim', regime: 'local', doc: w.doc, claim: w.id, n: 6, seed: 2574 + i },
        { registry },
      );
      expect(check).toMatchObject({ kind: 'verdict', verdict: { kind: 'holds' } });
    }
  }
}, 60000);

function secondIntersections(x: number) {
  return new Figure()
    .point('O', 1, 2)
    .point('P', 6, 1)
    .point('U', 2, 5)
    .point('X', -4, 1)
    .point('Y', x, 10)
    .def('p', 'circle', 'O', 'U')
    .def('q', 'circle', 'P', 'U')
    .def('V', 'other', 'p', 'q', 'U')
    .def('l', 'line', 'U', 'X')
    .def('m', 'line', 'V', 'Y')
    .def('A', 'other', 'l', 'p', 'U')
    .def('B', 'other', 'l', 'q', 'U')
    .def('C', 'other', 'm', 'p', 'V')
    .def('D', 'other', 'm', 'q', 'V');
}

it('recognizes a constructed common point and four independent second intersections', () => {
  // Y = (3,10) lies on the common chord, so C and D both coincide with U.
  expect(matches(secondIntersections(3))).toEqual([]);
  const f = secondIntersections(4);
  const rows = matches(f);
  expect(rows).toHaveLength(1);
  for (const fact of rows) {
    const w = withFact(f.doc, fact);
    expect(evalClaim(w.doc, w.id, registry)).toEqual({ value: 'true', rung: 'exact over Q' });
  }
});

it('uses the two inline circumcircles without requiring them to be drawn', () => {
  const f = new Figure()
    .point('U', 0, 0)
    .point('V', 0, 5)
    .point('A', 3, 1)
    .point('D', -4, 3)
    .def('B', 'other', c('line', 'A', 'U'), c('circumcircle', 'V', 'U', 'D'), 'U')
    .def('C', 'other', c('circumcircle', 'A', 'U', 'V'), c('line', 'V', 'D'), 'V');
  expect(matches(f)).toHaveLength(1);
});

it('does not infer a missing circle incidence from a true parallelism or a saved claim', () => {
  const f = circles()
    .def('C', 'other', 'p', c('line', 'D', 'V'), 'V')
    .def('a', 'line', 'C', 'A')
    .def('b', 'parallel', 'D', 'a')
    .def('B', 'intersect', 'b', c('line', 'U', 'A'));
  const id = f.claim('on', 'B', 'q');
  expect(evalClaim(f.doc, id, registry)).toEqual({ value: 'true', rung: 'exact over Q' });
  expect(matches(f)).toEqual([]);
});

it('requires the construction to place each mark on its circle and secant', () => {
  const f = circles()
    .point('B', '-3/4', '-1/4')
    .def('C', 'other', 'p', c('line', 'D', 'V'), 'V');
  f.claim('on', 'B', 'q');
  f.claim('collinear', 'U', 'A', 'B');
  expect(matches(join(f, 2))).toEqual([]);
});

it('rejects a double root and coincident circles', () => {
  expect(matches(cuts(circles(3, -6)))).toEqual([]);
  expect(matches(cuts(circles(3, 3, 0, 4)))).toEqual([]);
  // Moving D one unit makes the two circles different, even on the same side of UV.
  expect(matches(cuts(circles(3, 3)))).toHaveLength(1);
});

it('reports a pattern limit and never labels an unchecked match', () => {
  const f = cuts(circles());
  const r = search(f, 0);
  expect(r.caps.some((x) => x.includes('Reim patterns'))).toBe(true);
  expect(r.facts.filter((x) => x.standard?.name === name)).toEqual([]);
  const none = find({ kind: 'find', doc: f.doc, seed: 2575, budget: { tests: 0 } }, { registry });
  expect(none).toMatchObject({ kind: 'found', testsRun: 0, facts: [] });
});
