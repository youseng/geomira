/** A point on either bisector has equal distances to the two carriers. */
import { expect, it } from 'vitest';
import { evalClaim } from '@geomira/claims/eval-claim';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { ONE } from '@geomira/num/rational';
import { createRng } from '@geomira/num/rng';
import { Figure, c, n } from '../../claims/test/helpers/build';
import { withFact } from '../src/confirm';
import type { FactData } from '../src/closure-data';
import { knowledgeSteps } from '../src/derive';
import { drain } from '../src/ticking';
import { REGISTRY as registry } from './helpers';

const kinds = claimKindRegistry();

function example(x: number, y: number, k: number, sign: number) {
  const f = new Figure()
    .point('P', x, y)
    .point('A', x + 3 * k, y + sign * 4 * k)
    .point('B', x - 3 * k, y + sign * 4 * k)
    .point('O', x, y + sign * 5 * k)
    .point('R', x + 3 * k, y + sign * 5 * k)
    .def('l', 'ray', 'A', 'P')
    .def('m', 'segment', 'P', 'B')
    .def('w', 'circle', 'O', 'R');
  const args = (...names: string[]) => names.map((t) => ({ id: f.id(t) }));
  const touch = (line: string, circle = 'w') => ({
    kind: 'tangent',
    args: args(line, circle),
    key: line + '-' + circle,
  });
  const bisect = {
    kind: 'dangle',
    args: [{ lit: ONE }, ...args('A', 'P', 'O', 'O', 'P', 'B')],
    key: 'equal-turns',
  };
  const explain = (fact: FactData, extra: FactData[] = []) => {
    const kn = drain(knowledgeSteps(f.doc, registry, kinds, { extra }));
    const { key, ...data } = fact;
    expect(key).toBeDefined();
    return kn.explain(data);
  };
  const current = (fact: FactData) => {
    const w = withFact(f.doc, fact);
    return evalClaim(w.doc, w.id, registry);
  };
  return { f, touch, bisect, explain, current };
}

it('uses the actual center to line distance, including a named length and a projected point', () => {
  const random = createRng(8192);
  for (let i = 0; i < 36; i++) {
    const { f, touch, explain, current } = example(
      random.nextInt(90),
      random.nextInt(10),
      random.nextInt(40) + 1,
      i % 2 ? 1 : -1,
    );
    f.def('r', 'dist', 'O', 'l')
      .def('direct', 'circle', 'O', c('dist', 'O', 'l'))
      .def('indirect', 'circle', 'O', 'r')
      .def('project', 'circle', 'O', c('foot', 'O', 'l'));
    for (const name of ['direct', 'indirect', 'project']) {
      const target = touch('l', name);
      expect(current(target).value).toBe('true');
      expect(explain(target)?.cost, name).toBe(0);
    }
    expect(explain(touch('l'))).toBeUndefined();
  }
});

it('reads two actual tangencies and derives the converse only with its angle premise', () => {
  const random = createRng(8193);
  for (let i = 0; i < 48; i++) {
    const { touch, bisect, explain, current } = example(
      random.nextInt(60),
      random.nextInt(60),
      random.nextInt(30) + 1,
      i % 2 ? 1 : -1,
    );
    const a = touch('l'),
      b = touch('m');
    for (const fact of [a, b, bisect])
      expect(current(fact)).toMatchObject({ value: 'true', rung: 'exact over Q' });
    const fromContacts = explain(bisect, [a, b]);
    expect(fromContacts?.parents.slice().sort()).toEqual(['l-w', 'm-w']);
    const converse = explain(b, [a, bisect]);
    expect(converse?.parents.slice().sort()).toEqual(['equal-turns', 'l-w']);
    expect(explain(bisect, [a])).toBeUndefined();
    expect(explain(b, [a])).toBeUndefined();
    expect(explain(b, [bisect])).toBeUndefined();
  }
});

it('transfers a construction contact through known turns, including the external bisector', () => {
  for (const theta of [-36, -12, 17, 32]) {
    for (const offset of [0, 90]) {
      const f = new Figure()
        .point('O', 0, 0)
        .point('A', 1, 0)
        .def('l', 'line', 'O', 'A')
        .def('m', 'rotate', 'l', 'O', n(theta * 2))
        .def('b', 'rotate', 'l', 'O', n(theta + offset))
        .def('I', 'on', 'b', n(4))
        .def('w', 'circle', 'I', c('foot', 'I', 'l'));
      const fact = { kind: 'tangent', args: ['m', 'w'].map((t) => ({ id: f.id(t) })) };
      const w = withFact(f.doc, fact);
      expect(evalClaim(w.doc, w.id, registry).value).toBe('true');
      const d = drain(knowledgeSteps(f.doc, registry, kinds)).explain(fact);
      expect(d?.steps.some((s) => s.rule.includes('bisector'))).toBe(true);
      expect(d?.parents).toEqual([]);
    }
  }
});

it('refuses a different center, a point distance, duplicate tangents or a collapsed radius', () => {
  const { f, touch, bisect, explain } = example(0, 0, 1, 1);
  f.def('wrong', 'circle', 'O', c('dist', 'R', 'l'))
    .def('pointRadius', 'circle', 'O', c('dist', 'O', 'R'))
    .def('zero', 'circle', 'P', c('dist', 'P', 'l'))
    .def('again', 'line', 'A', 'P');
  for (const circle of ['wrong', 'pointRadius', 'zero'])
    expect(explain(touch('l', circle))).toBeUndefined();
  expect(explain(bisect, [touch('l'), touch('again')])).toBeUndefined();
});
