/** ADR-0178. A reflected chord endpoint supplies an unnamed triangle. */
import { webcrypto } from 'node:crypto';
import { evalClaim } from '@geomira/claims/eval-claim';
import { testClaim } from '@geomira/claims/job';
import { createRng, cryptoSource } from '@geomira/num/rng';
import { expect, it } from 'vitest';
import { c, Figure, n, near, REGISTRY as registry } from '../../claims/test/helpers/build';
import { withFact } from '../src/confirm';
import { find } from '../src/find';
import type { Fact } from '../src/types';
import { scan } from './auxiliary-check';
import { checkHidden, statement } from './configuration-library-helpers';

const mirror = c('reflect', 'T', 'M');
function matches(f: Figure, rows: readonly Fact[]) {
  const expr = f.expr(c('circumcenter', 'B', mirror, 'T'));
  return rows
    .filter(
      (x) =>
        x.kind === 'equal' &&
        x.expressions?.some((e) => e.kind === 'call' && e.tool === 'circumcenter'),
    )
    .map((x) => {
      expect(x.expressions).toEqual([f.expr('O'), expr]);
      return x;
    });
}

function projected(x: number, y: number) {
  return new Figure()
    .point('B', -5, 3)
    .point('T', 5, -3)
    .point('P', x, y)
    .def('w', 'diameter_circle', 'B', 'T')
    .def('O', 'center', 'w')
    .def('M', 'foot', 'O', 'T', 'P');
}

it('checks a reflected endpoint on either side of an oblique diameter', () => {
  const rng = createRng(17801);
  const entropy = cryptoSource((b) => webcrypto.getRandomValues(b));
  for (let i = 0; i < 32; i++) {
    const f = projected(1 + rng.nextInt(4), (i % 2 ? 1 : -1) * (6 + rng.nextInt(14)));
    const rows = matches(f, scan(f));
    expect(rows).toHaveLength(1);
    for (const row of rows) {
      const { doc, id } = withFact(f.doc, row);
      expect(evalClaim(doc, id, registry)).toEqual({ value: 'true', rung: 'exact over Q' });
      const t = testClaim(
        { kind: 'testClaim', regime: 'local', seed: 178, doc, claim: id, n: 4 },
        { registry, entropy, budgetBits: 1 },
      );
      if (t.kind !== 'verdict') throw Error(t.kind);
      expect(t.verdict.kind).toBe('holds');
      expect(t.verdict.rungs).toEqual({ 'exact mod p': 4 });
    }
    f.def('Y', 'reflect', 'T', 'M').def('J', 'circumcenter', 'B', 'Y', 'T');
    checkHidden(f, [statement(f, ['equal', 'O', 'J'])]);
    expect(matches(f, scan(f))).toEqual([]);
  }
}, 60000);

function section(x: number, y: number) {
  return new Figure()
    .point('B', 0, 7)
    .point('O', 0, 0)
    .point('M', x, y)
    .def('w', 'circle', 'O', 'B')
    .def('T', 'intersect', c('perp', 'M', c('line', 'M', 'O')), 'w', near('B'));
}
it('recognizes a perpendicular section with either orientation and a numeric check', () => {
  for (let i = 0; i < 32; i++) {
    const f = section((i % 2 ? 1 : -1) * (1 + (i % 4)), 1 + (i % 3));
    const rows = matches(f, scan(f));
    expect(rows).toHaveLength(1);
    for (const row of rows) {
      const w = withFact(f.doc, row);
      expect(evalClaim(w.doc, w.id, registry).value).toBe('true');
    }
  }
}, 60000);

it('requires two radii, a real perpendicular and a new finite triangle', () => {
  const shared = () =>
    new Figure().point('B', 0, 5).point('O', 0, 0).point('M', 3, 0).point('T', 3, 4);
  for (const f of [
    section(0, 0),
    section(7, 0),
    section(11, 2),
    projected(-5, 3),
    projected(8, 2),
    shared().def('w', 'circle', 'O', 'B'),
    shared().def('n', 'perp', 'M', c('line', 'O', 'M')),
  ]) {
    expect(matches(f, scan(f))).toEqual([]);
  }
});

it('reports only checked configuration members under the ordinary caps', () => {
  for (const [budget, expected] of [
    [{ n: 10 }, 1],
    [{ n: 10, patternLimit: 0 }, 0],
    [{ n: 10, inlineLimit: 0 }, 0],
    [{ n: 10, factLimit: 0 }, 0],
  ] as const) {
    const f = section(3, 1);
    const r = find({ kind: 'find', doc: f.doc, seed: 178, budget }, { registry });
    if (r.kind !== 'found') throw Error(r.kind);
    const rows = matches(f, r.facts);
    expect(rows).toHaveLength(expected);
    for (const row of r.facts.filter((x) => rows.includes(x))) {
      expect(row.tier).toBe(4);
      expect(row.standard?.name).toBe('Reflected chord');
      expect(row.verdict.kind).toBe('holds');
    }
  }
}, 60000);

it('skips a third mark that currently coincides with either chord endpoint', () => {
  for (const side of [1, -1]) {
    for (const w of [0, '1/1000000000000', 3 * side]) {
      for (const first of [false, true]) {
        const f = new Figure().point('O', 0, 0).point('T', 5, 0).def('w', 'circle', 'O', 'T');
        const add = () => f.def('U', 'on', 'w', n(w === 3 * side ? 4 : 1), n(w));
        if (first) add();
        f.def('B', 'on', 'w', n(2), n(-side));
        if (!first) add();
        f.point('P', 2, 4 * side).def('M', 'foot', 'O', 'T', 'P');
        const rows = matches(f, scan(f));
        expect(rows).toHaveLength(1);
        for (const row of rows) {
          const { doc, id } = withFact(f.doc, row);
          expect(evalClaim(doc, id, registry).value).toBe('true');
        }
      }
    }
  }
}, 60000);
