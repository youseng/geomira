import { expect, it } from 'vitest';
import { evalClaim } from '@geomira/claims/eval-claim';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { createRng } from '@geomira/num/rng';
import { Figure, n, q } from '../../claims/test/helpers/build';
import { lawCount } from '../../claims/test/helpers/laws';
import { withFact } from '../src/confirm';
import { mapRows } from '../src/angle-maps';
import { knowledgeSteps } from '../src/derive';
import { drain } from '../src/ticking';
import { spiralFigure } from './figures';
import { REGISTRY } from './helpers';

const KINDS = claimKindRegistry();

function claim(f: Figure, points: string, directed = false) {
  const args = points.split(' ').map((p) => ({ id: f.id(p) }));
  return directed ? { kind: 'dangle', args: [{ lit: q(1) }, ...args] } : { kind: 'angle_eq', args };
}

function knowledge(f: Figure) {
  return drain(knowledgeSteps(f.doc, REGISTRY, KINDS));
}

it('uses declared images and their aliases in a second spiral image', () => {
  const f = spiralFigure();
  const k = knowledge(f);
  for (const names of ['A C* C B D* D', 'A C* C A C* A*', 'A C* A* B D* B*']) {
    const target = claim(f, names);
    const added = withFact(f.doc, target);
    expect(evalClaim(added.doc, added.id, REGISTRY)).toEqual({
      value: 'true',
      rung: 'exact over Q',
    });
    expect(k.derives(target)).toBeDefined();
    const d = k.explain(target);
    expect(d?.parents).toEqual([]);
    if (names.includes('B'))
      expect(d?.steps.some((s) => s.rule.includes('Consecutive'))).toBe(true);
  }
  const wrong = claim(f, 'A C* C B D D*');
  const added = withFact(f.doc, wrong);
  expect(evalClaim(added.doc, added.id, REGISTRY).value).toBe('false');
  expect(k.explain(wrong)).toBeUndefined();
});

function iterates(f: Figure): Figure {
  return f
    .point('P', 11, 17)
    .point('Q', 17, -13)
    .def('X', 'apply', 's', 'P')
    .def('Y', 'apply', 's', 'X')
    .def('U', 'apply', 's', 'Q')
    .def('V', 'apply', 's', 'U');
}

it('three corresponding angles agree exactly under arbitrary rational direct similarities', () => {
  const rng = createRng(107);
  for (let i = 0; i < lawCount(32); ++i) {
    const a = rng.nextInt(7) - 3;
    const b = rng.nextInt(7) - 3;
    const u = rng.nextInt(15) - 7;
    const v = (i % 2 === 0 ? 1 : -1) * (1 + rng.nextInt(5));
    const f = iterates(
      new Figure()
        .point('A', 0, 0)
        .point('B', 3, 0)
        .point('C', a, b)
        .point('D', a + u, b + v)
        .def('s', 'spiral', 'A', 'B', 'C', 'D'),
    );
    const k = knowledge(f);
    for (const names of ['P Y X Q V U', 'X P Y U Q V', 'Y X P V U Q'])
      for (const directed of [true, false]) {
        const target = claim(f, names, directed);
        const added = withFact(f.doc, target);
        expect(evalClaim(added.doc, added.id, REGISTRY)).toEqual({
          value: 'true',
          rung: 'exact over Q',
        });
        expect(k.derives(target)).toBe('angles');
        const d = k.explain(target);
        expect(d?.parents).toEqual([]);
        expect(d?.cost).toBeGreaterThan(0);
      }
  }
});

it('no second chord from a half-turn, a fixed point, an identity or a reflection', () => {
  const examples = [
    new Figure().point('O', 0, 0).def('s', 'rotate', 'O', n(180)),
    new Figure().point('O', 11, 17).def('s', 'rotate', 'O', n(90)),
    new Figure().point('O', 0, 0).def('s', 'rotate', 'O', n(0)),
    new Figure()
      .point('A', 0, 0)
      .point('B', 1, 1)
      .def('l', 'line', 'A', 'B')
      .def('s', 'reflect', 'l'),
  ];
  for (const [i, f] of examples.entries()) {
    const k = knowledge(iterates(f));
    const target = claim(f, 'P Y X Q V U');
    expect(k.derives(target)).toBeUndefined();
    expect(k.explain(target)).toBeUndefined();
    // At a quarter-turn fixing P, Q still has two proper turns.
    const rows = [...mapRows(k.closure, k.vars)].filter((x) => x.rule.includes('Consecutive'));
    expect(rows).toHaveLength(i === 1 ? 2 : 0);
  }
});
