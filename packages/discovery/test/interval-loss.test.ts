/** ADR-0158. A positive perturbation can be smaller than a dyadic ulp
 * after a bounded number of operations on admissible inputs. */
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { screenFigure } from '@geomira/claims/screen';
import { expect, it } from 'vitest';
import { c, Figure, n, type Arg, REGISTRY as registry } from '../../claims/test/helpers/build';
import { find } from '../src/find';
import { precisionSteps } from '../src/precision';
import { drain } from '../src/ticking';

const tiny = n('1/10000000000000000000000000');
const raised = c('mul', 'u', 'u');
function example(delta: Arg, sign = 'add', value = tiny) {
  return new Figure()
    .point('O', 0, 0)
    .point('A', 3, 4)
    .def('s', 'sin', value)
    .def('u', 'mul', 's', 's')
    .def('B', 'homothety', 'A', 'O', c(sign, n(1), delta));
}
function interval(f: Figure) {
  const screen = screenFigure(f.doc, registry, 11);
  if ('reason' in screen) throw Error(screen.reason);
  const equal = claimKindRegistry().get('equal');
  if (!equal) throw Error('equal');
  const p = drain(precisionSteps(f.doc, registry, screen.ctx));
  return (a: string, b: string) => p.test(equal, [f.expr(a), f.expr(b)]);
}

function findings(f: Figure, kind = 'equal') {
  const r = find({ kind: 'find', doc: f.doc, seed: 11 }, { registry });
  if (r.kind !== 'found') throw Error(r.kind);
  const lists = [
    r.construction,
    ...r.facts.flatMap((x) => (x.consequences ? [x.consequences] : [])),
  ];
  const hidden = lists.flatMap((x) => [...x.shown, ...(x.remaining ?? [])]);
  return [...r.facts.flatMap((x) => x.chain ?? [x]), ...hidden].filter(
    (x) => x.kind === kind && x.objects.includes(f.id('B')),
  );
}

it('withholds the apparent equality A=B at the default 200 trials', () => {
  const f = example(raised);
  expect(findings(f)).toHaveLength(0);
  expect(interval(f)('A', 'B')).toBe('unavailable');
});

it('protects products, quotients and small trigonometric arguments in either direction', () => {
  const large = n('1000000000000000000000000000000');
  for (const sign of ['add', 'sub'])
    for (const delta of [
      raised,
      c('mul', raised, raised),
      c('div', c('div', 'u', large), large),
      c('sub', n(1), c('cos', 'u')),
      c('mul', c('neg', 'u'), 'u'),
    ]) {
      const f = example(delta, sign);
      expect(interval(f)('A', 'B')).not.toBe('consistent');
      expect(findings(f)).toHaveLength(0);
    }
}, 60000);

it('a zero product stays zero and independent terms remain available', () => {
  const zero = example(raised, 'add', n(0));
  expect(interval(zero)('A', 'B')).toBe('consistent');
  const f = example(raised).def('M', 'midpoint', 'A', 'O').def('N', 'divide', 'O', 'A', n('1/2'));
  expect(interval(f)('M', 'N')).toBe('consistent');
});

it('withholds a smaller displacement made without explicit multiplication', () => {
  // Each degree sine sends (0, 1) into (0, x/50). Composing it still
  // produces a strictly positive number at any finite depth.
  const f = new Figure().point('O', 0, 0).point('A', 3, 4).def('s_0', 'sin', tiny);
  let key = 's_0';
  for (let i = 1; i <= 48; i++) {
    const next = 's_' + String(i);
    f.def(next, 'sin', key);
    key = next;
  }
  f.def('B', 'homothety', 'A', 'O', c('add', n(1), key));
  expect(interval(f)('A', 'B')).not.toBe('consistent');
  expect(findings(f)).toHaveLength(0);
});

it('checks the relative scale before a large divisor erases an offset', () => {
  // x = (sin(70°)·10^30)^4. The two ratios differ from unity by 1/x.
  for (const sign of ['add', 'sub']) {
    const f = new Figure()
      .point('O', 0, 0)
      .point('A', 3, 4)
      .def('u', 'mul', c('sin', n(70)), n('1000000000000000000000000000000'))
      .def('v', 'mul', 'u', 'u')
      .def('x', 'mul', 'v', 'v')
      .def('B', 'homothety', 'A', 'O', c('div', c(sign, 'x', n(1)), 'x'));
    expect(findings(f)).toHaveLength(0);
    expect(interval(f)('A', 'B')).not.toBe('consistent');
  }
});

it('a product of ordinary sines never supplies a false equal-radius class', () => {
  const f = new Figure().point('O', 0, 0).point('A', 3, 4).def('v0', 'sin', n(1));
  for (let i = 1; i <= 6; i++) {
    const previous = 'v' + String(i - 1);
    f.def('v' + String(i), 'mul', previous, previous);
  }
  f.def('B', 'homothety', c('rotate', 'A', 'O', n(73)), 'O', c('add', n(1), 'v6'));
  expect(findings(f, 'length')).toHaveLength(0);
});

it('keeps a tiny cosine correction from turning into equal radii', () => {
  const f = new Figure().point('O', 0, 0).point('A', 3, 4).def('v0', 'sin', n(1));
  for (let i = 1; i <= 5; i++) {
    const previous = 'v' + String(i - 1);
    f.def('v' + String(i), 'mul', previous, previous);
  }
  f.def('B', 'homothety', c('rotate', 'A', 'O', n(73)), 'O', c('cos', 'v5'));
  expect(findings(f, 'length')).toHaveLength(0);
});

it('protects a tiny deviation from each quadrantal extremum in a large angle', () => {
  for (const [fn, base] of [
    ['sin', 91],
    ['sin', 451],
    ['cos', 361],
    ['cos', -359],
  ] as const) {
    // base - cos(t) differs from an extremum by 1 - cos(t), even
    // though each term in the subtraction has ordinary size.
    const factor = c(fn, c('sub', n(base), c('cos', tiny)));
    const f = new Figure()
      .point('O', 0, 0)
      .point('A', 3, 4)
      .def('B', 'homothety', c('rotate', 'A', 'O', n(73)), 'O', factor);
    expect(findings(f, 'length')).toHaveLength(0);
  }
});
