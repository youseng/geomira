/** ADR-0168. Sections of a marked triangle cut by two drawn transversals. */
import { webcrypto } from 'node:crypto';
import { evalClaim } from '@geomira/claims/eval-claim';
import { testClaim } from '@geomira/claims/job';
import { createRng, cryptoSource } from '@geomira/num/rng';
import { expect, it } from 'vitest';
import { c, Figure, n, REGISTRY as registry } from '../../claims/test/helpers/build';
import { withFact } from '../src/confirm';
import { find } from '../src/find';
import type { Fact } from '../src/types';
import { scan } from './auxiliary-check';

const oa = c('line', 'O', 'A'),
  ob = c('line', 'O', 'B');
const u = c('intersect', oa, c('line', 'B', 'D')),
  v = c('intersect', ob, c('line', 'A', 'E'));
const section = c('line', u, v),
  edge = c('line', 'A', 'B');

function drawing(x: number, y: number, k: string, l = k, mode = 'segment') {
  // Both cuts are implicit. Move equal fractions out along OA and OB,
  // then reflect them in the opposite vertices to construct the transversals.
  const f = new Figure()
    .point('O', -1, 1)
    .point('A', x, 3)
    .point('B', 2, y)
    .def('D', 'reflect', c('divide', 'O', 'A', n(k)), 'B')
    .def('E', 'reflect', c('divide', 'O', 'B', n(l)), 'A')
    .def('T', 'polygon', 'O', 'A', 'B');
  return f.def('p', mode, 'B', 'D').def('q', mode, 'A', 'E');
}

function matches(f: Figure, facts: readonly Fact[]) {
  const [a, b] = [section, edge].map((x) => f.expr(x));
  return facts
    .filter(
      (g) =>
        g.kind === 'parallel' &&
        g.expressions?.some(
          (e) => e.kind === 'call' && e.tool === 'line' && e.args[0]?.kind === 'call',
        ),
    )
    .map((g) => {
      expect(g.expressions).toEqual(expect.arrayContaining([a, b]));
      expect(g.objects.every((id) => f.doc.objects.some((o) => o.id === id))).toBe(true);
      return g;
    });
}

it('checks both orientations and extensions using rational and modular arithmetic', () => {
  const rng = createRng(168);
  const entropy = cryptoSource((b) => webcrypto.getRandomValues(b));
  for (let i = 0; i < 32; i++) {
    const f = drawing(
      6 + rng.nextInt(8),
      (i % 2 ? -1 : 1) * (6 + rng.nextInt(9)),
      ['2/3', '3/5', '-2/5', '4/3'][i % 4] ?? '2/3',
    );
    const rows = matches(f, scan(f));
    expect(rows).toHaveLength(1);
    for (const row of rows) {
      const { doc, id } = withFact(f.doc, row);
      expect(evalClaim(doc, id, registry)).toEqual({ value: 'true', rung: 'exact over Q' });
      const t = testClaim(
        { kind: 'testClaim', regime: 'local', seed: 168, doc, claim: id, n: 4 },
        { registry, entropy, budgetBits: 1 },
      );
      if (t.kind !== 'verdict') throw Error(t.kind);
      expect(t.verdict.kind).toBe('holds');
      expect(t.verdict.rungs).toEqual({ 'exact mod p': 4 });
    }
  }
}, 60000);

it('rejects unequal cuts, repeated endpoints, parallel carriers and marked cuts', () => {
  for (const f of [
    drawing(6, 8, '3/5', '4/5'),
    drawing(6, 8, '0'),
    drawing(6, 8, '1'),
    drawing(6, 8, '3/5').def('U', 'intersect', oa, c('line', 'B', 'D')),
    drawing(5, 2, '2/3'),
    new Figure()
      .point('O', 0, 0)
      .point('A', 6, 0)
      .point('B', 0, 5)
      .point('D', 5, 5)
      .point('E', 3, 4)
      .def('t', 'polygon', 'O', 'A', 'B')
      .def('p', 'line', 'B', 'D')
      .def('q', 'line', 'A', 'E'),
    drawing(6, 8, '2/3').def('U', 'divide', 'O', 'B', n('2/3')),
  ]) {
    expect(matches(f, scan(f))).toEqual([]);
  }
});

it('confirms the proposed line in a regular job without giving it a name', () => {
  const f = drawing(7, 6, '3/7');
  const r = find({ kind: 'find', doc: f.doc, seed: 168, budget: { n: 8 } }, { registry });
  if (r.kind !== 'found') throw Error(r.kind);
  const rows = matches(f, r.facts);
  expect(rows).toHaveLength(1);
  for (const row of r.facts.filter((x) => rows.includes(x))) {
    expect(row.verdict.kind).toBe('holds');
    expect(row.exact).toBe(true);
  }
}, 60000);

it('uses the marked joins and honors shared and pattern limits', () => {
  const f = drawing(5, 3, '2/3', '2/3', 'line');
  expect(matches(f, scan(f))).toHaveLength(1);
  for (const cap of ['patternLimit', 'inlineLimit', 'factLimit']) {
    const r = find(
      { kind: 'find', doc: f.doc, seed: 168, budget: { n: 6, [cap]: 0 } },
      { registry },
    );
    if (r.kind !== 'found') throw Error(r.kind);
    expect(matches(f, r.facts)).toEqual([]);
    expect(
      r.caps.some((x) => x.includes(cap === 'patternLimit' ? 'triangle section' : 'auxiliary')),
    ).toBe(true);
  }
}, 60000);
