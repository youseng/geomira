/** ADR-0177. Inline centers and contacts are checked on the same footing as named ones. */
import { webcrypto } from 'node:crypto';
import { evalClaim } from '@geomira/claims/eval-claim';
import { testClaim } from '@geomira/claims/job';
import { exprEquals } from '@geomira/kernel/expr';
import { createRng, cryptoSource } from '@geomira/num/rng';
import { expect, it } from 'vitest';
import { Figure, c, n, REGISTRY as registry, type Arg } from '../../claims/test/helpers/build';
import { auxiliaryUnits } from '../src/auxiliary';
import { asFact, withFact } from '../src/confirm';
import { find } from '../src/find';
import { begin } from '../src/find-state';
import { drain } from '../src/ticking';
import { DEFAULT_FIND_BUDGET, type Fact, type FindBudget } from '../src/types';
import { checkHidden, statement } from './configuration-library-helpers';
import { base, environment, role } from './triangle-library-helpers';

const pedal = 'Pedal circle';
const equilateral = 'Equilateral triangle';
const contact = 'Incircle and excircle contacts';

function entries(f: Figure, name: string, budget: Partial<FindBudget> = {}, identified = false) {
  const points = identified
    ? [role(f, 'J', 'incenter', undefined, c('incenter', 'A', 'B', 'C'))]
    : [];
  const e = environment(f, points);
  const s = begin(f.doc, { ...DEFAULT_FIND_BUDGET, ...budget }, e.kinds, e.screen, e.knowledge);
  const items = drain(
    auxiliaryUnits({ kind: 'find', doc: f.doc, seed: 177 }, { registry }, s, e.triangles, points),
  ).filter((x) => x.standard?.name === name);
  return { items, caps: s.caps };
}

function check(f: Figure, name: string, expected: Arg[], polynomial = false) {
  const { items } = entries(f, name);
  expect(items).toHaveLength(1);
  const u = items[0];
  if (!u) throw Error(name);
  expect(u.standard?.parents).toEqual([]);
  const fact = asFact(u);
  expect(fact.kind).toBe('length');
  expect(
    fact.expressions?.map((e, i) => expected[i] && exprEquals(e, f.expr(expected[i]))),
  ).toEqual(expected.map(() => true));
  const { doc, id } = withFact(f.doc, fact);
  const current = evalClaim(doc, id, registry);
  expect(current.value).toBe('true');
  if (polynomial) expect(current).toEqual({ value: 'true', rung: 'exact over Q' });
  const entropy = cryptoSource((bytes) => webcrypto.getRandomValues(bytes));
  const r = testClaim(
    { kind: 'testClaim', regime: 'local', doc, claim: id, seed: 177, n: 4 },
    { registry, entropy, ...(polynomial ? { budgetBits: 1 } : {}) },
  );
  if (r.kind !== 'verdict') throw Error(r.kind);
  expect(r.verdict.kind).toBe('holds');
  expect(r.verdict.rungs).toEqual({ [polynomial ? 'exact mod p' : 'numeric']: 4 });
}

function feet(f: Figure, p = 'P') {
  return f.def('L', 'line', 'A', 'B').def('U', 'foot', p, 'L').def('V', 'foot', p, 'C', 'A');
}

it('uses the diameter common to two projections, with named and explicit carriers', () => {
  const rng = createRng(17701);
  for (let i = 0; i < 32; i++) {
    const f = feet(
      new Figure()
        .point('A', 0, 0)
        .point('B', 6, 0)
        .point('C', 1, 7)
        .point('P', 4 + rng.nextInt(6), (i % 2 ? 1 : -1) * (2 + rng.nextInt(5))),
    );
    check(f, pedal, ['A', 'P', 'A', c('circumcenter', 'U', 'A', 'V'), n(2)], true);
    f.def('O', 'circumcenter', 'V', 'U', 'A');
    expect(entries(f, pedal).items).toEqual([]);
    checkHidden(f, [statement(f, ['length', 'A', 'P', 'A', 'O', 2])]);
  }
}, 60000);

function turn(x: number, y: number, degrees: number) {
  return new Figure().point('A', x, y).point('B', -7, 2).def('C', 'rotate', 'B', 'A', n(degrees));
}

it('compares the inradius and circumradius once per literal sixth turn', () => {
  const rng = createRng(17702);
  for (let i = 0; i < 32; i++) {
    const f = turn(1 + rng.nextInt(13), rng.nextInt(15), [60, -60, 420, 300][i % 4] ?? 60);
    const j = c('incenter', 'A', 'B', 'C');
    check(f, equilateral, [c('circumcenter', 'A', 'B', 'C'), 'A', j, c('foot', j, 'B', 'C'), n(2)]);
    f.def('O', 'circumcenter', 'A', 'B', 'C')
      .def('J', 'incenter', 'A', 'B', 'C')
      .def('K', 'foot', 'J', 'B', 'C');
    checkHidden(f, [statement(f, ['length', 'O', 'A', 'J', 'K', 2])]);
  }
}, 60000);

function tangent(f: Figure, named = false) {
  f.def('w', 'incircle', 'A', 'B', 'C');
  if (named) f.def('J', 'center', 'w');
  return f
    .def('D', 'foot', named ? 'J' : c('center', 'w'), c('line', 'A', 'B'))
    .def('Y', 'translate', 'D', 'B', 'C');
}
it('links a copied opposite side to the gap between a contact and its exterior contact', () => {
  const rng = createRng(17703);
  for (let i = 0; i < 32; i++) {
    const f = tangent(
      new Figure()
        .point('A', 1 + rng.nextInt(9), (i % 2 ? 1 : -1) * (5 + rng.nextInt(9)))
        .point('B', -9, 0)
        .point('C', 11, 1),
    );
    check(f, contact, ['D', c('foot', c('excenter', 'A', 'B', 'C'), 'A', 'B'), 'D', 'Y', n(1)]);
    f.def('T', 'foot', c('excenter', 'A', 'B', 'C'), 'A', 'B');
    checkHidden(f, [statement(f, ['length', 'D', 'T', 'D', 'Y', 1])]);
  }
}, 60000);

function defined(f: Figure, row: Fact) {
  const w = withFact(f.doc, row);
  expect(evalClaim(w.doc, w.id, registry).value).toBe('true');
}
it('folds only locally tested statements and carries the incenter identification', () => {
  expect(
    entries(tangent(base(), true), contact, {}, true).items.map((x) => x.standard?.parents),
  ).toEqual([['known-J']]);
  const cases: [Figure, string][] = [
    [tangent(base()), contact],
    [turn(3, 2, -60), equilateral],
    [feet(base().point('P', 6, 7)), pedal],
  ];
  for (const [f, name] of cases) {
    const r = find({ kind: 'find', doc: f.doc, seed: 177, budget: { n: 12 } }, { registry });
    if (r.kind !== 'found') throw Error(r.kind);
    const rows = r.facts.filter(
      (x) => x.standard?.name === name && x.expressions?.some((e) => e.kind === 'call'),
    );
    expect(rows).toHaveLength(1);
    for (const x of rows) {
      expect(x.tier).toBe(4);
      expect(x.verdict.kind).toBe('holds');
      defined(f, x);
    }
    for (const key of ['patternLimit', 'factLimit', 'inlineLimit']) {
      const { items, caps } = entries(f, name, { [key]: 0 });
      expect(items).toEqual([]);
      expect(caps.some((text) => text.includes('limit reached'))).toBe(true);
    }
  }
}, 60000);

it('rejects collapsed and approximate cases and unrelated lengths', () => {
  const flat = new Figure().point('A', 0, 0).point('B', 1, 0).point('C', 2, 0);
  expect(entries(feet(flat.point('P', 3, 1)), pedal).items).toEqual([]);
  expect(entries(feet(base(), 'B'), pedal).items).toEqual([]);
  expect(entries(turn(-7, 2, 60), equilateral).items).toEqual([]);
  expect(entries(turn(1, 3, 120), equilateral).items).toEqual([]);
  expect(entries(turn(1, 3, 61), equilateral).items).toEqual([]);
  expect(entries(tangent(flat), contact).items).toEqual([]);
  const f = base().def('D', 'foot', c('incenter', 'A', 'B', 'C'), 'A', 'B');
  const s = environment(f, []).screen.values.get(f.id('D'));
  if (s?.kind !== 'point') throw Error('contact');
  f.point('Q', s.x + 7, s.y + 1);
  expect(entries(f, contact).items).toEqual([]);
});

function projected() {
  return new Figure().point('A', 0, 0).point('P', 6, 4).point('B', 8, 0).point('C', 1, 6);
}

it('an earlier foot at either end of the diameter cannot block a valid pair', () => {
  for (const endpoint of ['vertex', 'source']) {
    const collapsed = (f: Figure) =>
      endpoint === 'source'
        ? f.def('D', 'foot', 'P', 'A', 'P')
        : f.def('R', 'rotate', 'P', 'A', n(90)).def('D', 'foot', 'P', 'A', 'R');
    for (const f of [feet(collapsed(projected())), collapsed(feet(projected()))]) {
      check(f, pedal, ['A', 'P', 'A', c('circumcenter', 'U', 'A', 'V'), n(2)], true);
    }
  }
}, 60000);

it('folds a single representative when feet from both ends determine one pedal circle', () => {
  const opposite = (f: Figure) => f.def('W', 'foot', 'A', 'P', 'B').def('Z', 'foot', 'A', 'P', 'C');
  for (const f of [feet(opposite(projected())), opposite(feet(projected()))]) {
    const items = entries(f, pedal).items;
    expect(items).toHaveLength(1);
    for (const u of items) defined(f, asFact(u));
  }
});
