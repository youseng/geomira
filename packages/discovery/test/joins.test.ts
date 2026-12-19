import { expect, it } from 'vitest';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { evalClaim } from '@geomira/claims/eval-claim';
import { createRng } from '@geomira/num/rng';
import { c, Figure, n, REGISTRY as registry } from '../../claims/test/helpers/build';
import { auxiliaryUnits } from '../src/auxiliary';
import { auxiliaryView } from '../src/auxiliary-view';
import { crossings, midpoints } from '../src/auxiliary-search';
import { asFact, withFact } from '../src/confirm';
import { begin } from '../src/find-state';
import { knowledgeSteps } from '../src/derive';
import { nearbySteps } from '../src/nearby';
import { inlineRule } from '../src/inline-rules';
import { ProbePool } from '../src/probe-pool';
import { drain } from '../src/ticking';
import { DEFAULT_FIND_BUDGET } from '../src/types';

const kinds = claimKindRegistry();
function search(f: Figure) {
  const doc = f.doc,
    job = { kind: 'find' as const, doc, seed: 12035 };
  const screen = drain(nearbySteps(doc, registry, 451));
  if ('reason' in screen) throw new Error(screen.reason);
  const known = drain(knowledgeSteps(doc, registry, kinds, { values: screen.values }));
  const state = begin(doc, DEFAULT_FIND_BUDGET, kinds, screen, known);
  return {
    view: () => drain(auxiliaryView(job, { registry }, state)),
    units: () => drain(auxiliaryUnits(job, { registry }, state)),
  };
}

it('never spends a slot for a new meet on two joins sharing a marked point', () => {
  const f = new Figure()
    .point('A', -3, 0)
    .point('B', 3, 0)
    .point('C', 5, 0)
    .point('D', 0, 2)
    .point('E', 0, -1)
    .point('F', -2, 4);
  const v = search(f).view();
  const expr = (a: string, b: string) => f.expr(c('line', a, b));
  const bad = [expr('A', 'B'), expr('D', 'E'), expr('A', 'C')];
  const found = [...crossings(v)].filter((x) => x?.kind === 'concurrent');
  expect(found.map((x) => x?.args)).not.toContainEqual(expect.arrayContaining(bad));
  for (const u of found) {
    const ids = u?.args.flatMap((e) =>
      e.kind === 'call' ? e.args.flatMap((q) => (q.kind === 'ref' ? [q.id] : [])) : [],
    );
    expect(new Set(ids).size).toBe(ids?.length);
  }
});

it('uses the explicitly drawn edge instead of earlier auxiliary points on its carrier', () => {
  const rng = createRng(7023);
  for (let i = 0; i < 48; i++) {
    const f = new Figure()
      .point('A', rng.nextInt(10) - 5, 4 + rng.nextInt(6))
      .point('B', -5, 0)
      .point('C', 6, 0)
      .def('P', 'on', c('line', 'A', c('midpoint', 'B', 'C')), n(2))
      .def('X', 'midpoint', 'B', 'C')
      .def('Y', 'midpoint', 'C', 'A')
      .def('Z', 'midpoint', 'A', 'B');
    if (i % 3 === 0) f.def('shape', 'polygon', 'Z', 'A', 'X');
    else f.def('side', i % 3 === 1 ? 'segment' : 'ray', 'X', 'A');
    const matches = search(f)
      .units()
      .filter((x) => x.kind.name === 'concurrent');
    const line = (a: string, b: string) => f.expr(c('line', a, b));
    expect(matches.map((x) => x.expressions)).toContainEqual(
      expect.arrayContaining([line('A', 'X'), line('B', 'Y'), line('C', 'Z')]),
    );
    for (const u of matches) {
      const w = withFact(f.doc, asFact(u));
      expect(evalClaim(w.doc, w.id, registry)).toEqual({ value: 'true', rung: 'exact over Q' });
    }
  }
});

it('asks about a midpoint crossing a line but leaves a whole segment on it to the ordinary scan', () => {
  for (const sign of [0, 1, -1]) {
    const f = new Figure()
      .point('A', -4, -sign)
      .point('B', 6, sign)
      .point('C', -3, 0)
      .point('D', 5, 0);
    const v = search(f).view();
    const pair = [f.expr(c('midpoint', 'A', 'B')), f.expr(c('line', 'C', 'D'))];
    const args = [...midpoints(v)].filter((x) => x?.kind === 'on').map((x) => x?.args);
    if (sign) expect(args).toContainEqual(pair);
    else expect(args).not.toContainEqual(pair);
  }
});

it('rewrites a recorded incenter incidence only with witnesses for every bisector argument', () => {
  const rng = createRng(7315);
  for (let i = 0; i < 60; i++) {
    const t = 2 + rng.nextInt(11);
    const y = i % 2 ? 2 * t : -2 * t;
    const f = new Figure()
      .point('A', t * t - 1, 0)
      .point('O', 0, 0)
      .point('B', 0, y)
      .def('I', 'incenter', 'A', 'O', 'B')
      .point('Q', 0, 0)
      .point('R', 0, y)
      .point('X', 0, -y);
    const spec = kinds.get('on');
    if (!spec) throw new Error('missing on');
    const pool = new ProbePool(f.doc, registry);
    const line = (x: string) => pool.add(f.expr(c('bisector', x, 'Q', 'A')));
    const right = line('R'),
      wrong = line('X');
    const extra = (
      [
        ['O', 'Q'],
        ['B', 'R'],
      ] as const
    ).map(([u, v]) => ({
      kind: 'equal',
      key: u + '=' + v,
      args: [{ id: f.id(u) }, { id: f.id(v) }],
    }));
    const doc = pool.document();
    for (const [j, id] of [right, wrong].entries()) {
      const args = [{ id: f.id('I') }, { id }];
      const fact = asFact(pool.candidate(spec, args));
      const goal = withFact(f.doc, fact);
      expect(evalClaim(goal.doc, goal.id, registry)).toEqual({
        value: j ? 'false' : 'true',
        rung: 'exact over Q',
      });
      for (const count of [0, 1, 2]) {
        const k = drain(knowledgeSteps(doc, registry, kinds, { extra: extra.slice(0, count) }));
        const d = inlineRule(k, fact, { kind: 'on', args, key: fact.key });
        if (j || count < 2) expect(d).toBeUndefined();
        else {
          expect(d?.cost).toBe(1);
          expect(d?.parents.slice().sort()).toEqual(['B=R', 'O=Q']);
          expect(d?.steps.at(-1)?.output).toBe(fact.key);
        }
      }
    }
  }
});
