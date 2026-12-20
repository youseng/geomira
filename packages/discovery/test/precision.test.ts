import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { evalContextFor } from '@geomira/kernel/context';
import { createRng } from '@geomira/num/rng';
import { c, Figure, n, other, REGISTRY as registry } from '../../claims/test/helpers/build';
import { asFact } from '../src/confirm';
import { makeCandidate } from '../src/candidates';
import { checkFact } from '../src/local-check';
import { precisionSteps } from '../src/precision';
import { drain } from '../src/ticking';
import { expect, it } from 'vitest';

const kinds = claimKindRegistry();

function kind(name: string) {
  const k = kinds.get(name);
  if (!k) throw new Error(name);
  return k;
}

function check(f: Figure) {
  const ctx = evalContextFor(f.doc);
  if (!ctx.ok) throw new Error(ctx.reason);
  return drain(precisionSteps(f.doc, registry, ctx.ctx));
}

it('rejects only the false rotation under translation, reflection and changes of scale', () => {
  const rng = createRng(3539);
  for (let i = 0; i < 60; i++) {
    const f = new Figure()
      .point('O', rng.nextInt(100), rng.nextInt(100))
      .point('A', 200 + rng.nextInt(20000), rng.nextInt(20000))
      .def('B', 'rotate', 'A', 'O', n(i % 2 ? -60 : 60))
      .def('X', 'rotate', 'A', 'O', n((i % 2 ? '-' : '') + '60.00000000000000000000001'));
    const p = check(f);
    const test = (name: string) =>
      p.test(
        kind('length'),
        ['O', 'A', 'A', name, n(1)].map((x) => f.expr(x)),
      );
    expect(test('B')).toBe('consistent');
    expect(test('X')).toBe('excluded');
  }
});

it('checks order, degeneracy, selectors, and inline constructions on the same drawing', () => {
  const f = new Figure()
    .point('O', 0, 0)
    .point('A', '0.01', 0)
    .def('l', 'line', 'O', 'A')
    .def('r', 'ray', 'O', 'A')
    .def('c', 'circle', 'O', n('0.01'))
    .def('B', 'intersect', 'l', 'c', other('A'));
  const p = check(f);
  const args = (...names: string[]) => names.map((x) => ({ id: f.id(x) }));
  expect(p.test(kind('on'), args('B', 'c'))).toBe('consistent');
  expect(p.test(kind('on'), args('B', 'r'))).toBe('excluded');
  expect(p.test(kind('equal'), [f.expr('B'), f.expr(c('homothety', 'A', 'O', n(-1)))])).toBe(
    'consistent',
  );
  expect(p.test(kind('length'), [...args('O', 'O', 'A', 'A'), { lit: n(1).value }])).toBe(
    'excluded',
  );
  expect(p.test(kind('equal'), [{ id: -1 }, f.expr('A')])).toBe('unavailable');
  expect(p.test(kind('on'), args('A', 'O'))).toBe('unavailable');
});

it('checks the whole displayed link even when it bypassed ordinary screening', () => {
  const f = new Figure()
    .point('O', 0, 0)
    .def('A', 'on', c('circle', 'O', n(1)), n(60))
    .def('B', 'on', c('circle', 'O', n('1.000000000001')), n(70));
  const fact = asFact(
    makeCandidate(kind('length'), [
      ...['O', 'B', 'O', 'A'].map((x) => ({ id: f.id(x) })),
      { lit: n(1).value },
    ]),
  );
  const job = { kind: 'find' as const, doc: f.doc, seed: 265 };
  const result = drain(checkFact({ job, env: { registry }, kinds, n: 12 }, fact, 0));
  expect(result).toBe('separated at higher precision');
});
