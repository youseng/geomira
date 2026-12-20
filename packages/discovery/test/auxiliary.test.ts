import { expect, it } from 'vitest';
import { evalClaim } from '@geomira/claims/eval-claim';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { screenFigure } from '@geomira/claims/screen';
import { c, Figure, n, type Arg } from '../../claims/test/helpers/build';
import { auxiliaryUnits } from '../src/auxiliary';
import { asFact, withFact } from '../src/confirm';
import { makeCandidate } from '../src/candidates';
import { knowledgeSteps } from '../src/derive';
import { begin } from '../src/find-state';
import { drain } from '../src/ticking';
import { DEFAULT_FIND_BUDGET, type FindBudget } from '../src/types';
import { REGISTRY as registry } from './helpers';

const kinds = claimKindRegistry();
function scan(f: Figure, budget: Partial<FindBudget> = {}) {
  const { doc } = f;
  const screen = screenFigure(doc, registry, 123);
  if ('reason' in screen) throw new Error(screen.reason);
  const k = drain(knowledgeSteps(doc, registry, kinds, { values: screen.values }));
  const s = begin(doc, { ...DEFAULT_FIND_BUDGET, ...budget }, kinds, screen, k);
  const angle = kinds.get('angle_eq');
  if (angle && doc.objects.some((x) => x.name === 'I')) {
    const c = makeCandidate(
      angle,
      Array.from('BAIIAC').map((x) => ({ id: f.id(x) })),
    );
    s.trueFacts.set(angle.name, [{ c, construction: false }]);
  }
  const units = drain(auxiliaryUnits({ kind: 'find', doc, seed: 2 }, { registry }, s));
  for (const u of units) {
    const w = withFact(doc, asFact(u));
    expect(evalClaim(w.doc, w.id, registry).value, u.key).toBe('true');
    expect(u.objects.every((id) => doc.objects.some((o) => o.id === id))).toBe(true);
  }
  const keys = units.map((u) => u.key);
  expect(new Set(keys).size).toBe(keys.length);
  const has = (kind: string, ...args: Arg[]) => {
    expect(units).toContainEqual(
      expect.objectContaining({ kind: kinds.get(kind), expressions: args.map((a) => f.expr(a)) }),
    );
  };
  return { units, has, caps: s.caps };
}

const line = (a: string, b: string) => c('line', a, b);
const abc = () => new Figure().point('A', 1, 5).point('B', -3, -1).point('C', 4, 2);

it('tests midpoints and joins even when the solver draws neither', () => {
  const f = abc().def('D', 'reflect', 'C', c('midpoint', 'A', 'B'));
  const { has } = scan(f);
  has('on', c('midpoint', 'A', 'B'), line('C', 'D'));
  has('on', c('midpoint', 'C', 'D'), line('A', 'B'));
});

it('finds incidences with a circle at an unnamed intersection', () => {
  const f = abc().point('D', 4, -2);
  const x = c('intersect', line('A', 'B'), line('C', 'D'));
  f.def('w', 'circle', 'A', x);
  scan(f).has('on', x, 'w');
});

it('finds the three medians and the lines of the medial triangle', () => {
  const f = abc()
    .def('X', 'midpoint', 'B', 'C')
    .def('Y', 'midpoint', 'A', 'C')
    .def('Z', 'midpoint', 'A', 'B');
  const { units } = scan(f);
  const meets = units.filter((u) => u.kind.name === 'concurrent').map((u) => u.expressions);
  const medians = [line('A', 'X'), line('B', 'Y'), line('C', 'Z')].map((x) => f.expr(x));
  expect(meets).toContainEqual(expect.arrayContaining(medians));
  expect(units.filter((u) => u.kind.name === 'parallel')).toHaveLength(3);
});

it('screens tangency, perpendicularity and angle bisectors in the unextended drawing', () => {
  const f = abc()
    .def('w', 'circle', 'A', 'B')
    .def('T', 'on', c('perp', 'B', line('A', 'B')), n(2))
    .def('I', 'incenter', 'A', 'B', 'C');
  const { has } = scan(f);
  has('tangent', line('B', 'T'), 'w');
  has('perpendicular', line('A', 'B'), line('B', 'T'));
  has('on', 'I', c('bisector', 'B', 'A', 'C'));
});

it('repeated points, passing coincidences and existing definitions add no claims', () => {
  const f = new Figure()
    .point('A', -1, 0)
    .point('B', 1, 0)
    .point('P', 0, 0)
    .point('Q', 0, 1)
    .point('C', -1, 0)
    .def('l', 'line', 'A', 'B');
  expect(scan(f).units).toEqual([]);
});

it('caps both point pairs and attempted comparisons, and reports both', () => {
  const f = abc().point('D', 9, 4);
  const { caps, units } = scan(f, { probeLimit: 2, inlineLimit: 1 });
  expect(caps.some((t) => t.includes('point pair'))).toBe(true);
  expect(caps.some((t) => t.includes('auxiliary'))).toBe(true);
  expect(units).toEqual([]);
});

it('uses full lines for their meet even if both are drawn as segments', () => {
  const f = abc().point('D', 4, -2);
  const x = c('intersect', line('A', 'B'), line('C', 'D'));
  f.def('u', 'segment', 'A', 'B').def('v', 'segment', 'C', 'D').def('w', 'circle', 'A', x);
  const { units, has } = scan(f);
  has('on', x, 'w');
  expect(units.flatMap((u) => u.objects)).not.toContain(f.id('u'));
});

it('states which two joins meet even if those lines were named', () => {
  const f = abc().point('D', 4, -2);
  const x = c('intersect', line('A', 'B'), line('C', 'D'));
  f.def('u', 'line', 'A', 'B').def('v', 'line', 'C', 'D').def('w', 'circle', 'A', x);
  scan(f).has('on', x, 'w');
});

it('does not repeat the same concurrence with every mix of segments and supporting lines', () => {
  const f = abc()
    .def('X', 'midpoint', 'B', 'C')
    .def('Y', 'midpoint', 'A', 'C')
    .def('Z', 'midpoint', 'A', 'B')
    .def('s', 'segment', 'A', 'X')
    .def('t', 'segment', 'B', 'Y')
    .def('r', 'segment', 'C', 'Z');
  const { units } = scan(f);
  const meets = units.filter((u) => u.kind.name === 'concurrent');
  expect(meets).toHaveLength(1);
  expect(meets[0]?.expressions?.every((e) => e.kind === 'call' && e.tool === 'line')).toBe(true);
});

it('prefers the midpoint equality to repeating an incidence for every line through that point', () => {
  const f = abc().def('D', 'reflect', 'C', 'B').def('l', 'line', 'A', 'B');
  const { units, has } = scan(f);
  has('equal', 'B', c('midpoint', 'C', 'D'));
  const midpoint = f.expr(c('midpoint', 'C', 'D'));
  const repeated = units.filter((u) => u.kind.name === 'on').map((u) => u.expressions?.[0]);
  expect(repeated).not.toContainEqual(midpoint);
});
