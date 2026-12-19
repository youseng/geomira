/** ADR-0176. Directed similarity at an unmarked center and a chord to a diameter end. */
import { evalClaim } from '@geomira/claims/eval-claim';
import { testClaim } from '@geomira/claims/job';
import { exprEquals } from '@geomira/kernel/expr';
import { screenFigure } from '@geomira/claims/screen';
import { createRng, deriveSeed } from '@geomira/num/rng';
import { expect, it } from 'vitest';
import {
  c,
  Figure,
  n,
  near,
  orient,
  sameSide,
  type Arg,
  REGISTRY as registry,
} from '../../claims/test/helpers/build';
import { auxiliaryUnits } from '../src/auxiliary';
import { asFact, withFact } from '../src/confirm';
import { find } from '../src/find';
import { begin } from '../src/find-state';
import { drain } from '../src/ticking';
import { DEFAULT_FIND_BUDGET, type Fact, type FindBudget } from '../src/types';
import { checkHidden, statement } from './configuration-library-helpers';
import { environment, role } from './triangle-library-helpers';

function rows(f: Figure, budget: Partial<FindBudget> = {}) {
  const feet = f.doc.objects.some((x) => x.name === 'E')
    ? [role(f, 'E', 'foot', 'B'), role(f, 'F', 'foot', 'C')]
    : [];
  const e = environment(f, feet);
  const s = begin(f.doc, { ...DEFAULT_FIND_BUDGET, ...budget }, e.kinds, e.screen, e.knowledge);
  const items = drain(
    auxiliaryUnits({ kind: 'find', doc: f.doc, seed: 176 }, { registry }, s, e.triangles, feet),
  );
  return items.map(asFact);
}

function seek(f: Figure, all: readonly Fact[], kind: string, args: Arg[]) {
  const terms = args.map((a) => f.expr(a));
  return all.find(
    (row) =>
      row.kind === kind &&
      row.expressions?.length === terms.length &&
      row.expressions.every((a, i) => terms[i] && exprEquals(a, terms[i])),
  );
}

function checked(f: Figure, kind: string, args: Arg[]) {
  const fact = seek(f, rows(f), kind, args);
  if (!fact) throw Error('missing ' + kind);
  expect(fact.objects.every((id) => f.doc.objects.some((o) => o.id === id))).toBe(true);
  const { doc, id } = withFact(f.doc, fact);
  expect(evalClaim(doc, id, registry).value).toBe('true');
  const t = testClaim(
    { kind: 'testClaim', regime: 'local', doc, claim: id, n: 6, seed: 176 },
    { registry },
  );
  if (t.kind !== 'verdict') throw Error(t.kind);
  expect(t.verdict.kind).toBe('holds');
}

const h = c('orthocenter', 'A', 'B', 'C');
const relation = [n(1), 'B', 'P', 'E', 'P', h, 'B'];
function altitudes(x: number, y: number, move = false) {
  const f = new Figure()
    .point('A', x, y)
    .point('B', 0, 0)
    .point('C', 11, 0)
    .def('E', 'foot', 'B', 'C', 'A')
    .def('F', 'foot', 'C', 'A', 'B');
  const r = c('sqrt', c('mul', c('dist', 'B', 'A'), c('dist', 'B', 'F')));
  f.def('w', 'circle', 'B', move ? n(2) : r).def(
    'P',
    'intersect',
    'w',
    c('line', 'B', 'C'),
    near('C'),
  );
  return f.def('s', 'segment', 'P', 'E');
}

it('tests two oriented angles through a missing orthocenter as a fresh claim', () => {
  const rng = createRng(17601);
  for (let i = 0; i < 32; i++) {
    const f = altitudes(4 + rng.nextInt(5), (i % 2 ? 1 : -1) * (9 + rng.nextInt(5)));
    checked(f, 'dangle', relation);
    f.def('H', 'orthocenter', 'A', 'B', 'C');
    expect(seek(f, rows(f), 'dangle', relation)).toBeUndefined();
  }
}, 60000);

it('withholds a true current angle if a nearby motion moves F past B', () => {
  const f = altitudes(2, 17);
  const fact = { kind: 'dangle', args: [], expressions: relation.map((x) => f.expr(x)) };
  const { doc, id } = withFact(f.doc, fact);
  expect(evalClaim(doc, id, registry).value).toBe('true');
  const seed = deriveSeed(176, 0);
  const s = screenFigure(doc, registry, seed);
  if ('reason' in s) throw Error(s.reason);
  const moved = s.localSample(deriveSeed(seed, 1));
  if (!moved) throw Error('no sample');
  expect(evalClaim(moved, id, registry).value).toBe('false');
  expect(seek(f, rows(f), 'dangle', relation)).toBeUndefined();
});

function diameter(x: number, y: number, side: 1 | -1, arc = false) {
  const f = new Figure()
    .point('A', x, y)
    .point('B', x + 8, y)
    .point('C', x + 3, y + 5)
    .def('P', 'divide', 'A', 'B', n('3/2'));
  if (arc) f.def('U', 'foot', 'A', 'B', 'C').def('w', 'circumcircle', 'A', 'U', 'B');
  else f.def('w', 'diameter_circle', 'A', 'B');
  return f.def('Q', 'tangent_point', 'P', 'w', orient(side));
}

const tangent = ['P', 'Q', 'B', 'B', 'Q', c('foot', 'Q', 'B', 'A')];
it('identifies the nearer end from both tangent rays and rejects the supplementary angle', () => {
  const rng = createRng(17602);
  for (let i = 0; i < 32; i++) {
    const f = diameter(rng.nextInt(32), rng.nextInt(15), i % 2 ? 1 : -1, i % 4 < 2);
    checked(f, 'angle_eq', tangent);
    f.def('K', 'foot', 'Q', 'B', 'A');
    expect(seek(f, rows(f), 'angle_eq', tangent)).toBeUndefined();
    checkHidden(f, [statement(f, ['angle_eq', 'P', 'Q', 'B', 'B', 'Q', 'K'])]);
    const other = withFact(f.doc, statement(f, ['angle_eq', 'P', 'Q', 'A', 'A', 'Q', 'K']));
    expect(evalClaim(other.doc, other.id, registry).value).toBe('false');
  }
}, 60000);

it('works on oblique semicircles with the source beyond either end', () => {
  const rng = createRng(17603);
  for (let i = 0; i < 20; i++) {
    const f = new Figure()
      .point('A', -5, 2)
      .point('B', 7, 4 + rng.nextInt(6))
      .point('C', rng.nextInt(6), i % 2 ? -8 - rng.nextInt(7) : 15 + rng.nextInt(7))
      .def('U', 'foot', 'A', 'B', 'C')
      .def('w', 'arc', 'B', 'U', 'A')
      .def('P', 'divide', 'A', 'B', n(i % 4 < 2 ? '-1/2' : '3/2'))
      .def('Q', 'tangent_point', 'P', 'w', sameSide('U', c('line', 'A', 'B')));
    const [a, b] = i % 4 < 2 ? (['A', 'B'] as const) : (['B', 'A'] as const);
    checked(f, 'angle_eq', ['P', 'Q', a, a, 'Q', c('foot', 'Q', a, b)]);
  }
}, 60000);

it('does not extrapolate a similarity or diameter from the displayed coordinates', () => {
  for (const f of [altitudes(4, 10, true), altitudes(0, 10), altitudes(6, 0)])
    expect(seek(f, rows(f), 'dangle', relation)).toBeUndefined();
  const free = new Figure()
    .point('A', 0, 0)
    .point('B', 8, 0)
    .point('C', 4, 4)
    .point('P', 12, 0)
    .def('w', 'circumcircle', 'A', 'C', 'B')
    .def('Q', 'tangent_point', 'P', 'w', orient(1));
  expect(seek(free, rows(free), 'angle_eq', tangent)).toBeUndefined();
});

it('keeps the two kinds of claim separate and respects every cap', () => {
  const cases: [Figure, string, Arg[]][] = [
    [diameter(1, 2, 1), 'angle_eq', tangent],
    [altitudes(4, -12), 'dangle', relation],
  ];
  for (const [f, kind, args] of cases) {
    const r = find({ kind: 'find', doc: f.doc, seed: 176, budget: { n: 10 } }, { registry });
    if (r.kind !== 'found') throw Error(r.kind);
    const fact = seek(f, r.facts, kind, args);
    const checked = r.facts.find((x) => x.key === fact?.key);
    expect(checked?.verdict.kind).toBe('holds');
    if (kind === 'angle_eq') {
      expect(checked?.tier).toBe(4);
      expect(checked?.standard?.name).toBe('Tangent and diameter');
    } else expect(checked?.standard).toBeUndefined();
    for (const key of ['inlineLimit', 'patternLimit', 'factLimit']) {
      expect(seek(f, rows(f, { [key]: 0 }), kind, args)).toBeUndefined();
    }
  }
}, 60000);
