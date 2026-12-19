/** Cost shortcuts over inline expressions. Check the original claim with exact arithmetic. */
import { expect, it } from 'vitest';
import { ask } from './inline-check';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { createRng } from '@geomira/num/rng';
import { c, Figure, n } from '../../claims/test/helpers/build';
import { asFact, withFact } from '../src/confirm';
import { evalClaim } from '@geomira/claims/eval-claim';
import { explain } from '../src/explain';
import { knowledgeSteps } from '../src/derive';
import { inlineRule } from '../src/inline-rules';

import { ProbePool } from '../src/probe-pool';
import { drain } from '../src/ticking';
import { REGISTRY as registry } from './helpers';

const kinds = claimKindRegistry();
const mid = (a: string, b: string) => c('midpoint', a, b);
const join = (a: string, b: string) => c('line', a, b);

it('reflection gives midpoints on the mirror and concurrent pairs of reflected joins', () => {
  const rng = createRng(10273);
  for (let i = 0; i < 40; i++) {
    const f = new Figure()
      .point('A', -6, 0)
      .point('B', 6, 0)
      .def('l', 'line', 'A', 'B')
      .point('C', rng.nextInt(20), 1 + rng.nextInt(9))
      .point('D', -2 - rng.nextInt(20), 10 + rng.nextInt(9))
      .def('U', 'reflect', 'C', 'l')
      .def('V', 'reflect', 'D', 'l');
    expect(ask(f, 'on', mid('C', 'U'), 'l')).toBeDefined();
    expect(ask(f, 'concurrent', 'l', join('C', 'D'), join('V', 'U'))).toBeDefined();
    expect(ask(f, 'concurrent', 'l', join('C', 'V'), join('D', 'U'))).toBeDefined();
    expect(ask(f, 'on', mid('C', 'V'), 'l')).toBeUndefined();
  }
});

it('the converse midpoint rule needs distinct endpoints on one line and equal distances', () => {
  const rng = createRng(1073);
  for (let i = 0; i < 40; i++) {
    const f = new Figure()
      .point('A', -7, rng.nextInt(7))
      .point('B', rng.nextInt(15), rng.nextInt(7))
      .def('X', 'homothety', 'B', 'A', n(2))
      .def('Y', 'homothety', 'B', 'A', n(-2));
    expect(ask(f, 'equal', 'B', mid('X', 'A'))).toBeDefined();
    expect(ask(f, 'equal', 'B', mid('Y', 'A'))).toBeUndefined();
  }
});

it('a midpoint stays on the full line of both endpoints but a carrier is insufficient for a range', () => {
  const f = new Figure()
    .point('A', 0, 0)
    .point('B', 3, 2)
    .def('l', 'line', 'A', 'B')
    .def('X', 'reflect', 'B', 'A')
    .def('Y', 'reflect', 'X', 'B')
    .def('s', 'segment', 'A', 'B');
  expect(ask(f, 'on', mid('Y', 'B'), 'l')).toBeDefined();
  expect(ask(f, 'on', mid('Y', 'B'), 's')).toBeUndefined();
});

it('a reflection pair cannot give a range or a concurrence of parallel lines', () => {
  const f = new Figure()
    .point('A', -1, 0)
    .point('B', 1, 0)
    .def('s', 'segment', 'A', 'B')
    .point('C', 5, 2)
    .point('D', 8, 2)
    .def('U', 'reflect', 'C', 's')
    .def('V', 'reflect', 'D', 's');
  expect(ask(f, 'on', mid('C', 'U'), 's')).toBeUndefined();
  expect(ask(f, 'concurrent', 's', join('C', 'D'), join('U', 'V'))).toBeUndefined();
});

it('two independent incidences on the same complete line suffice for their midpoint', () => {
  const rng = createRng(107445);
  for (let i = 0; i < 45; i++) {
    const f = new Figure()
      .point('A', -10, rng.nextInt(6))
      .point('B', 1 + rng.nextInt(9), 1 + rng.nextInt(8))
      .point('C', 1, 22)
      .def('s', 'segment', 'A', 'B')
      .def('l', 'line', 'A', 'B')
      .def('X', 'on', 'l', n(-1 - rng.nextInt(3)))
      .def('Y', 'on', 'l', n(-5 - rng.nextInt(8)));
    expect(ask(f, 'on', mid('X', 'Y'), 'l')?.cost).toBeLessThanOrEqual(2);
    expect(ask(f, 'on', mid('X', 'Y'), 's')).toBeUndefined();
    expect(ask(f, 'on', mid('X', 'C'), 'l')).toBeUndefined();
  }
});

it('uses an inversion-invariant line only with the center on its carrier', () => {
  const rng = createRng(19129);
  for (let i = 0; i < 50; i++) {
    const f = new Figure()
      .point('O', 0, 0)
      .point('A', 1 + rng.nextInt(9), rng.nextInt(9))
      .def('B', 'homothety', 'A', 'O', n(2 + rng.nextInt(7)))
      .point('Z', -2, 7)
      .def('l', 'line', 'O', 'A')
      .def('s', 'segment', 'A', 'B')
      .def('u', 'line', 'Z', 'A')
      .def('inv', 'inversion', 'O', n(3))
      .def('Y', 'apply', 'inv', 'A')
      .def('m', 'apply', 'inv', 'l')
      .def('w', 'apply', 'inv', 'u')
      .def('t', 'apply', 'inv', 's');
    expect(ask(f, 'on', mid('A', 'Y'), 'm')).toBeDefined();
    expect(ask(f, 'on', mid('A', 'Y'), 't')).toBeUndefined();
    expect(ask(f, 'on', mid('A', 'Y'), 'w')).toBeUndefined();
    expect(ask(f, 'on', mid('Z', 'Y'), 'm')).toBeUndefined();
  }
});

it('uses both ordinary angles for an internal bisector, on either half-line', () => {
  const rng = createRng(10387);
  for (let i = 0; i < 40; i++) {
    const t = rng.nextInt(10) + 2;
    const f = new Figure()
      .point('A', t * t - 1, 0)
      .point('O', 0, 0)
      .point('B', 0, (i % 2 ? 1 : -1) * 2 * t)
      .def('I', 'incenter', 'A', 'O', 'B')
      .def('V', 'reflect', 'I', 'O')
      .def('W', 'rotate', 'V', 'O', n(90));
    const l = c('bisector', 'A', 'O', 'B');
    const pool = new ProbePool(f.doc, registry);
    const spec = kinds.get('on');
    if (!spec) throw new Error('missing on');
    const lid = pool.add(f.expr(l));
    const k = drain(knowledgeSteps(pool.document(), registry, kinds));
    const derive = (p: string) => {
      const args = [{ id: f.id(p) }, { id: lid }];
      const fact = asFact(pool.candidate(spec, args));
      return inlineRule(k, fact, { kind: 'on', args, key: fact.key });
    };
    expect(derive('V')?.steps.at(-1)?.rule).toBe('Equal ordinary angles on the bisector line');
    expect(derive('W')).toBeUndefined();
    expect(ask(f, 'on', 'V', l)).toBeDefined();
    expect(ask(f, 'on', 'W', l)).toBeUndefined();
  }
});

it('keeps the two-step midpoint incidence after a new equality changes the preferred line', () => {
  const rng = createRng(83845);
  for (let i = 0; i < 16; ++i) {
    const f = new Figure()
      .point('Y', 2, 3)
      .point('A', -rng.nextInt(12), 0)
      .point('B', 4 + rng.nextInt(12), 0)
      .point('C', 4, 4)
      .def('O', 'midpoint', 'B', c('reflect', 'B', 'A'))
      .def('l', 'line', 'A', 'B')
      .def('P', 'on', 'l', n(3))
      .def('Q', 'on', 'l', n(-2))
      .def('D', 'homothety', 'A', 'B', n('1/2'))
      .def('N', 'line', 'O', 'B');
    const pool = new ProbePool(f.doc, registry);
    const args = [{ id: pool.add(f.expr(mid('A', 'D'))) }, { id: f.id('l') }];
    const kind = kinds.get('on');
    if (!kind) throw new Error('on');
    const fact = asFact(pool.candidate(kind, args));
    const goal = withFact(f.doc, fact);
    expect(evalClaim(goal.doc, goal.id, registry).value).toBe('true');
    const names = new Map([[fact.key, args]]);
    const doc = pool.document();
    const k = drain(knowledgeSteps(doc, registry, kinds));
    const added = { kind: 'equal', args: ['A', 'O'].map((p) => ({ id: f.id(p) })), key: 'alias' };
    const extra = [added];
    const alias = withFact(doc, added);
    expect(evalClaim(alias.doc, alias.id, registry).value).toBe('true');
    const extended = drain(knowledgeSteps(doc, registry, kinds, { extra, previous: k }));
    const before = explain(k, fact, names);
    expect(before?.cost).toBe(2);
    const after = explain(extended, fact, names);
    expect(after?.cost).toBeLessThanOrEqual(2);
    expect(after?.steps.at(-1)?.output).toBe(fact.key);
    expect(explain(extended, fact, names)).toEqual(after);
  }
});
