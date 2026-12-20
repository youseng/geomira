/** ADR-0218. A second point on each of two secants through a common vertex. */
import { evalClaim } from '@geomira/claims/eval-claim';
import { testClaim } from '@geomira/claims/job';
import { createRng } from '@geomira/num/rng';
import { expect, it } from 'vitest';
import { c, Figure, n, near, REGISTRY as registry } from '../../claims/test/helpers/build';
import { withFact } from '../src/confirm';
import { find } from '../src/find';
import { type Fact } from '../src/types';
import { scan } from './auxiliary-check';

function drawing(x: number, y: number, carrier: string, center = 'B', radius = 6, height = 11) {
  const f = new Figure()
    .point('A', -2, 0)
    .point('B', 2, 0)
    .point('P', x, height)
    .point('Q', y, -12)
    .def('X', 'midpoint', 'A', 'B')
    .def('w', 'circle', 'A', n(6));
  const left = c(carrier, 'X', 'P');
  const right = c(carrier, 'X', 'Q');
  const u = c('circle', center, n(radius));
  if (carrier === 'ray') f.def('l', 'ray', 'X', 'P');
  return f
    .def('K', 'intersect', carrier === 'ray' ? 'l' : left, 'w', near('P'))
    .def('L', 'intersect', u, right, near('Q'));
}
function pairs(rows: readonly Fact[]) {
  return rows.filter(
    (r) =>
      r.kind === 'concyclic' &&
      r.expressions?.filter((e) => e.kind === 'call' && e.tool === 'other').length === 2,
  );
}

it('checks the two second intersections on full carriers, in either argument order', () => {
  const rng = createRng(21801);
  for (let i = 0; i < 24; i++) {
    const side = i % 2 ? 1 : -1;
    const mode = ['segment', 'ray', 'line'][i % 3] ?? 'line';
    const f = drawing(side * (4 + rng.nextInt(5)), side * (2 + rng.nextInt(7)), mode);
    const matches = pairs(scan(f));
    expect(matches).toHaveLength(1);
    for (const m of matches) {
      expect(m.expressions).toEqual(
        expect.arrayContaining([
          f.expr(c('other', c('line', 'X', 'P'), 'w', 'K')),
          f.expr(c('other', c('line', 'X', 'Q'), c('circle', 'B', n(6)), 'L')),
          f.expr('K'),
          f.expr('L'),
        ]),
      );
      const { doc, id } = withFact(f.doc, m);
      expect(evalClaim(doc, id, registry).value).toBe('true');
      const check = testClaim(
        { kind: 'testClaim', regime: 'local', seed: 218, doc, claim: id, n: 8 },
        { registry },
      );
      if (check.kind !== 'verdict') throw Error(check.kind);
      expect(check.verdict.kind).toBe('holds');
    }
  }
}, 60000);

it('rejects a single circle, unequal powers and a previously drawn second endpoint', () => {
  for (const f of [
    drawing(8, 7, 'segment', 'A'),
    drawing(8, 7, 'segment', 'B', 5),
    drawing(8, 7, 'segment').def('H', 'other', c('line', 'P', 'X'), 'w', 'K'),
  ])
    expect(pairs(scan(f))).toEqual([]);
});

it('retains the nested expressions and does not edit the source document', () => {
  const f = drawing(8, 7, 'segment');
  const count = f.doc.objects.length;
  const r = find({ kind: 'find', doc: f.doc, seed: 21802, budget: { n: 12 } }, { registry });
  if (r.kind !== 'found') throw Error(r.kind);
  const facts = pairs(r.facts);
  expect(facts).toHaveLength(1);
  expect(facts[0]?.objects.every((id) => f.doc.objects.some((o) => o.id === id))).toBe(true);
  expect(f.doc.objects).toHaveLength(count);
}, 60000);

it('stops at the shared search, result and pattern limits', () => {
  const f = drawing(7, 5, 'line');
  for (const cap of ['inlineLimit', 'patternLimit', 'factLimit']) {
    const r = find(
      { kind: 'find', doc: f.doc, seed: 21803, budget: { n: 6, [cap]: 0 } },
      { registry },
    );
    if (r.kind !== 'found') throw Error(r.kind);
    expect(pairs(r.facts)).toEqual([]);
    const message = cap === 'patternLimit' ? 'second intersections of secants' : 'auxiliary';
    expect(r.caps.some((s) => s.includes(message))).toBe(true);
  }
}, 60000);

it('recognizes a second secant intersection already marked through a large translation', () => {
  for (const scale of [100000000, 10000000000]) {
    const f = drawing(-4, 7, 'line', 'B', 6, -12);
    const cut = c('other', c('line', 'X', 'P'), 'w', 'K');
    const h = c('homothety', 'B', 'A', n(scale));
    expect(pairs(scan(f))).toHaveLength(1);
    f.def('Y', 'translate', c('translate', cut, 'A', h), h, 'A');
    const hits = pairs(scan(f));
    const id = f.claim('equal', cut, 'Y');
    expect(evalClaim(f.doc, id, registry)).toEqual({ value: 'true', rung: 'exact over Q' });
    expect(hits).toHaveLength(0);
  }
});
