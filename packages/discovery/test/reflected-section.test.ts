/** ADR-0223. A mirror image and the point where a secant cuts the mirror. */
import { expect, it } from 'vitest';
import { evalClaim } from '@geomira/claims/eval-claim';
import { createRng } from '@geomira/num/rng';
import { c, Figure, n, REGISTRY as registry } from '../../claims/test/helpers/build';
import { withFact } from '../src/confirm';
import { find } from '../src/find';
import type { Fact } from '../src/types';
import { scan } from './auxiliary-check';

function example(x: number, y: number, s: number, order: boolean, off = 0, free = false) {
  const f = new Figure().point('B', x - 5 * s, y).point('C', x + 5 * s, y);
  const o = c('midpoint', 'B', 'C');
  const h = c('rotate', 'C', o, n(90));
  function mark(name: string, a: number, b: number) {
    const u = c('homothety', 'C', o, n(String(a) + '/5'));
    const v = c('homothety', h, o, n(String(b) + '/5'));
    f.def(name, 'translate', u, o, v);
  }
  mark('U', 2, 2);
  mark('V', -3, -3);
  mark('T', 1, -2);
  mark('W', 1, 4);
  if (free) f.point('X', x + s, y + 3 * s);
  else mark('X', 1 + off, 3);
  const l = c('line', 'U', 'V');
  const m = c('line', 'T', 'W');
  if (order) f.def('h', 'line', 'V', 'U').def('a', 'perp_bisector', 'C', 'B');
  else f.def('D', 'divide', 'B', 'C', n('1/3')).def('E', 'reflect', 'D', c('midpoint', 'B', 'C'));
  return order ? f.def('P', 'intersect', m, 'h') : f.def('P', 'intersect', l, m);
}

function candidate(rows: readonly Fact[], f: Figure) {
  return rows.filter(
    (r) =>
      r.kind === 'concyclic' &&
      r.expressions?.some((e) => e.kind === 'call' && e.tool === 'reflect') &&
      r.expressions.some((e) => e.kind === 'call' && e.tool === 'intersect') &&
      ['X', 'U'].every((x) => r.expressions?.some((e) => e.kind === 'ref' && e.id === f.id(x))),
  );
}

it('tests both unnamed points together on either order of the two carriers', () => {
  const rng = createRng(2233);
  for (let i = 0; i < 24; i++) {
    const s = (i % 3 === 1 ? -1 : 1) * (1 + rng.nextInt(9));
    const f = example(rng.nextInt(10), rng.nextInt(12), s, i % 2 === 0);
    const rows = candidate(scan(f), f);
    expect(rows).toHaveLength(1);
    for (const row of rows) {
      const w = withFact(f.doc, row);
      expect(evalClaim(w.doc, w.id, registry)).toEqual({ value: 'true', rung: 'exact over Q' });
    }
  }
});

it('rejects a shifted point, a marked reflection and a marked intersection', () => {
  const shift = example(7, -2, 3, true, 1);
  const marked = example(7, -2, 3, false).def('R', 'reflect', 'P', c('perp_bisector', 'B', 'C'));
  const cut = example(7, -2, 3, true).def('M', 'midpoint', 'B', 'C');
  for (const f of [shift, marked, cut]) expect(candidate(scan(f), f)).toEqual([]);
});

it('keeps a numerical coincidence out of the findings and respects the pattern cap', () => {
  const f = example(0, 0, 1, false, 0, true);
  for (const patternLimit of [0, 4000]) {
    const r = find(
      { kind: 'find', doc: f.doc, seed: 22313, budget: { n: 8, patternLimit } },
      { registry },
    );
    if (r.kind !== 'found') throw Error(r.kind);
    expect(candidate(r.facts, f)).toEqual([]);
    if (!patternLimit) expect(r.caps.some((s) => s.includes('cuts on symmetry axes'))).toBe(true);
  }
}, 60000);

it('rejects a mirror cut that coincides with an independently constructed mark', () => {
  for (const scale of [100000000, 10000000000]) {
    const f = example(0.1, 0, 1, true);
    const h = c('homothety', 'C', 'B', n(scale));
    expect(candidate(scan(f), f)).toHaveLength(1);
    f.def('Y', 'translate', c('translate', c('midpoint', 'B', 'C'), 'B', h), h, 'B');
    const hits = candidate(scan(f), f);
    const id = f.claim('equal', c('intersect', 'h', 'a'), 'Y');
    expect(evalClaim(f.doc, id, registry)).toEqual({ value: 'true', rung: 'exact over Q' });
    expect(hits).toHaveLength(0);
  }
});
