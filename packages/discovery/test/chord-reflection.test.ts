/** ADR-0261. Reflection in the line of centers preserves both circles. */
import { expect, it } from 'vitest';
import { createRng } from '@geomira/num/rng';
import { evalClaim } from '@geomira/claims/eval-claim';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { Figure, REGISTRY, c, n, orient, other } from '../../claims/test/helpers/build';
import { lawCount } from '../../claims/test/helpers/laws';
import { withFact } from '../src/confirm';
import { knowledgeSteps } from '../src/derive';
import { LONG_DERIVATION_COST } from '../src/explain';
import { drain } from '../src/ticking';
import { statement } from './configuration-library-helpers';

function targets(f: Figure) {
  return [
    statement(f, ['dangle', 1, 'K', 'F', 'G', 'F', 'G', 'L']),
    statement(f, ['dangle', 1, 'X', 'G', 'A', 'A', 'F', 'X']),
    statement(f, ['dangle', 1, 'K', 'F', 'O', 'O', 'G', 'L']),
  ];
}

function rays(f: Figure) {
  return f
    .def('K', 'on', c('line', 'F', 'X'), n('-1/3'))
    .def('L', 'on', c('line', 'G', 'X'), n('1/5'));
}

function onCircles(f: Figure) {
  const marks = ['u', 'v'].map((name) => statement(f, ['on', 'G', name]));
  return [...marks, statement(f, ['collinear', 'O', 'X', 'A'])];
}

/** The coordinates make the observations true. They must all be supplied as premises. */
function figure(a: number, b: number, t: number, r: number, s = 6) {
  return rays(
    new Figure()
      .point('O', 1, -2)
      .point('A', 1 + s * a, -2 + s * b)
      .point('F', 1 + t * a - r * b, -2 + t * b + r * a)
      .point('G', 1 + t * a + r * b, -2 + t * b - r * a)
      .point('X', 1 - 2 * a, -2 - 2 * b)
      .def('u', 'circle', 'O', 'F')
      .def('v', 'circle', 'A', 'F'),
  );
}

it('uses both circles and the stated axis in each direction under rotations and reflections', () => {
  const rng = createRng(26109);
  for (let i = 0; i < lawCount(24); i++)
    for (const sign of [1, -1]) {
      const f = figure(
        1 + rng.nextInt(6),
        rng.nextInt(13) - 6,
        1 + rng.nextInt(5),
        sign * (1 + rng.nextInt(5)),
      );
      const extra = onCircles(f);
      const k = drain(knowledgeSteps(f.doc, REGISTRY, claimKindRegistry(), { extra }));
      for (const fact of targets(f)) {
        const { doc, id } = withFact(f.doc, fact);
        expect(evalClaim(doc, id, REGISTRY)).toEqual({ value: 'true', rung: 'exact over Q' });
        const d = k.explain(fact);
        expect(d?.parents.slice().sort()).toEqual(extra.map((x) => x.key).sort());
        expect(d?.cost).toBeLessThan(LONG_DERIVATION_COST);
        expect(d?.steps.some((x) => x.rule.includes('Reflection in the line of centers'))).toBe(
          true,
        );
      }
    }
}, 60_000);

it('does not infer incidence, distinct centers or a nonzero chord from appearance', () => {
  for (const [index, f] of [
    figure(3, 2, 1, 4),
    figure(3, 2, 1, 4, 0),
    figure(3, 2, 1, 0),
  ].entries()) {
    const facts = onCircles(f);
    for (let i = 0; i <= facts.length; i++) {
      if (i === facts.length && index === 0) continue;
      const extra = facts.filter((_, j) => i !== j);
      const k = drain(knowledgeSteps(f.doc, REGISTRY, claimKindRegistry(), { extra }));
      for (const goal of targets(f)) {
        const d = k.explain(goal);
        expect(d).toBeUndefined();
      }
    }
  }
});

it('includes an axis point made with the on tool and either intersection order', () => {
  for (const s of [1, -1] as const) {
    const f = rays(
      new Figure()
        .point('O', 0, 0)
        .point('A', 4, 1)
        .def('u', 'circle', 'O', n(5))
        .def('v', 'circle', 'A', n('7/2'))
        .def('F', 'intersect', 'u', 'v', orient(s))
        .def('G', 'intersect', 'u', 'v', other('F'))
        .def('X', 'on', c('line', 'O', 'A'), n(2)),
    );
    const k = drain(knowledgeSteps(f.doc, REGISTRY, claimKindRegistry()));
    for (const goal of targets(f)) {
      const { doc, id } = withFact(f.doc, goal);
      expect(evalClaim(doc, id, REGISTRY).value).toBe('true');
      const d = k.explain(goal);
      expect(d?.parents).toEqual([]);
      expect(d?.cost).toBeLessThan(LONG_DERIVATION_COST);
    }
  }
});
