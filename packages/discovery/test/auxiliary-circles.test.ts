import { expect, it } from 'vitest';
import { evalClaim } from '@geomira/claims/eval-claim';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { screenFigure } from '@geomira/claims/screen';
import { createRng } from '@geomira/num/rng';
import { c, Figure, n, type Arg } from '../../claims/test/helpers/build';
import { auxiliaryUnits } from '../src/auxiliary';
import { asFact, withFact } from '../src/confirm';
import { knowledgeSteps } from '../src/derive';
import { begin } from '../src/find-state';
import { drain } from '../src/ticking';
import { DEFAULT_FIND_BUDGET } from '../src/types';
import { REGISTRY as registry } from './helpers';

function scan(f: Figure) {
  const { doc } = f;
  const kinds = claimKindRegistry();
  const screen = screenFigure(doc, registry, 332);
  if ('reason' in screen) throw new Error(screen.reason);
  const k = drain(knowledgeSteps(doc, registry, kinds, { values: screen.values }));
  const s = begin(doc, DEFAULT_FIND_BUDGET, kinds, screen, k);
  const units = drain(auxiliaryUnits({ kind: 'find', doc, seed: 103 }, { registry }, s));
  for (const u of units) {
    const w = withFact(doc, asFact(u));
    expect(evalClaim(w.doc, w.id, registry).value, u.key).toBe('true');
    expect(u.objects.every((id) => doc.objects.some((x) => x.id === id))).toBe(true);
  }
  return {
    units,
    has: (kind: string, ...args: Arg[]) => {
      const wanted = args.map((x) => f.expr(x));
      const hit = units.find(
        (u) => u.kind.name === kind && JSON.stringify(u.expressions) === JSON.stringify(wanted),
      );
      if (!hit) throw new Error('Missing ' + kind + ' on ' + JSON.stringify(wanted));
      const w = withFact(doc, asFact(hit));
      expect(evalClaim(w.doc, w.id, registry)).toEqual({ value: 'true', rung: 'exact over Q' });
    },
  };
}

const axis = (a: string, b: string) => c('radical_axis', a, b);
const line = (a: string, b: string) => c('line', a, b);
const base = () => new Figure().point('A', -4, 0).point('B', 6, 1);
it('finds a marked equal-power point away from the circles and a second intersection on a third circle', () => {
  const rng = createRng(568);
  for (let i = 0; i < 20; i++) {
    const f = base()
      .point('C', rng.nextInt(9), 3 + rng.nextInt(10))
      .def('u', 'circle', 'A', 'C')
      .def('v', 'circle', 'B', 'C')
      .def('T', 'foot', 'C', 'A', 'B')
      .def('z', 'circle', 'T', c('reflect', 'C', line('A', 'B')));
    const x = scan(f);
    x.has('on', 'T', axis('u', 'v'));
    x.has('on', c('other', 'u', 'v', 'C'), 'z');
  }
}, 60000);

it('uses four circles for three genuinely independent equal-power conditions', () => {
  const f = base().point('Q', 2, 7).point('R', 5, -4);
  const m = c('midpoint', 'A', 'Q');
  f.def('a', 'circle', 'A', m)
    .def('b', 'circle', 'B', m)
    .def('q', 'circle', 'Q', m)
    .def('r', 'circle', 'R', m);
  const { units, has } = scan(f);
  has('concurrent', axis('a', 'b'), axis('a', 'q'), axis('a', 'r'));
  expect(
    units.filter(
      (u) =>
        u.kind.name === 'concurrent' &&
        u.expressions?.every((a) => a.kind === 'call' && a.tool === 'radical_axis'),
    ),
  ).toHaveLength(1);
});

it('tests an unmarked perpendicular projection and a conjugate pair once', () => {
  const rng = createRng(313);
  for (let i = 0; i < 20; i++) {
    const f = base()
      .point('C', 10 + rng.nextInt(8), 20 + rng.nextInt(10))
      .point('O', -2, 7)
      .def('u', 'circle', 'O', c('midpoint', 'C', c('reflect', 'C', line('A', 'B'))))
      .def('v', 'circle', 'O', 'B')
      .def('X', 'on', c('perp', c('apply', c('inversion', 'v'), 'C'), line('O', 'C')), n(i + 1));
    const x = scan(f);
    x.has('on', c('foot', 'C', 'A', 'B'), 'u');
    x.has('on', 'X', c('polar', 'C', 'v'));
    expect(
      x.units.some(
        (u) =>
          u.expressions?.[1]?.kind === 'call' &&
          u.expressions[1].tool === 'polar' &&
          u.expressions[1].args[0]?.kind === 'ref' &&
          u.expressions[1].args[0].id === f.id('X'),
      ),
    ).toBe(false);
  }
}, 60000);

it('excludes concentric pairs, the polar of a center and a repeated solution of a tangency', () => {
  const f = new Figure()
    .point('O', 0, 0)
    .point('P', 4, 0)
    .def('w', 'circle', 'O', 'P')
    .def('u', 'circle', 'O', n(3))
    .def('Q', 'reflect', 'O', 'P')
    .def('v', 'circle', 'Q', 'P');
  for (const u of scan(f).units)
    for (const arg of u.expressions ?? []) {
      if (arg.kind !== 'call') continue;
      expect(arg.tool).not.toBe('other');
      expect(arg).not.toEqual(f.expr(axis('w', 'u')));
      expect(arg).not.toEqual(f.expr(c('polar', 'O', 'u')));
    }
});

it('does not suggest an already marked foot, a diameter angle or a polar at a point of contact', () => {
  for (const [a, b] of [
    [0, 14],
    [5, 11],
    [6, 13],
  ] as const) {
    const f = base()
      .point('C', a, b)
      .point('O', -2, 7)
      .def('u', 'circle', 'O', c('midpoint', 'C', c('reflect', 'C', line('A', 'B'))))
      .def('v', 'circle', 'O', 'B')
      .def('X', 'on', c('perp', c('apply', c('inversion', 'v'), 'C'), line('O', 'C')), n(1));
    const x = scan(f);
    const foot = [f.expr(c('foot', 'C', 'A', 'B')), f.expr('u')];
    const polar = [f.expr('X'), f.expr(c('polar', 'C', 'v'))];
    const all = x.units.map((u) => u.expressions);
    if (a === 6) {
      expect(all).not.toContainEqual(polar);
      expect(all).toContainEqual(foot);
    } else {
      expect(all).not.toContainEqual(foot);
      expect(all).toContainEqual(polar);
    }
  }
});

it('leaves an inverse pair and a radical axis already marked by two common points to the map and join', () => {
  const f = new Figure()
    .point('O', 0, 0)
    .point('A', 3, 4)
    .point('B', 3, -4)
    .point('C', 6, 0)
    .point('P', 3, 2)
    .def('w', 'circle', 'O', 'A')
    .def('z', 'circle', 'C', 'B')
    .def('Q', 'apply', c('inversion', 'w'), 'P');
  const all = scan(f).units.map((u) => u.expressions);
  expect(all).not.toContainEqual([f.expr('Q'), f.expr(c('polar', 'P', 'w'))]);
  expect(all).not.toContainEqual([f.expr('P'), f.expr(axis('w', 'z'))]);
});

it('stops offering an auxiliary polar once that exact line is in the drawing', () => {
  const f = new Figure()
    .point('O', 0, 0)
    .point('P', 2, 0)
    .def('w', 'circle', 'O', n(4))
    .def('Q', 'on', c('perp', c('apply', c('inversion', 'w'), 'P'), line('O', 'P')), n(1));
  const polar = c('polar', 'P', 'w');
  scan(f).has('on', 'Q', polar);
  f.def('p', 'polar', 'P', 'w');
  const auxiliary = scan(f).units.map((u) => u.expressions);
  expect(auxiliary).not.toContainEqual([f.expr('Q'), f.expr(polar)]);
});

it('suppresses a drawn radical axis, but keeps it when a named line only crosses it', () => {
  for (const x of [-6, 2, 7]) {
    const f = base()
      .point('C', x, 9)
      .def('u', 'circle', 'A', 'C')
      .def('v', 'circle', 'B', 'C')
      .def('T', 'foot', 'C', 'A', 'B');
    const r = axis('u', 'v');
    // T has equal powers. One line starts on the axis and the other ends on it.
    f.def('a', 'line', 'T', 'B').def('b', 'line', 'A', 'C');
    scan(f).has('on', 'T', r);
    f.def('l', 'line', 'C', 'T');
    const proposed = scan(f).units.map((u) => u.expressions);
    expect(proposed).not.toContainEqual([f.expr('T'), f.expr(r)]);
  }
});
