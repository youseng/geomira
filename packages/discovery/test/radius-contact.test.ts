/** Internal and external tangency from the center distance (ADR-0145). */
import { evalClaim } from '@geomira/claims/eval-claim';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { createRng } from '@geomira/num/rng';
import { expect, it } from 'vitest';
import { c, Figure, n, near, type Arg, type Sel } from '../../claims/test/helpers/build';
import { withFact } from '../src/confirm';
import { knowledgeSteps } from '../src/derive';
import { drain } from '../src/ticking';
import { REGISTRY as registry } from './helpers';

const kinds = claimKindRegistry();

function inspect(f: Figure) {
  const k = drain(knowledgeSteps(f.doc, registry, kinds));
  return (kind: string, a: string, b: string) => {
    const goal = { kind, args: [a, b].map((t) => ({ id: f.id(t) })) };
    const test = withFact(f.doc, goal);
    const checked = evalClaim(test.doc, test.id, registry);
    const d = k.explain(goal);
    if (d) expect(checked.value, [a, b].join(' ')).toBe('true');
    return { d, checked };
  };
}

const far = (name: string): Sel => ({ sel: (f) => ({ kind: 'far_from', p: f.expr(name) }) });

function sample(
  x: number,
  y: number,
  scale: number,
  mode: 'external' | 'internal' | 'wrong' | 'accidental' | 'undefined',
  glider: boolean,
) {
  const k = Math.abs(scale);
  const f = new Figure()
    .point('P', x, y)
    .point('A', x + 4 * scale, y)
    .point('B', x, y + 6 * k)
    .def('v', 'circle', 'P', 'A')
    .add('R', n(9 * k));
  const r = c('dist', 'A', 'P');
  const distance: Arg =
    mode === 'external'
      ? c('add', r, 'R')
      : mode === 'accidental'
        ? n(5 * k)
        : mode === 'wrong'
          ? c('sub', 'R', c('dist', 'P', 'B'))
          : mode === 'undefined'
            ? c('sub', r, 'R')
            : c('sub', 'R', r);
  const q = c('circle', 'P', distance);
  if (glider) f.def('O', 'on', q, n(scale < 0 ? -90 : 0));
  else f.def('O', 'intersect', c('line', 'B', 'P'), q, near('B'));
  f.def('w', 'circle', 'O', 'R')
    .def('l', 'line', 'O', 'P')
    .def('X', 'intersect', 'l', 'w', near('P'))
    .def('Y', 'intersect', 'w', c('line', 'P', 'O'), far('P'))
    .def('U', 'intersect', 'l', 'v', near('O'))
    .def('V', 'intersect', 'l', 'v', far('O'));
  return f;
}

it('takes only the correct endpoint on each circle, in both orientations', () => {
  const rng = createRng(14501);
  for (let i = 0; i < 80; ++i) {
    const external = i % 2 === 0;
    const f = sample(
      rng.nextInt(60) - 30,
      rng.nextInt(60) - 30,
      (i % 4 < 2 ? 1 : -1) * (rng.nextInt(9) + 1),
      external ? 'external' : 'internal',
      i % 8 < 4,
    );
    const ask = inspect(f);
    for (const [kind, a, b] of [
      ['on', 'X', 'v'],
      ['on', external ? 'U' : 'V', 'w'],
      ['tangent', 'w', 'v'],
    ] as const) {
      const { checked, d } = ask(kind, a, b);
      expect(checked).toEqual({ value: 'true', rung: 'exact over Q' });
      expect(d?.parents).toEqual([]);
      expect(d?.steps.some((s) => /radi(i|us)/i.test(s.rule))).toBe(true);
    }
    expect(ask('on', 'Y', 'v').d).toBeUndefined();
    expect(ask('on', external ? 'V' : 'U', 'w').d).toBeUndefined();
  }
});

it('declines a different distance, an accidental contact or an undefined circle', () => {
  for (const mode of ['wrong', 'accidental', 'undefined'] as const) {
    const ask = inspect(sample(-3, 8, 2, mode, true));
    const { checked, d } = ask('on', 'X', 'v');
    expect(checked.value).toBe(
      mode === 'wrong' ? 'false' : mode === 'undefined' ? 'undefined' : 'true',
    );
    expect(d).toBeUndefined();
    expect(ask('tangent', 'v', 'w').d).toBeUndefined();
  }
});

it('requires the same two centers in the line and the selector', () => {
  const f = sample(2, 3, 1, 'internal', true)
    .def('E', 'intersect', 'w', c('line', 'O', 'B'), near('P'))
    .point('Z', 23, 0)
    .def('F', 'intersect', 'w', 'l', near('Z'));
  const ask = inspect(f);
  expect(ask('on', 'E', 'v').d).toBeUndefined();
  expect(ask('on', 'F', 'v').checked.value).toBe('false');
  expect(ask('on', 'F', 'v').d).toBeUndefined();
});

it('takes the far end of the smaller circle when that center is the moving one', () => {
  for (let i = 1; i <= 32; i++) {
    const f = new Figure()
      .point('P', i, 3 * i)
      .point('A', i, 10 * i)
      .def('v', 'circle', 'P', 'A')
      .def('aux', 'circle', 'P', c('sub', c('dist', 'P', 'A'), n(2 * i)))
      .def('O', 'on', 'aux', n(i % 2 === 0 ? 180 : 0))
      .def('w', 'circle', 'O', n(2 * i))
      .def('l', 'line', 'P', 'O')
      .def('X', 'intersect', 'w', 'l', far('P'))
      .def('Y', 'intersect', 'w', 'l', near('P'));
    const ask = inspect(f);
    expect(ask('on', 'X', 'v').d?.parents).toEqual([]);
    expect(ask('on', 'Y', 'v').checked.value).toBe('false');
    expect(ask('on', 'Y', 'v').d).toBeUndefined();
  }
});

it('does not equate two separately movable inline coordinates', () => {
  const f = new Figure()
    .point('P', 0, 0)
    .def('v', 'circle', 'P', c('point', n(3), n(4)))
    .def('O', 'on', c('circle', 'P', c('add', n(2), c('dist', 'P', c('point', n(3), n(4))))), n(0))
    .def('w', 'circle', 'O', n(2))
    .def('X', 'intersect', 'w', c('line', 'P', 'O'), near('P'));
  const ask = inspect(f);
  expect(ask('on', 'X', 'v').checked.value).toBe('true');
  expect(ask('on', 'X', 'v').d).toBeUndefined();
  expect(ask('tangent', 'v', 'w').d).toBeUndefined();
});
