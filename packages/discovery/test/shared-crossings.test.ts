/** Shared names for determined intersections (ADR-0152). */
import { evalClaim } from '@geomira/claims/eval-claim';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { createRng } from '@geomira/num/rng';
import { expect, it } from 'vitest';
import { Figure, REGISTRY } from '../../claims/test/helpers/build';
import { withFact } from '../src/confirm';
import { knowledgeSteps } from '../src/derive';
import { drain } from '../src/ticking';

const kinds = claimKindRegistry();

function check(f: Figure, premises: string[][], goal: string, ...names: string[]) {
  const fact = (kind: string, objects: string[]) => ({
    kind,
    args: objects.map((x) => ({ id: f.id(x) })),
  });
  const test = (g: ReturnType<typeof fact>) => {
    const x = withFact(f.doc, g);
    return evalClaim(x.doc, x.id, REGISTRY);
  };
  const extra = premises.map(([kind, ...xs], i) => ({
    key: 'given' + String(i),
    ...fact(kind ?? '', xs),
  }));
  for (const x of extra) expect(test(x)).toEqual({ value: 'true', rung: 'exact over Q' });
  const k = drain(knowledgeSteps(f.doc, REGISTRY, kinds, { extra }));
  const g = fact(goal, names);
  const d = k.explain(g),
    value = test(g);
  if (d) expect(value).toEqual({ value: 'true', rung: 'exact over Q' });
  return { d, value };
}

function pencil(x: number, y: number, h: number, same = false, marked = false) {
  const f = new Figure()
    .point('A', x - 2 * h, y)
    .point('B', x + 4 * h, y)
    .point('C', x, y + 3 * h)
    .point('D', x, y - 4 * h)
    .point('E', x + h, y + h)
    .point('F', x + 3 * h, y + (same ? 5 : 3) * h)
    .point('T', x + (same ? 0 : 2) * h, y + (same ? 0 : 2) * h)
    .def('l', 'line', 'A', 'B')
    .def('m', 'line', 'C', 'D')
    .def('p', 'line', 'T', 'E')
    .def('q', 'line', 'T', 'F');
  if (marked) f.def('M', 'intersect', 'l', 'm');
  return f;
}

const first = ['concurrent', 'l', 'm', 'p'];
const second = ['concurrent', 'q', 'l', 'm'];

it('two pencils sharing independent lines determine the same center', () => {
  const rng = createRng(15201);
  for (let i = 0; i < 64; i++) {
    const f = pencil(
      rng.nextInt(24) - 12,
      rng.nextInt(24) - 12,
      (i % 2 === 0 ? 1 : -1) * (rng.nextInt(6) + 1),
    );
    const { d } = check(
      f,
      i % 2 === 0 ? [first, second] : [second, first],
      'collinear',
      'E',
      'F',
      'T',
    );
    expect(d?.parents.slice().sort()).toEqual(['given0', 'given1']);
    expect(d?.steps.some((s) => s.rule.includes('intersection'))).toBe(true);
    expect(check(f, [first], 'collinear', 'E', 'F', 'T').d).toBeUndefined();
  }
});

it('reads a marked pencil center only with the concurrence as an input', () => {
  const f = pencil(-2, 3, 2, false, true);
  expect(check(f, [], 'on', 'M', 'p').d).toBeUndefined();
  expect(check(f, [first], 'on', 'M', 'p').d?.parents).toEqual(['given0']);
});

it('a second common mark that coincides with the center never identifies two lines', () => {
  for (const marked of [true, false]) {
    const { d, value } = check(
      pencil(2, 7, -1, true, marked),
      [first, second],
      'collinear',
      'E',
      'F',
      'T',
    );
    expect(value.value).toBe('false');
    expect(d).toBeUndefined();
  }
});

function chord(x: number, y: number, h: number, side: number, anchor: boolean) {
  return new Figure()
    .point('O', x, y)
    .point('A', x - h, y)
    .point('B', x + 3 * h, y)
    .point('P', x + h, y - h)
    .point('Q', x + h, y + h)
    .point('U', x + (side - 1) * h, y - 2 * h)
    .point('V', x + (side + 1) * h, y + 2 * h)
    .def('l', 'line', anchor ? 'A' : 'O', 'B')
    .def('s', 'line', 'P', 'Q')
    .def('t', 'line', 'U', 'V')
    .def('w', 'circle', 'O', 'A')
    .def('X', 'intersect', 'l', 's')
    .def('Y', 'intersect', 'l', 't');
}

const two = [
  ['on', 'X', 'w'],
  ['on', 'Y', 'w'],
];

it('uses the common first endpoint to identify the second one', () => {
  const rng = createRng(15202);
  for (let i = 0; i < 64; i++) {
    const f = chord(
      rng.nextInt(60) - 30,
      rng.nextInt(60) - 30,
      (i % 2 ? 1 : -1) * (1 + rng.nextInt(9)),
      1,
      true,
    );
    const { d } = check(f, two, 'equal', 'X', 'Y');
    expect(d?.parents.slice().sort()).toEqual(['given0', 'given1']);
    expect(d?.steps.some((s) => s.rule.includes('second'))).toBe(true);
    expect(check(f, [['on', 'X', 'w']], 'equal', 'X', 'Y').d).toBeUndefined();
  }
});

it('two endpoints or a missing incidence do not give a second common point', () => {
  const { d, value } = check(chord(2, 5, 3, -1, true), two, 'equal', 'X', 'Y');
  expect(value.value).toBe('false');
  expect(d).toBeUndefined();
  expect(check(chord(2, 5, 3, 1, false), two, 'equal', 'X', 'Y').d).toBeUndefined();
});
