/** ADR-0112. Positive lengths, fixed rational factors and the single scale of a similarity. */
import { describe, expect, it } from 'vitest';
import { Figure, n, REGISTRY } from '../../claims/test/helpers/build';
import { find } from '../src/find';
import { inspectHidden } from '../src/inspect';
import { drain } from '../src/ticking';
import { figures } from './configuration-library-helpers';
import { audit, checked, excluded, fact, mutants, read, trace } from './ratio-helpers';

function chain(f: Figure) {
  return f
    .def('M', 'midpoint', 'A', 'B')
    .def('N', 'midpoint', 'A', 'M')
    .def('X', 'homothety', 'N', 'A', n('-14/15'))
    .def('h', 'homothety', 'A', n('25/21'))
    .def('Y', 'apply', 'h', 'X');
}

describe('composition of length ratios (ADR-0112)', () => {
  it('multiplies, inverts and cancels exact prime powers on both orientations of a triangle', () => {
    for (const f of figures(112)) {
      const k = read(chain(f));
      for (const goal of [
        fact(f, 'length', 'A Y B A', '5/18'),
        fact(f, 'ratio_value', 'A B Y A', '18/5'),
        fact(f, 'ratio', 'B A M A M A A N'),
        fact(f, 'length_product', 'A M M A N A B A'),
      ]) {
        const d = trace(k, goal);
        expect(d.parents).toEqual([]);
        expect(k.explainCurrent(goal)).toEqual(d);
        audit(f, goal);
      }
      excluded(k, fact(f, 'ratio_value', 'A B Y A', '18/7'));
      excluded(k, fact(f, 'length', 'A Y B A', '-5/18'));
    }
  });

  it('uses the same scale for the declared and constructed image pairs of a spiral', () => {
    for (const f of figures(311, true)) {
      f.def('s', 'spiral', 'A', 'B', 'C', 'D')
        .def('P', 'midpoint', 'A', 'C')
        .def('Q', 'apply', 's', 'P')
        .def('R', 'spiral', 'D', 'A', 'B', 'C', 'D');
      const k = read(f);
      for (const goal of [
        fact(f, 'ratio', 'C Q A P D C B A'),
        fact(f, 'ratio', 'D R B D C D A B'),
        fact(f, 'length_product', 'P A D C B A Q C'),
      ]) {
        const d = trace(k, goal);
        expect(d.steps.some((s) => s.rule.includes('similarity'))).toBe(true);
        audit(f, goal);
      }
      excluded(k, fact(f, 'ratio', 'A P Q C D C B A'));
    }
  });

  it('keeps the map definition when one image uses inline syntax', () => {
    const f = new Figure()
      .point('A', 1, 3)
      .point('B', 6, -2)
      .point('O', 1, 0)
      .def('h', 'homothety', 'O', n(-3))
      .def('X', 'apply', 'h', 'A')
      .def('Y', 'homothety', 'B', 'O', n(-3))
      .def('Z', 'homothety', 'B', 'O', n(3));
    const k = read(f);
    const goal = fact(f, 'ratio_value', 'X Y A B', 3);
    const d = trace(k, goal);
    expect(d.steps.some((s) => s.rule === 'Same definition')).toBe(true);
    audit(f, goal);
    excluded(k, fact(f, 'ratio_value', 'X Z A B', 3));
  });

  it('a changing homothety relates two scaled lengths but supplies no observed constant', () => {
    const f = new Figure()
      .point('A', 0, 0)
      .point('B', 6, 0)
      .point('C', 1, 3)
      .def('t', 'param', n(1), n(3), n(2))
      .def('s', 'homothety', 'A', 't')
      .def('X', 'apply', 's', 'B')
      .def('Y', 'apply', 's', 'C');
    const k = read(f);
    const goal = fact(f, 'ratio', 'A X A B X Y B C');
    trace(k, goal);
    audit(f, goal);
    const accidental = fact(f, 'length', 'A X A B', 2);
    expect(checked(f, accidental).value).toBe('true');
    excluded(k, accidental);
    excluded(k, fact(f, 'ratio_value', 'B C X Y', '1/2'));
    mutants(f, k, goal);
  });

  it('keeps equal radii and midpoint evidence through a nontrivial rational scale', () => {
    const f = chain(new Figure().point('A', 0, 0).point('B', 5, 1).point('C', 5, 2));
    f.def('w', 'circle', 'A', 'Y').def('Z', 'on', 'w', n(2), n(3));
    const k = read(f);
    const goal = fact(f, 'ratio_value', 'Z A A B', '5/18');
    const d = trace(k, goal);
    expect(d.steps.map((s) => s.rule)).toContain('Equal radii');
    expect(d.steps.map((s) => s.rule)).toContain('By construction (midpoint)');
    audit(f, goal);
    mutants(f, k, goal);
    for (const value of ['0', '1', '-1', '1/5', '2/7', '5/17', '0.2777777777777778'])
      excluded(k, fact(f, 'ratio_value', 'Z A A B', value));
  });

  it('rejects zero segments, unavailable terms, sums and accidental scale matches', () => {
    const f = new Figure()
      .point('A', 0, 0)
      .point('B', 2, 0)
      .point('C', 0, 1)
      .point('D', 4, 1)
      .point('E', '4.00000000000001', 1)
      .point('F', 2, 0)
      .def('X', 'homothety', 'B', 'A', n(0))
      .def('M', 'midpoint', 'A', 'B');
    const k = read(f);
    for (const goal of [
      fact(f, 'length', 'C D A B', 2),
      fact(f, 'ratio_value', 'C E A B', 2),
      fact(f, 'ratio', 'B F A B B F A B'),
      fact(f, 'ratio', 'A B F B A B F B'),
      fact(f, 'length_product', 'B F A B A B F B'),
      fact(f, 'ratio', 'A B A X X B F B'),
      fact(f, 'length_sum', 'A M M B A B'),
    ])
      excluded(k, goal);
  });

  it('lists and independently checks a composed construction equality inside the finder', () => {
    const f = new Figure()
      .point('A', 0, 0)
      .point('B', 5, 2)
      .def('X', 'homothety', 'B', 'A', n('3/2'))
      .def('Y', 'homothety', 'X', 'A', n('4/3'));
    const result = find(
      { kind: 'find', doc: f.doc, seed: 14, budget: { n: 12 } },
      { registry: REGISTRY },
    );
    if (result.kind !== 'found') throw new Error(result.kind);
    const all = [...result.construction.shown, ...(result.construction.remaining ?? [])];
    const index = all.findIndex(
      (x) =>
        x.kind === 'length' &&
        x.args[4] &&
        'lit' in x.args[4] &&
        x.args[4].lit.num === 2n &&
        x.objects.includes(f.id('Y')) &&
        x.objects.includes(f.id('B')),
    );
    expect(index).toBeGreaterThanOrEqual(0);
    const inspected = drain(
      inspectHidden(f.doc, result, { owner: 'construction', index }, { registry: REGISTRY }),
    );
    expect(inspected).toMatchObject({
      derivation: { rule: 'ratio', parents: [] },
      verdict: { kind: 'holds' },
    });
  });
});
