/** Placement must follow from the actual interior hypotheses (ADR-0139). */
import { expect, it } from 'vitest';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { evalClaim } from '@geomira/claims/eval-claim';
import { createRng } from '@geomira/num/rng';
import { c, Figure, n, other } from '../../claims/test/helpers/build';
import { withFact } from '../src/confirm';
import { knowledgeSteps } from '../src/derive';
import { drain } from '../src/ticking';
import { REGISTRY } from './helpers';

const kinds = claimKindRegistry();

function reader(f: Figure) {
  const k = drain(knowledgeSteps(f.doc, REGISTRY, kinds));
  return (p: string, s: string, yes: boolean) => {
    const fact = { kind: 'on', args: [p, s].map((x) => ({ id: f.id(x) })) };
    const d = k.explain(fact);
    expect(!!k.derives(fact), p + ' lies on ' + s).toBe(yes);
    expect(!!d, p + ' lies on ' + s).toBe(yes);
    if (d) {
      expect(d.parents).toEqual([]);
      const known = new Set<string>();
      for (const step of d.steps) {
        for (const input of step.inputs) expect(known.has(input)).toBe(true);
        known.add(step.output);
      }
    }
    const w = withFact(f.doc, fact);
    const check = evalClaim(w.doc, w.id, REGISTRY);
    if (yes) expect(check.value).toBe('true');
    return check;
  };
}

function triangle(seed: number, action: (f: Figure, i: number) => void) {
  const rng = createRng(seed);
  for (let i = 0; i < 40; i++) {
    const f = new Figure()
      .point('A', rng.nextInt(19) - 9, (i % 2 ? 1 : -1) * (2 + rng.nextInt(15)))
      .point('B', -1 - rng.nextInt(7), 0)
      .point('C', 2 + rng.nextInt(9), 0);
    action(f, i);
  }
}

it('recognizes both interior contacts and the crossing of their cevians', () => {
  triangle(810, (f, i) => {
    f.def('w', 'incircle', 'A', 'B', 'C')
      .def('I', 'incenter', 'B', 'A', 'C')
      .def('Y', 'foot', c('center', 'w'), c('line', 'C', 'A'))
      .def('Z', 'foot', i % 2 ? 'I' : c('center', 'w'), 'A', 'B')
      .def('G', 'intersect', c('line', 'B', 'Y'), c('line', 'Z', 'C'))
      .def('s', 'segment', 'Y', 'B')
      .def('t', 'ray', 'C', 'Z')
      .def('u', 'segment', 'C', 'A')
      .def('v', 'ray', 'A', 'B');
    const read = reader(f);
    read('Y', 'u', true);
    read('Z', 'v', true);
    read('G', 's', true);
    read('G', 't', true);
  });
});

it('uses an internal bisector, a midpoint and a point on a recorded segment', () => {
  triangle(208, (f, i) => {
    f.def('D', 'intersect', c('bisector', 'A', 'C', 'B'), c('line', 'A', 'B'))
      .add('E', i % 2 ? c('midpoint', 'C', 'A') : c('on', c('segment', 'A', 'C'), n('1/4')))
      .def('H', 'intersect', c('line', 'D', 'C'), c('line', 'B', 'E'))
      .def('s', 'segment', 'D', 'C')
      .def('t', 'segment', 'B', 'E')
      .def('u', 'segment', 'B', 'A')
      .def('v', 'ray', 'C', 'A');
    const read = reader(f);
    read('D', 'u', true);
    read('E', 'v', true);
    read('H', 's', true);
    read('H', 't', true);
  });
});

it('uses a strict interior point of one chord on another chord of the same circle', () => {
  triangle(320, (f) => {
    f.def('w', 'circumcircle', 'A', 'B', 'C')
      .def('M', 'midpoint', 'B', 'C')
      .def('D', 'intersect', 'w', c('line', 'A', 'M'), other('A'))
      .def('s', 'segment', 'D', 'A')
      .def('t', 'ray', 'A', 'D');
    const read = reader(f);
    read('M', 's', true);
    read('M', 't', true);
  });
});

it('does not infer order from crossing carriers, an external bisector or an excircle foot', () => {
  const f = new Figure()
    .point('A', 1, 5)
    .point('B', -4, 0)
    .point('C', 4, 0)
    .def('X', 'intersect', c('ext_bisector', 'B', 'A', 'C'), c('line', 'B', 'C'))
    .def('F', 'foot', c('excenter', 'A', 'B', 'C'), 'A', 'C')
    .def('S', 'segment', 'C', 'B')
    .def('T', 'segment', 'A', 'C')
    .point('P', 0, 3)
    .point('Q', 0, -2)
    .def('U', 'intersect', c('line', 'P', 'Q'), c('line', 'C', 'B'))
    .def('V', 'intersect', c('line', 'A', 'X'), c('line', 'P', 'Q'));
  const read = reader(f);
  expect(read('X', 'S', false).value).toBe('false');
  expect(read('F', 'T', false).value).toBe('false');
  expect(read('U', 'S', false).value).toBe('true');
});

it('rejects collinear base vertices and a crossing through a collapsed segment', () => {
  const f = new Figure()
    .point('A', 0, 0)
    .point('B', -3, 0)
    .point('C', 2, 0)
    .def('D', 'midpoint', 'B', 'C')
    .def('E', 'midpoint', 'C', 'A')
    .def('H', 'intersect', c('line', 'D', 'A'), c('line', 'B', 'E'))
    .def('s', 'segment', 'D', 'A')
    .def('t', 'segment', 'A', 'A');
  const read = reader(f);
  read('H', 's', false);
  read('D', 't', false);
});

it('does not use a point inside a different disk to order the target chord', () => {
  const f = new Figure()
    .point('O', 0, 0)
    .point('P', 7, 0)
    .point('A', 2, 0)
    .point('B', 7, -2)
    .def('w', 'circle', 'O', 'A')
    .def('u', 'circle', 'P', 'B')
    .def('C', 'intersect', 'w', c('line', 'O', 'A'), other('A'))
    .def('D', 'intersect', 'u', c('line', 'P', 'B'), other('B'))
    .def('M', 'midpoint', 'B', 'D')
    .def('s', 'segment', 'C', 'A')
    .def('l', 'line', 'A', 'M');
  const read = reader(f);
  expect(read('P', 's', false).value).toBe('false');
  expect(read('M', 's', false).value).toBe('false');
  read('O', 's', true);
});

it('cites the shown order premise on which the interior crossing depends', () => {
  const f = new Figure()
    .point('A', 3, 6)
    .point('B', -3, 0)
    .point('C', 3, 0)
    .def('D', 'midpoint', 'A', 'B')
    .def('L', 'line', 'C', 'A')
    .def('E', 'on', 'L', n('1/4'))
    .def('H', 'intersect', c('line', 'D', 'C'), c('line', 'B', 'E'))
    .def('s', 'segment', 'D', 'C')
    .def('t', 'segment', 'C', 'A');
  const on = (p: string, l: string) => ({ kind: 'on', args: [p, l].map((x) => ({ id: f.id(x) })) });
  const premise = { ...on('E', 't'), key: 'premise' };
  const goal = on('H', 's');
  for (const fact of [premise, goal]) {
    const w = withFact(f.doc, fact);
    expect(evalClaim(w.doc, w.id, REGISTRY)).toEqual({ value: 'true', rung: 'exact over Q' });
  }
  const base = drain(knowledgeSteps(f.doc, REGISTRY, kinds));
  const extended = drain(
    knowledgeSteps(f.doc, REGISTRY, kinds, { extra: [premise], previous: base }),
  );
  expect(base.explain(goal)).toBeUndefined();
  expect(extended.explain(goal)?.parents).toEqual(['premise']);
});
