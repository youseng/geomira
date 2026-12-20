/** ADR-0259. Same four marks, different givens. Test what survives the full finder. */
import { expect, it } from 'vitest';
import { evalClaim } from '@geomira/claims/eval-claim';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { createRng } from '@geomira/num/rng';
import { Figure, REGISTRY, c, n, near, other } from '../../claims/test/helpers/build';
import { withFact } from '../src/confirm';
import { knowledgeSteps } from '../src/derive';
import { find } from '../src/find';
import { follows, structureFromAngles } from '../src/explain';
import type { Fact } from '../src/types';
import { drain } from '../src/ticking';
import { statement } from './configuration-library-helpers';

const text = (value: string) => ({ kind: 'str' as const, value });
function base(side = 1, scale = 1, offset = 0) {
  return new Figure()
    .point('A', offset - 3 * scale, 0)
    .point('B', offset + 3 * scale, 0)
    .point('C', offset + 2 * scale, 4 * scale)
    .point('U', offset, side * scale)
    .point('V', offset + scale, side * 8 * scale);
}

function specify(f: Figure, right = false, name = 'X', endpoint = 'V', measurement?: string) {
  const path = 'path' + name;
  return f
    .def(
      path,
      'condition_path',
      text('angle/near/all/unrelated/primary'),
      'A',
      'B',
      right ? n(90) : (measurement ?? c('angle', 'A', 'C', 'B')),
      c('segment', 'U', endpoint),
      n(-1),
      'U',
      'A',
      'A',
      endpoint,
    )
    .def(name, 'condition_member', path, text('choose'));
}

function search(f: Figure, tests = 60) {
  const r = find(
    { kind: 'find', doc: f.doc, seed: 12035, budget: { n: 16, tests } },
    { registry: REGISTRY },
  );
  if (r.kind !== 'found') throw new Error(r.kind);
  return r;
}

it('reports a tested circle from equal angles, collapsing its other chords', () => {
  const f = specify(base());
  const r = search(f);
  const key = statement(f, ['concyclic', 'A', 'B', 'C', 'X']).key;
  expect(r.facts.map((x) => x.key)).toEqual([key]);
  const circle = r.facts[0];
  expect(circle?.tier).toBe(2);
  expect(circle?.rungs).toContain('16/16');
  expect(circle?.derivation).toMatchObject({ rule: 'angles', cost: 1, parents: [] });
  expect(circle?.derivation?.steps.at(-1)?.output).toBe(key);
  expect(circle?.consequences?.shown.some((x) => x.kind === 'dangle')).toBe(true);
  expect(r.construction.shown.some((x) => x.key === key)).toBe(false);
});

it('uses a specified right angle, but leaves the routine two-foot case in the index', () => {
  const given = specify(base().def('F', 'foot', 'A', 'B', 'C'), true);
  const key = statement(given, ['concyclic', 'A', 'B', 'F', 'X']).key;
  const circle = search(given).facts.find((x) => x.key === key);
  expect(circle?.tier).toBe(2);
  expect(
    circle?.derivation?.steps.some((s) => s.rule === 'Right angle specified by the construction'),
  ).toBe(true);
  given.def('l', 'line', 'A', 'X').def('m', 'line', 'X', 'B');
  expect(search(given).facts.find((x) => x.key === key)?.tier).toBe(2);
  const feet = base().def('F', 'foot', 'A', 'B', 'C').def('X', 'foot', 'B', 'A', 'V');
  const r = search(feet);
  expect(r.facts.some((x) => x.kind === 'concyclic')).toBe(false);
  expect(r.construction.shown.some((x) => x.kind === 'concyclic')).toBe(true);
});

it('leaves an explicit host and its direct angle consequences hidden', () => {
  const f = base()
    .def('w', 'circumcircle', 'A', 'B', 'C')
    .def('X', 'intersect', c('segment', 'U', 'V'), 'w', near('V'));
  const r = search(f);
  expect(r.facts).toEqual([]);
  expect(r.construction.shown.some((x) => x.kind === 'concyclic')).toBe(true);
});

it('reports one new circle when the host is named or two vertices are specified', () => {
  const named = specify(base().def('w', 'circumcircle', 'A', 'B', 'C'));
  expect(search(named).facts.map((x) => x.kind)).toEqual(['concyclic']);
  const pair = specify(specify(base().point('W', -2, 7)), false, 'Y', 'W');
  const circles = search(pair).facts.filter((x) => x.kind === 'concyclic');
  expect(circles.map((x) => x.objects.length)).toEqual([5]);
  expect(circles[0]?.derivation).toMatchObject({ rule: 'angles', cost: 2 });
});

it('keeps the local test mandatory even for a direct converse', () => {
  const r = search(specify(base()), 0);
  expect(r.facts).toEqual([]);
  expect(r.untested).toBeGreaterThan(0);
  expect(search(specify(base(-1))).facts.some((x) => x.kind === 'concyclic')).toBe(false);
});

it('respects orientation across translations, changes of scale and reflections', () => {
  const rng = createRng(25901);
  for (let i = 0; i < 24; i++) {
    const f = specify(
      base(i % 2 ? 1 : -1, (i % 4 < 2 ? -1 : 1) * (1 + rng.nextInt(8)), rng.nextInt(30)),
    );
    const goal = statement(f, ['concyclic', 'A', 'B', 'C', 'X']);
    const w = withFact(f.doc, goal);
    const k = drain(knowledgeSteps(f.doc, REGISTRY, claimKindRegistry()));
    expect(evalClaim(w.doc, w.id, REGISTRY).value).toBe(i % 2 ? 'true' : 'false');
    expect(k.explain(goal)?.rule).toBe(i % 2 ? 'angles' : undefined);
  }
});

it('uses a named measurement identically whether the name is referenced or not', () => {
  for (const name of ['m', undefined]) {
    const f = specify(base().def('m', 'angle', 'A', 'C', 'B'), false, 'X', 'V', name);
    const k = drain(knowledgeSteps(f.doc, REGISTRY, claimKindRegistry()));
    expect(k.explain(statement(f, ['angle_eq', 'A', 'X', 'B', 'A', 'C', 'B']))?.cost).toBe(0);
    expect(search(f).facts.map((x) => x.tier)).toEqual([2]);
  }
});

it('remembers each measured angle when the second construction reuses its reference', () => {
  const rng = createRng(25911);
  for (let i = 0; i < 12; i++) {
    const s = 1 + rng.nextInt(10);
    const f = specify(specify(base(1, s).point('W', -2 * s, 7 * s)), false, 'Y', 'W');
    const k = drain(knowledgeSteps(f.doc, REGISTRY, claimKindRegistry()));
    for (const x of ['X', 'Y']) {
      const goal = statement(f, ['angle_eq', 'A', x, 'B', 'A', 'C', 'B']);
      const w = withFact(f.doc, goal);
      expect(evalClaim(w.doc, w.id, REGISTRY).value).toBe('true');
      expect(k.explain(goal)?.cost).toBe(0);
    }
  }
});

function sides(scale: number, offset: number) {
  return new Figure()
    .point('A', offset - scale, 6 * scale)
    .point('B', offset - 4 * scale, 0)
    .point('C', offset + 4 * scale, 0)
    .def('F', 'on', c('segment', 'B', 'A'), n('3/8'))
    .def('E', 'on', c('segment', 'C', 'A'), n('4/7'));
}

it('shows the new circle from two chord pairs, keeping the two given circles hidden', () => {
  const rng = createRng(25922);
  for (let i = 0; i < 18; i++) {
    const f = sides((1 + rng.nextInt(8)) * (i % 2 ? -1 : 1), rng.nextInt(14))
      .def('D', 'on', c('segment', 'B', 'C'), n('2/5'))
      .def('u', 'circumcircle', 'B', 'F', 'D')
      .def('v', 'circumcircle', 'C', 'D', 'E')
      .def('P', 'intersect', 'u', 'v', other('D'));
    const goal = statement(f, ['concyclic', 'A', 'E', 'F', 'P']);
    const w = withFact(f.doc, goal);
    expect(evalClaim(w.doc, w.id, REGISTRY).value).toBe('true');
    const k = drain(knowledgeSteps(f.doc, REGISTRY, claimKindRegistry()));
    expect(k.explain(goal)?.rule).toBe('angles');
    if (i > 1) continue;
    const r = search(f);
    expect(r.facts.filter((x) => x.kind === 'concyclic').map((x) => x.key)).toEqual([goal.key]);
    expect(r.facts.find((x) => x.key === goal.key)?.standard?.name).toBe('Miquel point');
    expect(r.facts.some((x) => x.kind === 'dangle')).toBe(false);
  }
});

it('shows the alignment obtained by reversing the circle construction', () => {
  const f = sides(1, 0)
    .def('u', 'circumcircle', 'A', 'F', 'E')
    .def('P', 'on', 'u', n(265))
    .def('v', 'circumcircle', 'B', 'F', 'P')
    .def('w', 'circumcircle', 'C', 'E', 'P')
    .def('D', 'intersect', 'v', 'w', other('P'));
  const r = search(f);
  const goal = statement(f, ['collinear', 'B', 'C', 'D']);
  expect(r.facts.some((x) => x.key === goal.key)).toBe(true);
  expect(r.facts.some((x) => x.kind === 'dangle')).toBe(false);
});

it('distinguishes an actual angle premise from a known circle or an unrelated premise', () => {
  const f = new Figure().point('A', -5, 0).point('B', 0, -5).point('C', 3, 4).point('D', 5, 0);
  const goal = statement(f, ['concyclic', 'A', 'B', 'C', 'D']);
  const given = statement(f, ['dangle', 1, 'A', 'C', 'B', 'A', 'D', 'B']);
  const build = (extra: Fact[]) =>
    drain(knowledgeSteps(f.doc, REGISTRY, claimKindRegistry(), { extra }));
  const angles = build([given]);
  const d = angles.explain(goal);
  if (!d) throw new Error('Missing angle witness');
  expect(structureFromAngles(angles, goal, d)).toBe(true);
  expect(structureFromAngles(build([given, goal]), goal, d)).toBe(false);
  expect(structureFromAngles(build([]), goal, d)).toBe(false);
  expect(structureFromAngles(angles, given, d)).toBe(false);
  expect(follows(angles, goal)).toBe(false);
  expect(follows(build([goal]), given)).toBe(true);
});

it('only uses the actual endpoints of a named radius measurement', () => {
  for (const s of [1, -1, 8, -11]) {
    const f = base(1, s)
      .def('r', 'dist', 'A', 'B')
      .def(
        'path',
        'condition_path',
        text('radius/near/all/unrelated/primary'),
        'A',
        'B',
        'r',
        c('line', 'U', 'V'),
        n(-1),
        'U',
        'A',
        'A',
        'V',
      )
      .def('X', 'condition_member', 'path', text('choose'));
    const k = drain(knowledgeSteps(f.doc, REGISTRY, claimKindRegistry()));
    const goal = statement(f, ['length', 'A', 'X', 'A', 'B', 1]);
    const w = withFact(f.doc, goal);
    expect(evalClaim(w.doc, w.id, REGISTRY).value).toBe('true');
    expect(k.explain(goal)?.cost).toBe(0);
    expect(k.explain(statement(f, ['length', 'A', 'X', 'A', 'C', 1]))).toBeUndefined();
  }
});
