/** ADR-0224. Compare directions after moving equal sides to one point. */
import { expect, it } from 'vitest';
import { evalClaim } from '@geomira/claims/eval-claim';
import { testClaim } from '@geomira/claims/job';
import { createRng } from '@geomira/num/rng';
import { c, Figure, n, REGISTRY as registry } from '../../claims/test/helpers/build';
import { withFact } from '../src/confirm';
import { find } from '../src/find';
import type { Fact } from '../src/types';
import { scan } from './auxiliary-check';

function example(x: number, y: number, mode = '') {
  const f = new Figure()
    .point('A', x - 5, y + 7)
    .point('B', x - 1, y - 1)
    .point('C', x + 3, y + 5)
    .point('O', x + 2, y - 8)
    .point('T', x + 8, y + 4)
    .def('r', 'line', 'O', 'T');
  const a = c('reflect', mode === 'swapped' ? 'B' : 'A', 'r');
  const b = c('reflect', mode === 'swapped' ? 'A' : 'B', 'r');
  if (mode === 'parallel') f.def('D', 'translate', 'C', 'B', 'A');
  else if (mode === 'turn')
    f.def('D', 'translate', 'C', 'O', c('rotate', c('translate', 'A', 'B', 'O'), 'O', n(90)));
  else f.def('D', 'translate', 'C', b, a);
  f.def('s', 'segment', 'A', 'B').def('t', 'segment', 'C', 'D');
  return f;
}

function mirrors(rows: readonly Fact[]) {
  return rows.filter(
    (f) =>
      f.kind === 'equal' &&
      f.expressions?.some((e) => e.kind === 'call' && e.tool === 'reflect') &&
      f.expressions.some((e) => e.kind === 'call' && e.tool === 'translate'),
  );
}

it('finds both orientations of equal segments with a hidden reflection after translation', () => {
  const rng = createRng(22482);
  for (let i = 0; i < 24; i++) {
    const f = example(rng.nextInt(30), rng.nextInt(30), i % 2 === 0 ? '' : 'swapped');
    const matches = mirrors(scan(f));
    expect(matches).toHaveLength(1);
    for (const fact of matches) {
      const w = withFact(f.doc, fact);
      expect(evalClaim(w.doc, w.id, registry)).toEqual({ value: 'true', rung: 'exact over Q' });
      const result = testClaim(
        { kind: 'testClaim', regime: 'local', doc: w.doc, claim: w.id, seed: 22415, n: 6 },
        { registry },
      );
      if (result.kind !== 'verdict') throw Error(result.kind);
      expect(result.verdict.kind).toBe('holds');
    }
  }
}, 60000);

it('does not infer the axis from equal length alone', () => {
  for (const mode of ['turn', 'parallel'])
    expect(mirrors(scan(example(4, 7, mode)))).toHaveLength(0);
});

it('adds no points during search and respects the visible pattern cap', () => {
  const f = example(3, 2);
  const n = f.doc.objects.length;
  for (const patternLimit of [0, 4000]) {
    const r = find(
      { kind: 'find', doc: f.doc, seed: 22411, budget: { n: 9, patternLimit } },
      { registry },
    );
    if (r.kind !== 'found') throw Error(r.kind);
    expect(mirrors(r.facts)).toHaveLength(patternLimit ? 1 : 0);
    if (!patternLimit) expect(r.caps.join(' ')).toContain('reflected displacements');
    expect(f.doc.objects).toHaveLength(n);
  }
}, 60000);

it('skips translations that the mirror fixes or reverses on parallel edges', () => {
  for (const turn of [0, 90]) {
    const f = new Figure()
      .point('A', 1, 3)
      .point('B', 3, 3)
      .point('C', 2, 8)
      .point('O', 0, 0)
      .def('T', 'homothety', c('rotate', c('translate', 'B', 'A', 'O'), 'O', n(turn)), 'O', n(3))
      .def('D', 'translate', 'C', 'B', 'A')
      .def('s', 'segment', 'A', 'B')
      .def('t', 'segment', 'C', 'D')
      .def('h', 'line', 'O', 'T');
    expect(mirrors(scan(f))).toHaveLength(0);
  }
});

it('skips the original endpoint correspondence and an already marked translation', () => {
  const f = new Figure()
    .point('A', 3, 4)
    .point('B', 5, 7)
    .point('O', 0, 0)
    .point('T', 8, 0)
    .def('h', 'line', 'O', 'T')
    .def('C', 'reflect', 'A', 'h')
    .def('D', 'reflect', 'B', 'h')
    .def('s', 'segment', 'A', 'B')
    .def('t', 'segment', 'C', 'D');
  const marked = example(2, 3).def('M', 'translate', 'A', 'B', 'O');
  for (const g of [f, marked]) expect(mirrors(scan(g))).toHaveLength(0);
});

it('does not regenerate a translated endpoint already drawn via a distant point', () => {
  for (const scale of [100000000, 10000000000]) {
    const f = example(0.1, 0);
    const aux = c('translate', 'A', 'B', 'O');
    const h = c('homothety', 'T', 'O', n(scale));
    expect(mirrors(scan(f))).toHaveLength(1);
    f.def('Y', 'translate', c('translate', aux, 'O', h), h, 'O');
    const hits = mirrors(scan(f));
    const id = f.claim('equal', aux, 'Y');
    expect(evalClaim(f.doc, id, registry)).toEqual({ value: 'true', rung: 'exact over Q' });
    expect(hits).toHaveLength(0);
  }
});
