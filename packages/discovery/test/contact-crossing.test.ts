/** ADR-0251. Single input motions with a very short branch between two contacts. */
import { expect, it } from 'vitest';
import { evalClaim } from '@geomira/claims/eval-claim';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { along, c, Figure, n, orient, type Sel } from '../../claims/test/helpers/build';
import { find } from '../src/find';
import { checkFact, withFact } from '../src/local-check';
import { drain } from '../src/ticking';
import type { Fact } from '../src/types';
import { REGISTRY as registry } from './helpers';

const kinds = claimKindRegistry();
const env = { registry, kinds };
const far: Sel = { sel: (f) => ({ kind: 'far_from', p: f.expr('T') }) };

function base(turn = 60) {
  return new Figure()
    .point('O', 0, 0)
    .point('P', 0, -3)
    .def('c', 'circle', 'O', 'P')
    .def('T', 'rotate', 'P', 'O', n(turn))
    .def('n', 'tangent', 'T', 'c');
}

function contact(f: Figure) {
  return f.def('X', 'tangent_point', 'A', 'c', far);
}

function length(f: Figure, names: string): Fact {
  const ids = Array.from(names, (x) => f.id(x));
  const args = [...ids.map((id) => ({ id })), { lit: n(1).value }];
  return { kind: 'length', objects: [...new Set(ids)], key: names, args };
}

function trial(f: Figure, fact = length(f, 'OXOP')) {
  const job = { kind: 'find' as const, doc: f.doc, seed: 473 };
  const w = withFact(f.doc, fact);
  return {
    job,
    current: evalClaim(w.doc, w.id, registry),
    check: () => drain(checkFact({ job, env, kinds, n: 200 }, fact, 0)),
  };
}

function crossing(u: string, shift = '0', gain = 1000) {
  const f = base(90).def('u', 'param', n('-0.45'), n('0.55'), n(u));
  const v = shift === '0' ? 'u' : 'v';
  if (v !== 'u') f.def(v, 'sub', 'u', n(shift));
  return f
    .def('d', 'mul', v, v)
    .def('t', 'sub', c('mul', n(gain), 'd'), n('0.001'))
    .def('A', 'on', 'n', 't')
    .def('X', 'tangent_point', 'A', 'c', orient(1));
}

it('does not promote either exact equality across the double branch switch', () => {
  const f = crossing('0.072');
  const eq = [f.id('X'), f.id('T')];
  const equal = { kind: 'equal', key: 'equal', objects: eq, args: eq.map((id) => ({ id })) };
  const parallel = {
    kind: 'parallel',
    key: 'parallel',
    objects: ['O', 'P', 'A', 'X'].map((x) => f.id(x)),
    args: [],
    expressions: [f.expr(c('line', 'O', 'P')), f.expr(c('line', 'A', 'X'))],
  };
  const atZero = crossing('0');
  const result = find(trial(f, equal).job, env);
  if (result.kind !== 'found') throw Error(result.kind);
  const links = result.facts.flatMap((x) => x.chain ?? [x]);
  for (const target of [equal, parallel]) {
    const run = trial(f, target);
    expect(run.current).toMatchObject({ value: 'true', rung: 'exact over Q' });
    expect(trial(atZero, target).current).toMatchObject({ value: 'false', rung: 'exact over Q' });
    expect.soft(run.check()).toBe('unresolved near a tangent contact');
    const relevant = links.filter((x) => x.kind === target.kind && x.objects.includes(f.id('X')));
    for (const link of relevant) expect.soft(trial(atZero, link).current.value).not.toBe('false');
  }
}, 60000);

it('reaches a valid part of the contact band under a distance assumption', () => {
  const example = (t: string) =>
    contact(
      base()
        .def('A', 'on', 'n', n(t))
        .assume('greater', c('dist', 'A', 'T'), n('0.0011')),
    );
  for (const names of ['OXOP', 'TAAX']) {
    const f = example('0.06');
    const fact = length(f, names);
    expect(trial(f, fact).current.value).toBe('true');
    expect(trial(example('0.0004'), fact).current.value).toBe('false');
    expect.soft(trial(f, fact).check()).toBe('unresolved near a tangent contact');
  }
});

it('moves identically along the circle after rescaling homogeneous coordinates', () => {
  function sample(x: number, y: string) {
    return trial(
      contact(
        base()
          .def('S', 'on', 'c', n(x), n(y))
          .def('R', 'rotate', 'S', 'O', n(60))
          .def('A', 'intersect', 'n', c('line', 'O', 'R')),
      ),
    );
  }
  expect(sample(100, '0.016').current.value).toBe('false');
  for (const scale of [1, 100, -10000]) {
    const run = sample(scale, String(0.03 * scale));
    expect(run.current.value).toBe('true');
    expect.soft(run.check()).toBe('unresolved near a tangent contact');
  }
});

it.each(['polar', 'diameter'])(
  'recognizes merging intersections of the %s construction',
  (kind) => {
    function sample(t: string) {
      const f = base().def('A', 'on', 'n', n(t));
      const obj =
        kind === 'polar' ? c('polar', 'A', 'c') : c('circle', c('midpoint', 'A', 'O'), 'A');
      return trial(f.def('X', 'intersect', obj, 'c', far));
    }
    // ADR-0324. With q = √(1 + t²), the gap is 3(1 − 1/q) for
    // the polar and 3(q − 1) for the diameter circle. The contact
    // scales are 3 and 3q/2 respectively, so only the polar still
    // returns the rounded double point at the original probe.
    expect(sample('0.00031').current).toEqual({ value: 'false', rung: 'numeric' });
    expect(sample('0.0004').current).toEqual({
      value: kind === 'polar' ? 'false' : 'true',
      rung: 'numeric',
    });
    expect(sample('0.00045').current).toEqual({ value: 'true', rung: 'numeric' });
    expect(sample('0.06').current.value).toBe('true');
    expect(sample('0.06').check()).toBe('unresolved near a tangent contact');
    expect(sample('0.16').check()).toMatchObject({ kind: 'holds' });
  },
);

it('can follow the finite part of a slider motion past a pole in the projection', () => {
  function sample(u: string) {
    const f = base()
      .def('R', 'rotate', 'T', 'O', n(90))
      .def('u', 'param', n(-20), n(30), n(u))
      .def('S', 'on', c('line', 'T', 'R'), 'u')
      .def('A', 'intersect', 'n', c('line', 'O', 'S'));
    return trial(contact(f));
  }
  expect(sample('0.0004').current.value).toBe('false');
  for (const u of ['2', '2.1', '2.5', '3', '3.5']) {
    expect(sample(u).current.value).toBe('true');
    expect.soft(sample(u).check()).toBe('unresolved near a tangent contact');
  }
});

it.each([1, -1] as const)('checks the family of common tangents selected by along(%i)', (side) => {
  function sample(t: string) {
    const f = base()
      .def('U', 'midpoint', 'O', 'P')
      .def('A', 'on', 'n', n(t))
      .def('C2', 'homothety', 'A', 'O', n(side === -1 ? '1/2' : '3/2'))
      .def('d', 'circle', 'C2', c('dist', 'O', 'U'))
      .def('X', 'tangent_point', 'c', 'd', along(side), orient(1));
    return trial(f);
  }
  // ADR-0324. Both families have contact scale 1.5. The gap is
  // (√(1 + t²) − 1) times 4.5 for along(+) and 1.5 for along(−).
  // The original probe separates only the first family.
  expect(sample('0.00025').current).toEqual({ value: 'false', rung: 'numeric' });
  expect(sample('0.00031').current).toEqual({
    value: side === 1 ? 'true' : 'false',
    rung: 'numeric',
  });
  expect(sample('0.00045').current).toEqual({ value: 'true', rung: 'numeric' });
  expect(sample('0.06').current.value).toBe('true');
  expect(sample('0.06').check()).toBe('unresolved near a tangent contact');
});

function unrelatedSliders(f: Figure) {
  let prior = 'u0';
  for (let j = 0; j < 8; j++) {
    const slot = 'u' + String(j);
    f.def(slot, 'param', n(1), n(2), n('3/2'));
    if (j) {
      f.def('v' + String(j), 'add', prior, slot);
      prior = 'v' + String(j);
    }
  }
  return prior;
}

it('does not spend the motion budget on the sibling of an inline tangent', () => {
  function sample(t: string, named: boolean) {
    const f = base().def('m', 'tangent', 'P', 'c');
    f.def('Q', 'on', 'm', unrelatedSliders(f)).def('A', 'on', 'n', n(t));
    if (named) f.def('l', 'tangent_from', 'A', 'c', far);
    f.def('B', 'intersect', c('line', 'P', 'Q'), named ? 'l' : c('tangent_from', 'A', 'c', far));
    const ids = Array.from('ABOOBP', (x) => f.id(x));
    const args = [{ lit: n(1).value }, ...ids.map((id) => ({ id }))];
    return trial(f, { kind: 'dangle', args, key: 'angle', objects: [...new Set(ids)] });
  }
  for (const named of [true, false]) {
    expect(sample('0.00031', named).current.value).toBe('false');
    expect(sample('0.06', named).check()).toBe('unresolved near a tangent contact');
  }
});

it('checks contact dependencies separately from the choice of a tangent', () => {
  function sample(t: string) {
    const f = base(90);
    const farQ: Sel = { sel: (x) => ({ kind: 'far_from', p: x.expr('Q') }) };
    f.def('Q', 'on', 'n', unrelatedSliders(f))
      .def('A', 'on', 'n', n(t))
      .def('X', 'tangent_point', 'A', 'c', farQ);
    return f;
  }
  const f = sample('0.075');
  const adverse = sample('-0.005');
  for (const [kind, name] of [
    ['equal', 'T'],
    ['on', 'n'],
  ] as const) {
    const objects = [f.id('X'), f.id(name)];
    const fact = { kind, objects, args: objects.map((id) => ({ id })), key: kind };
    expect(trial(adverse, fact).current).toMatchObject({ value: 'false', rung: 'exact over Q' });
    expect.soft(trial(f, fact).check()).toBe('unresolved near a tangent contact');
  }
});

it('tests the far side even for a narrow switch off the slider origin', () => {
  for (const [shift, gain] of [
    ['0', 30],
    ['0.01', 1000],
    ['0.01', 10000],
    ['0.022', 1000],
    ['0.022', 100000],
    ['0.034', 10000],
  ] as const) {
    const f = crossing('0.072', shift, gain);
    const objects = [f.id('X'), f.id('T')];
    const target = { kind: 'equal', key: 'equal', objects, args: objects.map((id) => ({ id })) };
    expect(trial(f, target).current.value).toBe('true');
    expect(trial(crossing(shift, shift, gain), target).current.value).toBe('false');
    expect.soft(trial(f, target).check()).toBe('unresolved near a tangent contact');
  }
});
