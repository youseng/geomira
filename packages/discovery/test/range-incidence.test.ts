import { expect, it } from 'vitest';
import { evalClaim } from '@geomira/claims/eval-claim';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { Figure, n } from '../../claims/test/helpers/build';
import { withFact } from '../src/confirm';
import { knowledgeSteps } from '../src/derive';
import { drain } from '../src/ticking';
import { REGISTRY } from './helpers';

function check(f: Figure, p: string, curve: string, holds: boolean): void {
  const k = drain(knowledgeSteps(f.doc, REGISTRY, claimKindRegistry()));
  const target = { kind: 'on', args: [{ id: f.id(p) }, { id: f.id(curve) }] };
  const added = withFact(f.doc, target);
  expect(evalClaim(added.doc, added.id, REGISTRY).value).toBe(holds ? 'true' : 'false');
  expect(k.derives(target) !== undefined).toBe(holds);
  expect(k.explain(target) !== undefined).toBe(holds);
}

it('a point on a line need not be within the range of a segment or ray with that carrier', () => {
  const f = new Figure()
    .point('A', 0, 0)
    .point('B', 3, 0)
    .def('s', 'segment', 'A', 'B')
    .def('r', 'ray', 'A', 'B')
    .def('l', 'line', 'A', 'B')
    .def('X', 'on', 'l', n(-2))
    .def('Y', 'on', 's', n('1/3'));
  check(f, 'X', 's', false);
  check(f, 'X', 'r', false);
  check(f, 'Y', 's', true);
  check(f, 'Y', 'l', true);
  check(f, 'B', 's', true);
});

it('points on a full circle need not be inside an arc of that same circle', () => {
  const f = new Figure()
    .point('A', 1, 0)
    .point('B', 0, 1)
    .point('C', -1, 0)
    .def('k', 'circumcircle', 'A', 'B', 'C')
    .def('a', 'arc', 'A', 'B', 'C')
    .def('X', 'on', 'k', n(-1), n(1));
  check(f, 'X', 'a', false);
  check(f, 'B', 'a', true);
});

it('a foot on the extension is a carrier incidence only', () => {
  const f = new Figure()
    .point('A', 0, 0)
    .point('B', 2, 0)
    .point('P', -2, 3)
    .def('s', 'segment', 'A', 'B')
    .def('r', 'ray', 'A', 'B')
    .def('l', 'line', 'A', 'B')
    .def('X', 'foot', 'P', 's')
    .def('Y', 'foot', 'P', 'r');
  check(f, 'X', 's', false);
  check(f, 'Y', 'r', false);
  check(f, 'X', 'l', true);
  check(f, 'Y', 'l', true);
});

it('an image on the full line is not necessarily an image on its shorter segment', () => {
  const f = new Figure()
    .point('A', 0, 0)
    .point('B', 2, 0)
    .def('l', 'line', 'A', 'B')
    .def('s', 'segment', 'A', 'B')
    .def('X', 'on', 'l', n(3))
    .def('r', 'rotate', 'A', n(90))
    .derived('rot', 'r');
  check(f, 'X*', 's*', false);
  check(f, 'X*', 'l*', true);
});

it('a radical centre on an extended common chord need not lie on the chord segment', () => {
  const f = new Figure()
    .point('A', 0, 0)
    .point('B', 6, 0)
    .point('C', 2, 5)
    .def('r', 'circle', 'A', 'C')
    .def('s', 'circle', 'B', 'C')
    .def('t', 'circle', 'C', n(12))
    .def('Q', 'other', 'r', 's', 'C')
    .def('b', 'radical_axis', 's', 't')
    .def('d', 'radical_axis', 'r', 't')
    .def('R', 'intersect', 'b', 'd')
    .def('a', 'segment', 'C', 'Q')
    .def('l', 'line', 'C', 'Q');
  const ids = (...xs: string[]) => xs.map((x) => ({ id: f.id(x) }));
  const common = { kind: 'collinear', args: ids('R', 'C', 'Q'), key: 'radical centre' };
  const added = withFact(f.doc, common);
  expect(evalClaim(added.doc, added.id, REGISTRY).value).toBe('true');
  const k = drain(knowledgeSteps(f.doc, REGISTRY, claimKindRegistry(), { extra: [common] }));
  const onSegment = { kind: 'on', args: ids('R', 'a') };
  const tested = withFact(f.doc, onSegment);
  expect(evalClaim(tested.doc, tested.id, REGISTRY)).toEqual({
    value: 'false',
    rung: 'exact over Q',
  });
  expect(k.derives(onSegment)).toBeUndefined();
  expect(k.explain(onSegment)).toBeUndefined();
  expect(k.explain({ kind: 'on', args: ids('R', 'l') })?.parents).toEqual(['radical centre']);
});

it('a true range premise for a foot still depends on that premise', () => {
  const f = new Figure()
    .point('A', 0, 0)
    .point('B', 2, 0)
    .point('P', 1, 3)
    .def('s', 'segment', 'A', 'B')
    .def('X', 'foot', 'P', 's');
  const target = { kind: 'on', args: [{ id: f.id('X') }, { id: f.id('s') }] };
  const premise = { ...target, key: 'interior foot' };
  const added = withFact(f.doc, target);
  expect(evalClaim(added.doc, added.id, REGISTRY).value).toBe('true');
  expect(
    drain(knowledgeSteps(f.doc, REGISTRY, claimKindRegistry())).derives(target),
  ).toBeUndefined();
  const k = drain(knowledgeSteps(f.doc, REGISTRY, claimKindRegistry(), { extra: [premise] }));
  expect(k.explain(target)?.parents).toEqual(['interior foot']);
});
