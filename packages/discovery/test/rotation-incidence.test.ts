/** ADR-0166. Exact inverse turns and the chord of a sixth of a turn. */
import { evalClaim } from '@geomira/claims/eval-claim';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { createRng } from '@geomira/num/rng';
import { expect, it } from 'vitest';
import { c, Figure, n, REGISTRY as registry } from '../../claims/test/helpers/build';
import { find } from '../src/find';
import { configurationLibrary } from '../src/configuration-library';
import { checkHidden, environment, statement } from './configuration-library-helpers';
import { withFact } from '../src/confirm';
import { knowledgeSteps } from '../src/derive';
import { LONG_DERIVATION_COST } from '../src/explain';
import { drain } from '../src/ticking';

const kinds = claimKindRegistry();
function compare(f: Figure, kind: string, names: string[], expected = 'true') {
  const refs = names.map((x) => ({ id: f.id(x) }));
  const g = { kind, args: kind === 'length' ? [...refs, { lit: n(1).value }] : refs };
  const w = withFact(f.doc, g);
  const actual = evalClaim(w.doc, w.id, registry);
  expect(actual.value).toBe(expected);
  const k = drain(knowledgeSteps(f.doc, registry, kinds));
  const d = k.explain(g);
  if (expected === 'true') {
    expect(d?.parents).toEqual([]);
    expect(d?.cost).toBeLessThan(LONG_DERIVATION_COST);
    expect(d?.steps.some((x) => /rotation|sixth/iu.test(x.rule))).toBe(true);
  } else expect(d).toBeUndefined();
  return actual;
}

function base(t: number) {
  return new Figure()
    .point('O', 3, t)
    .point('A', -4, -3)
    .point('B', 8, 0)
    .def('l', 'line', 'A', 'B')
    .def('w', 'circle', 'B', 'A');
}

it('undoes a rotation on the carrier when the inverse point image is present', () => {
  const rng = createRng(16601);
  for (let i = 0; i < 60; i++) {
    const angle = [90, -90, 180, 60, -60, 23][i % 6] ?? 23;
    const f = base(5 + rng.nextInt(14))
      .def('lineImage', 'rotate', 'l', 'O', n(angle))
      .def('Y', 'on', 'lineImage', n(2 + rng.nextInt(5)));
    if (i % 2) f.def('Z', 'rotate', 'Y', 'O', n(360 - angle));
    else f.def('R', 'rotate', 'O', n(-angle)).def('Z', 'apply', 'R', 'Y');
    const v = compare(f, 'collinear', ['A', 'B', 'Z']);
    if (Math.abs(angle) % 90 === 0) expect(v).toMatchObject({ rung: 'exact over Q' });
    f.def('C', 'on', c('rotate', 'w', 'O', n(angle)), n(2), n(3)).def(
      'D',
      'rotate',
      'C',
      'O',
      n(-angle),
    );
    compare(f, 'on', ['D', 'w']);
  }
});
function equilateral(f: Figure) {
  const report = drain(configurationLibrary(environment(f, [])));
  expect(report.caps).toEqual([]);
  return report.facts.filter((x) => x.source.name === 'Equilateral triangle');
}
it('a sixth turn has its chord equal to each radius, including inverse and full turns', () => {
  const rng = createRng(16602);
  for (let i = 0; i < 60; i++) {
    const angle = (i % 2 ? -1 : 1) * (60 + 360 * rng.nextInt(3));
    const f = base(5 + rng.nextInt(16));
    if (i % 3) f.def('T', 'rotate', 'A', 'O', n(angle));
    else f.def('R', 'rotate', 'O', n(angle)).def('T', 'apply', 'R', 'A');
    const facts = equilateral(f);
    const keys = ['T', 'A'].map((x) => statement(f, ['length', 'A', 'T', x, 'O', 1]).key);
    expect(facts.map((x) => x.fact.key).sort()).toEqual(keys.sort());
    for (const { fact, source } of facts) {
      const w = withFact(f.doc, fact);
      expect(evalClaim(w.doc, w.id, registry).value).toBe('true');
      expect(source.parents).toEqual([]);
      expect(source.reason).toMatch(/60°/u);
      expect(source.triangle).toEqual(['O', 'A', 'T'].map((x) => f.id(x)));
    }
  }
});
it('requires the same center, an inverse point and the actual sixth turn', () => {
  const f = base(3)
    .point('K', 2, 1)
    .def('u', 'rotate', 'l', 'O', n(60))
    .def('P', 'on', 'u', n(3))
    .def('T', 'rotate', 'P', 'K', n(-60))
    .def('Q', 'rotate', 'P', 'O', n(60))
    .def('U', 'rotate', 'P', 'O', n('60001/1000'))
    .def('V', 'rotate', 'P', 'O', n(120));
  for (const x of ['T', 'Q', 'U', 'V']) compare(f, 'on', [x, 'l'], 'false');
  for (const x of ['U', 'V']) compare(f, 'length', ['P', x, 'P', 'O'], 'false');
});
it('does not treat a carrier as a range or a free point as a constructed rotation', () => {
  const f = base(4)
    .def('s', 'segment', 'A', 'B')
    .def('m', 'rotate', 's', 'O', n(90))
    .def('u', 'rotate', 'l', 'O', n(90))
    .def('P', 'on', 'u', n(2))
    .def('Z', 'rotate', 'P', 'O', n(-90))
    .point('Q', 5, -1);
  compare(f, 'on', ['Z', 's'], 'false');
  const k = drain(knowledgeSteps(f.doc, registry, kinds));
  expect(k.explain({ kind: 'on', args: ['Q', 'l'].map((x) => ({ id: f.id(x) })) })).toBeUndefined();
});
it('pulls a displayed point incidence back through the two rotations with its actual parent', () => {
  const rng = createRng(16603);
  for (let i = 0; i < 50; i++) {
    const t = 2 + rng.nextInt(30);
    const f = new Figure()
      .point('O', 1, 2)
      .point('A', -3, 1)
      .point('B', 4, 1)
      .point('X', 2, 2 + t)
      .def('l', 'line', 'A', 'B')
      .def('m', 'rotate', 'l', 'O', n(90))
      .def('Z', 'rotate', 'X', 'O', n(-90));
    const on = (p: string, l: string) => ({
      kind: 'on',
      args: [p, l].map((x) => ({ id: f.id(x) })),
    });
    const input = { ...on('Z', 'l'), key: 'known mark' };
    const goal = on('X', 'm');
    for (const fact of [input, goal]) {
      const w = withFact(f.doc, fact);
      expect(evalClaim(w.doc, w.id, registry)).toEqual({ value: 'true', rung: 'exact over Q' });
    }
    const k = drain(knowledgeSteps(f.doc, registry, kinds));
    expect(k.explain(goal)).toBeUndefined();
    const given = drain(knowledgeSteps(f.doc, registry, kinds, { extra: [input] }));
    expect(given.explain(goal)?.parents).toEqual([input.key]);
  }
});

it('keeps an equilateral configuration available only after testing its length equalities', () => {
  const f = base(17).def('T', 'rotate', 'A', 'O', n(-60));
  const r = find({ kind: 'find', doc: f.doc, seed: 166, budget: { n: 12 } }, { registry });
  if (r.kind !== 'found') throw Error(r.kind);
  const rows = r.facts.filter((x) => x.kind === 'length');
  expect(rows.length).toBeGreaterThan(0);
  for (const row of rows) {
    expect(row.standard?.name).toBe('Equilateral triangle');
    expect(row.tier).toBe(4);
    expect(row.verdict.kind).toBe('holds');
  }
  expect(equilateral(base(7).def('E', 'rotate', 'A', 'O', n(-120)))).toEqual([]);
  expect(equilateral(base(7).def('E', 'rotate', 'A', 'O', n('60001/1000')))).toEqual([]);
  expect(equilateral(base(7).def('E', 'rotate', 'O', 'O', n(60)))).toEqual([]);
}, 60000);

it('never uses the checked sixth-turn equations to hide a false length substitution', () => {
  const rng = createRng(17903);
  for (let i = 0; i < 24; i++) {
    const f = new Figure()
      .point('O', rng.nextInt(9), -3)
      .point('A', rng.nextInt(17), 3)
      .point('P', 35, 4)
      .point('Q', -25, -29)
      .def('T', 'rotate', 'A', 'O', n(i % 2 ? 60 : -60));
    const facts = equilateral(f).map((x) => x.fact);
    expect(facts).toHaveLength(2);
    checkHidden(f, facts);
  }
}, 60000);
