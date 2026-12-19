/** ADR-0151. A nine-point radius with no name for the endpoint on AH. */
import { webcrypto } from 'node:crypto';
import { testClaim } from '@geomira/claims/job';
import { checkHidden, statement } from './configuration-library-helpers';
import { evalClaim } from '@geomira/claims/eval-claim';
import { exprEquals } from '@geomira/kernel/expr';
import { createRng, cryptoSource } from '@geomira/num/rng';
import { expect, it } from 'vitest';
import { Figure, c, n, REGISTRY as registry } from '../../claims/test/helpers/build';
import { auxiliaryUnits } from '../src/auxiliary';
import { asFact, withFact } from '../src/confirm';
import { find } from '../src/find';
import { begin } from '../src/find-state';
import { drain } from '../src/ticking';
import { DEFAULT_FIND_BUDGET, type FindBudget, type Fact } from '../src/types';
import { base, right, role, environment } from './triangle-library-helpers';

function mark(f: Figure, mid = false) {
  f.def('O', 'circumcenter', 'A', 'B', 'C').def('H', 'orthocenter', 'C', 'A', 'B');
  return mid ? f.def('N', 'midpoint', 'O', 'H') : f.def('N', 'ninepoint_center', 'B', 'C', 'A');
}
function roles(f: Figure, mid = false) {
  return [
    role(f, 'O', 'circumcenter'),
    role(f, 'H', 'orthocenter'),
    role(
      f,
      'N',
      'ninepoint_center',
      undefined,
      mid ? c('ninepoint_center', 'A', 'B', 'C') : undefined,
    ),
  ];
}
function matches(f: Figure, points = roles(f), budget: Partial<FindBudget> = {}) {
  const e = environment(f, points);
  const state = begin(f.doc, { ...DEFAULT_FIND_BUDGET, ...budget }, e.kinds, e.screen, e.knowledge);
  const units = drain(
    auxiliaryUnits(
      { kind: 'find', doc: f.doc, seed: 151 },
      { registry },
      state,
      e.triangles,
      points,
    ),
  );
  return { items: units.filter((u) => u.standard?.name === 'Nine-point circle'), caps: state.caps };
}
function vertex(f: Figure, x: Fact) {
  const e = x.expressions;
  if (!e || x.kind !== 'length') return undefined;
  return ['A', 'B', 'C'].find((v) => {
    const want = ['O', v, 'N', c('midpoint', v, 'H'), n(2)].map((a) => f.expr(a));
    return want.length === e.length && want.every((a, i) => e[i] && exprEquals(a, e[i]));
  });
}
function exact(f: Figure, g: Fact) {
  const w = withFact(f.doc, g);
  expect(evalClaim(w.doc, w.id, registry)).toEqual({ value: 'true', rung: 'exact over Q' });
}
it('tests three full expressions and keeps the checked identification as a parent', () => {
  const f = mark(base(), true);
  const items = matches(f, roles(f, true)).items;
  expect(items.map((x) => vertex(f, asFact(x))).sort()).toEqual(['A', 'B', 'C']);
  for (const u of items) {
    expect(u.standard?.parents).toEqual(['known-N']);
    exact(f, asFact(u));
  }
});

it('covers mirrored, acute and obtuse scalene triangles with the exact evaluator', () => {
  const rng = createRng(15101);
  for (let i = 0; i < 56; i++) {
    const x = 1 + rng.nextInt(3),
      y = (i % 2 ? 1 : -1) * (i % 3 === 0 ? 3 : 11 + rng.nextInt(6));
    const f = mark(new Figure().point('A', x, y).point('B', -7, 0).point('C', 7, 0));
    const rows = matches(f).items;
    expect(rows).toHaveLength(3);
    for (const u of rows) {
      expect(u.standard?.parents).toEqual([]);
      const g = asFact(u);
      expect(vertex(f, g)).toBeDefined();
      exact(f, g);
    }
  }
}, 60000);

it('keeps the regular point, auxiliary and matching caps and rejects missing hypotheses', () => {
  const f = mark(base()),
    r = roles(f);
  for (const omitted of r)
    expect(
      matches(
        f,
        r.filter((p) => p !== omitted),
      ).items,
    ).toEqual([]);
  for (const cap of ['probeLimit', 'inlineLimit', 'patternLimit', 'factLimit'])
    expect(matches(f, r, { [cap]: 0 }).items).toEqual([]);
  expect(matches(f, r, { patternLimit: 1 }).caps.some((x) => x.includes('nine-point'))).toBe(true);
  expect(matches(mark(right())).items).toEqual([]);
  const flat = mark(new Figure().point('A', 1, 0).point('B', -7, 0).point('C', 7, 0));
  expect(matches(flat).items).toEqual([]);
});

it('does not duplicate a named midpoint or use a mere positional match', () => {
  for (const tool of ['divide', 'midpoint']) {
    const f = mark(base());
    if (tool === 'divide') f.def('X', tool, 'H', 'A', n('1/2'));
    else f.def('X', tool, 'H', 'A');
    expect(
      matches(f)
        .items.map((u) => vertex(f, asFact(u)))
        .sort(),
    ).toEqual(['B', 'C']);
  }
  const f = mark(base()).point('U', 10, 15);
  const other = roles(f).map((p) =>
    p.role === 'ninepoint_center' ? { ...p, point: f.id('U') } : p,
  );
  expect(matches(f, other).items).toEqual([]);
});
it('a full job reports the radius only in the group depending on its checked center', () => {
  const f = mark(base(), true);
  const r = find({ kind: 'find', doc: f.doc, seed: 151, budget: { n: 9 } }, { registry });
  if (r.kind !== 'found') throw Error(r.kind);
  const center = r.facts.find((x) => x.identification?.point === f.id('N'));
  expect(center?.tier).toBe(3);
  const hits = r.facts.filter((x) => vertex(f, x));
  expect(hits).toHaveLength(3);
  for (const h of hits) {
    expect(h.standard?.name).toBe('Nine-point circle');
    expect(h.tier).toBe(4);
    expect(h.standard?.parents).toEqual([center?.key]);
    expect(h.verdict.kind).toBe('holds');
    expect(h.exact).toBe(true);
    expect(h.objects.every((id) => f.doc.objects.some((o) => o.id === id))).toBe(true);
    exact(f, h);
  }
}, 60000);

it('checks the full radius modulo primes and rejects false substitutions after insertion', () => {
  const entropy = cryptoSource((b) => webcrypto.getRandomValues(b));
  for (let i = 0; i < 16; i++) {
    const f = mark(
      new Figure()
        .point('A', 1 + (i % 3), (i % 2 ? 1 : -1) * (8 + i))
        .point('B', -7, 0)
        .point('C', 7, 0),
    );
    const items = matches(f).items.map(asFact);
    expect(items).toHaveLength(3);
    for (const g of items) {
      const { doc, id } = withFact(f.doc, g);
      const result = testClaim(
        { kind: 'testClaim', regime: 'local', doc, claim: id, seed: 17904, n: 4 },
        { registry, entropy, budgetBits: 1 },
      );
      if (result.kind !== 'verdict') throw Error(result.kind);
      expect(result.verdict.kind).toBe('holds');
      expect(result.verdict.rungs).toEqual({ 'exact mod p': 4 });
    }
    // Give the tested inline terms names to exercise closure on their resolved IDs.
    const named = items.map((g) => {
      const a = vertex(f, g);
      if (!a) throw Error('missing vertex');
      f.def('K_' + a, 'midpoint', a, 'H');
      return statement(f, ['length', 'O', a, 'N', 'K_' + a, 2]);
    });
    checkHidden(f, named);
  }
}, 60000);
