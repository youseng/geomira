/** ADR-0161. Fixed scale arithmetic can conceal a nonzero displacement
 * even when no intermediate value is particularly small. */
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { screenFigure } from '@geomira/claims/screen';
import { expect, it } from 'vitest';
import { c, Figure, n, type Arg, REGISTRY as registry } from '../../claims/test/helpers/build';
import { find } from '../src/find';
import { precisionSteps } from '../src/precision';
import { drain } from '../src/ticking';

const drawing = () => new Figure().point('O', 0, 0).point('A', 3, 4);
const average = (v: Arg) => c('div', c('add', v, c('div', n(1), v)), n(2));
const cubic = (v: Arg) => c('div', c('mul', v, c('sub', n(6), c('mul', v, v))), n(4));
const angle = n('1/10000000000000000000000000');

function inspect(f: Figure, p: Arg = 'A', q: Arg = 'B') {
  const screen = screenFigure(f.doc, registry, 11),
    kind = claimKindRegistry().get('equal');
  if ('reason' in screen || !kind) throw Error('Cannot screen');
  const precision = drain(precisionSteps(f.doc, registry, screen.ctx));
  return precision.test(kind, [f.expr(p), f.expr(q)]);
}

function selected(f: Figure, kind = 'equal') {
  const result = find({ kind: 'find', doc: f.doc, seed: 11 }, { registry });
  if (result.kind !== 'found') throw Error(result.kind);
  const lists = [
    result.construction,
    ...result.facts.flatMap((x) => (x.consequences ? [x.consequences] : [])),
  ];
  const hidden = lists.flatMap((x) => [...x.shown, ...(x.remaining ?? [])]);
  const shown = result.facts.flatMap((x) => x.chain ?? [x]);
  return [...shown, ...hidden].filter((x) => x.kind === kind && x.objects.includes(f.id('B')));
}

function iterate(f: Figure, start: Arg, steps: number, op: (x: Arg) => Arg) {
  f.add('v0', start);
  for (let i = 1; i <= steps; i++) f.add('v' + String(i), op('v' + String(i - 1)));
  return 'v' + String(steps);
}

it('an arithmetic mean of a number and its reciprocal exceeds one unless they coincide', () => {
  for (const exponent of [25, 20]) {
    const f = drawing()
      .def('t', 'cos', n('1/1' + '0'.repeat(exponent)))
      .def('B', 'homothety', 'A', 'O', average('t'));
    expect(selected(f)).toHaveLength(0);
    expect(inspect(f)).not.toBe('consistent');
  }
  const f = drawing();
  expect(inspect(f, 'A', c('homothety', 'A', 'O', average(c('cos', angle))))).not.toBe(
    'consistent',
  );
});

it('iterated averaging never supplies the radius of the unscaled point', () => {
  // vᵢ₊₁ − 1 = (vᵢ − 1)² / (2vᵢ) > 0.
  for (const steps of [8, 7, 12]) {
    const f = drawing();
    const k = iterate(f, c('sin', n(31)), steps, average);
    f.def('B', 'homothety', c('rotate', 'A', 'O', n(73)), 'O', k);
    expect(selected(f, 'length')).toHaveLength(0);
  }
});

it('guards convergence to an irrational limit without close operands', () => {
  // For d = 1−x/√2 in (0,1), the next d equals d²(3−d)/2 in (0,1).
  for (const steps of [9, 8, 13]) {
    const f = drawing();
    const x = iterate(f, c('sin', n(74)), steps, cubic);
    f.def('B', 'homothety', 'A', 'O', c('div', c('mul', x, x), n(2)));
    expect(selected(f)).toHaveLength(0);
    expect(inspect(f)).not.toBe('consistent');
  }
});

it('keeps both balanced products and unequal scaled quotients from losing a displacement', () => {
  for (const step of [
    (x: Arg) => c('mul', x, c('sub', n(2), x)),
    (x: Arg) => c('div', c('add', c('mul', n(3), c('mul', x, x)), n(3)), c('mul', n(6), x)),
  ]) {
    const f = drawing();
    const x = iterate(f, c('sin', n(31)), 10, step);
    f.def('B', 'homothety', 'A', 'O', x);
    expect(inspect(f)).not.toBe('consistent');
  }
});

it('also rejects a geometric average via an inversion followed by a midpoint', () => {
  for (const count of [1, 8]) {
    const f = drawing().def('w', 'circle', 'O', 'A').def('i', 'inversion', 'w');
    const x = iterate(
      f,
      c('homothety', 'A', 'O', count === 1 ? c('cos', angle) : c('sin', n(31))),
      count,
      (p) => c('midpoint', p, c('apply', 'i', p)),
    );
    expect(inspect(f, 'A', x)).not.toBe('consistent');
  }
});

it('retains elementary identities, exact arithmetic and unrelated points', () => {
  const f = drawing();
  const x = iterate(f, n(1), 36, average);
  f.def('B', 'homothety', 'A', 'O', x);
  const r = iterateUnrelated(f);
  expect(inspect(f)).toBe('consistent');
  expect(inspect(f, 'A', r)).toBe('consistent');
  function iterateUnrelated(g: Figure) {
    g.def('a', 'sin', n(17)).def('b', 'cos', n(17));
    const u = c('add', c('mul', 'a', 'a'), c('mul', 'b', 'b'));
    return c('homothety', 'A', 'O', u);
  }
});

it('isolates long inexact expressions while keeping their independent subexpressions', () => {
  for (let base = 11; base < 40; base++) {
    if (base === 30) continue;
    const f = drawing();
    const end = iterate(f, c('sin', n(base)), 11, average);
    f.def('B', 'homothety', 'A', 'O', end).def('C', 'homothety', 'A', 'O', 'v0');
    expect(inspect(f)).toBe('unavailable');
    expect(inspect(f, 'C', c('homothety', 'A', 'O', c('sin', n(base))))).toBe('consistent');
    expect(inspect(f, 'A', c('midpoint', 'A', 'A'))).toBe('consistent');
  }
});

it('checks the distance to each extremum on either side of the maximum or minimum', () => {
  for (const side of ['add', 'sub'])
    for (const base of [0, 90, 180, 270]) {
      const s = base % 180 === 0 ? 'cos' : 'sin';
      const f = drawing()
        .def('y', s, c(side, n(base), angle))
        .def('B', 'homothety', 'A', 'O', base < 180 ? 'y' : c('neg', 'y'));
      expect(inspect(f)).toBe('unavailable');
    }
});
