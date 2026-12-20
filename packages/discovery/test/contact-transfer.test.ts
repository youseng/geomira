/** ADR-0226. Transfer tangency through two intersecting circles. */
import { expect, it } from 'vitest';
import { evalClaim } from '@geomira/claims/eval-claim';
import { testClaim } from '@geomira/claims/job';
import { createRng } from '@geomira/num/rng';
import { c, Figure, n, REGISTRY as registry } from '../../claims/test/helpers/build';
import { withFact } from '../src/confirm';
import { find } from '../src/find';
import type { Fact } from '../src/types';
import { scan } from './auxiliary-check';

function pair(x: number, y: number, ratio: string, mode = '', j = 1) {
  const f = new Figure().point('U', x, y).point('V', x + 9, y + j);
  if (mode === 'free') f.point('P', x + 3, y + j / 3);
  else if (mode === 'away') f.point('P', x + 2, y + 5);
  else f.def('P', 'on', c('line', 'U', 'V'), n(ratio));
  const sign = Math.sign(j);
  return f
    .def('r', 'circle', 'U', 'P')
    .def('s', 'circle', 'V', 'P')
    .def('A', 'on', 'r', n(2 * sign), n(5))
    .def('D', 'on', 'r', n(-4 * sign), n(3))
    .def('B', 'on', 's', n(sign), n(3))
    .def('C', 'on', 's', n((mode === 'same' ? 1 : -2) * sign), n(3));
}

function tangencies(rows: readonly Fact[]) {
  return rows.filter(
    (f) =>
      f.kind === 'tangent' &&
      f.expressions?.every((e) => e.kind === 'call' && e.tool === 'circumcircle'),
  );
}

it('checks both pairings and both kinds of contact with rational gliders and mirrors', () => {
  const rng = createRng(22601);
  for (let i = 0; i < 36; i++) {
    const ratio = i % 2 === 0 ? '1/3' : '-2/5';
    const f = pair(
      rng.nextInt(10),
      rng.nextInt(10),
      ratio,
      '',
      (1 + rng.nextInt(5)) * (i % 3 === 0 ? -1 : 1),
    );
    const hits = tangencies(scan(f));
    expect(hits).toHaveLength(2);
    for (const h of hits) {
      const w = withFact(f.doc, h);
      expect(evalClaim(w.doc, w.id, registry)).toEqual({ value: 'true', rung: 'exact over Q' });
      const result = testClaim(
        { kind: 'testClaim', regime: 'local', doc: w.doc, claim: w.id, seed: 2267, n: 5 },
        { registry },
      );
      if (result.kind !== 'verdict') throw Error(result.kind);
      expect(result.verdict.kind).toBe('holds');
    }
  }
}, 60000);

it('requires a known contact on the center line, distinct marks and unmarked second points', () => {
  for (const mode of ['free', 'away', 'same'])
    expect(tangencies(scan(pair(0, 1, '1/3', mode, 3)))).toHaveLength(0);
  const f = pair(5, 2, '1/3').def(
    'Q',
    'other',
    c('circumcircle', 'A', 'B', 'P'),
    c('circumcircle', 'C', 'D', 'P'),
    'P',
  );
  expect(tangencies(scan(f))).toHaveLength(1);
});

it('keeps both checked pairs in the configuration fold and respects the pattern cap', () => {
  const f = pair(2, 7, '1/3');
  for (const patternLimit of [0, 4000]) {
    const r = find(
      { kind: 'find', doc: f.doc, seed: 22631, budget: { n: 10, patternLimit } },
      { registry },
    );
    if (r.kind !== 'found') throw Error(r.kind);
    const t = r.facts.filter((x) => x.standard?.name === 'Transfer of tangency');
    expect(t).toHaveLength(patternLimit ? 2 : 0);
    for (const item of t) {
      expect(item.tier).toBe(4);
      expect(item.verdict.tally.true).toBe(10);
      const group = item.consequences;
      if (group)
        for (const fact of [...group.shown, ...(group.remaining ?? [])]) {
          const w = withFact(f.doc, fact);
          expect(evalClaim(w.doc, w.id, registry).value).toBe('true');
        }
    }
    if (!patternLimit) expect(r.caps.join(' ')).toContain('transfers of tangency');
  }
}, 60000);

it('does not use the equal tangent directions if either crossing circle collapses', () => {
  const f = pair(0, 0, '1/3').def('H', 'other', 's', c('line', 'A', 'P'), 'P');
  for (const row of tangencies(scan(f))) {
    const w = withFact(f.doc, row);
    expect(evalClaim(w.doc, w.id, registry).value).toBe('true');
    const first = row.expressions?.[0];
    if (first?.kind !== 'call') throw Error('No first circle');
    const q = first.args[2];
    if (q?.kind !== 'call') throw Error('No second intersection');
    for (const circle of q.args.slice(0, 2)) {
      if (circle.kind !== 'call') throw Error('No crossing circle');
      const ends = circle.args.flatMap((a) => (a.kind === 'ref' ? [a.id] : []));
      expect(ends.includes(f.id('A')) && ends.includes(f.id('H'))).toBe(false);
    }
  }
});

// Equal sums of the stereographic parameters give equal tangents at P.
// In floating point, other() can return a visibly separate near-copy.
function repeated(scale: number) {
  return new Figure()
    .point('J', 1, 0)
    .point('K', -1, 0)
    .def('U', 'homothety', 'J', 'K', n(scale))
    .def('V', 'homothety', 'K', 'J', n(scale))
    .def('P', 'midpoint', 'U', 'V')
    .def('r', 'circle', 'U', 'P')
    .def('s', 'circle', 'V', 'P')
    .def('A', 'on', 'r', n(880), n(1000))
    .def('D', 'on', 'r', n(882), n(1000))
    .def('B', 'on', 's', n(753), n(1000))
    .def('C', 'on', 's', n(751), n(1000));
}

it('does not describe a double root as a second contact', () => {
  for (const scale of [40001, 400001, 4000001]) {
    const f = repeated(scale);
    const r = find({ kind: 'find', doc: f.doc, seed: 22631, budget: { n: 12 } }, { registry });
    if (r.kind !== 'found') throw Error(r.kind);
    const other = c(
      'other',
      c('circumcircle', 'A', 'B', 'P'),
      c('circumcircle', 'C', 'D', 'P'),
      'P',
    );
    const id = f.claim('equal', other, 'P');
    expect(evalClaim(f.doc, id, registry)).toEqual({ value: 'true', rung: 'exact over Q' });
    for (const h of r.facts.filter((x) => x.standard?.name === 'Transfer of tangency')) {
      const circle = h.expressions?.[0];
      if (circle?.kind !== 'call') throw Error('Missing contact circle');
      const q = circle.args[2];
      if (q?.kind !== 'call') throw Error('Missing contact point');
      const t = withFact(f.doc, { ...h, kind: 'equal', expressions: [q, f.expr('P')] });
      expect(evalClaim(t.doc, t.id, registry)).toEqual({ value: 'false', rung: 'exact over Q' });
    }
  }
}, 60000);
