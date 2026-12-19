/** ADR-0242. The three inner bisectors, including their opposite rays. */
import { evalClaim } from '@geomira/claims/eval-claim';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { createRng } from '@geomira/num/rng';
import { expect, it } from 'vitest';
import { c, Figure, n, REGISTRY } from '../../claims/test/helpers/build';
import { asFact, withFact } from '../src/confirm';
import { knowledgeSteps } from '../src/derive';
import { explain, LONG_DERIVATION_COST } from '../src/explain';
import { ProbePool } from '../src/probe-pool';
import { drain } from '../src/ticking';

const kinds = claimKindRegistry();

function check(f: Figure, x = 'X', y = 'Y') {
  const pool = new ProbePool(f.doc, REGISTRY);
  const spec = kinds.get('on');
  if (!spec) throw new Error('on');
  const l = pool.add(f.expr(c('bisector', x, 'O', y)));
  const args = [{ id: f.id('P') }, { id: l }];
  const target = asFact(pool.candidate(spec, args));
  const k = drain(knowledgeSteps(pool.document(), REGISTRY, kinds));
  const w = withFact(f.doc, target);
  const result = evalClaim(w.doc, w.id, REGISTRY);
  const d = explain(k, target, new Map([[target.key, args]]));
  if (d) {
    expect(result.value).toBe('true');
    expect(d.parents).toEqual([]);
    const seen = new Set<string>();
    for (const step of d.steps) {
      for (const input of step.inputs) expect(seen.has(input)).toBe(true);
      seen.add(step.output);
    }
    expect(d.steps.at(-1)?.output).toBe(target.key);
  }
  return { d, result };
}

it('the two halves of the same angle have symmetric internal bisectors', () => {
  const rng = createRng(242);
  for (let i = 0; i < 40; ++i) {
    const u = rng.nextInt(9) - 4,
      v = rng.nextInt(7) - 2;
    const f = new Figure()
      .point('O', u, v)
      .point('A', u - 5 - rng.nextInt(9), v + rng.nextInt(3))
      .point('B', u + 1 + rng.nextInt(7), v + (i % 2 ? -1 : 1) * (4 + rng.nextInt(9)))
      .def('P', 'incenter', 'O', 'B', 'A')
      .def('X', 'incenter', 'P', 'A', 'O')
      .def('Y', 'incenter', 'B', 'O', 'P');
    const { d, result } = i % 4 < 2 ? check(f) : check(f, 'Y', 'X');
    expect(result.value).toBe('true');
    expect(d?.cost).toBeLessThan(LONG_DERIVATION_COST);
  }
}, 60000);

function sectors(s: number, t: number, reversed: boolean) {
  return new Figure()
    .point('O', 0, 0)
    .point('A', 3, 4)
    .point('B', 5, -12)
    .def('P', 'incenter', 'A', 'O', 'B')
    .def('l', 'bisector', 'A', 'O', 'P')
    .def('m', reversed ? 'ext_bisector' : 'bisector', 'P', 'O', 'B')
    .def('X', 'on', 'l', n(s))
    .def('Y', 'on', 'm', n(t));
}
it('distinguishes the two possible choices of ray on each bisector', () => {
  const cases = [-3, 3].flatMap((s) => [-2, 2].map((t) => check(sectors(s, t, false))));
  expect(cases.filter((r) => r.result.value === 'true')).toHaveLength(2);
  for (const { d, result } of cases) {
    expect(d !== undefined).toBe(result.value === 'true');
  }
  expect(check(sectors(2, 3, true)).d).toBeUndefined();
  expect(check(sectors(0, 2, false)).d).toBeUndefined();
});

/** ADR-0243. The reflected point can be unnamed, on the line to a second intersection. */
function mirrored(u: number, v: number, s: number, t: number, named: boolean, off = false) {
  const f = new Figure()
    .point('O', u, v)
    .point('P', u + 4, v + 3)
    .point('X', u + 4 * s - 3 * t, v + 3 * s + 4 * t)
    .point('C', u + 5, v + 2)
    .def('l', 'line', 'O', off ? 'C' : 'P')
    .def('w', 'circle', 'P', 'O');
  const image = c('reflect', 'X', 'l');
  if (named) f.def('R', 'reflect', 'X', 'l');
  return f.def('g', 'line', 'O', named ? 'R' : image).def('Y', 'other', 'g', 'w', 'O');
}

it('selects the internal bisector only on the reflected ray', () => {
  const rng = createRng(243);
  for (let i = 0; i < 40; ++i) {
    const u = rng.nextInt(15) - 7,
      v = rng.nextInt(11) - 5;
    const s = 1 + rng.nextInt(6),
      t = (1 + rng.nextInt(9)) * (i % 2 ? -1 : 1);
    const named = i % 4 < 2;
    const f = mirrored(u, v, s, t, named);
    const { d, result } = i % 8 < 4 ? check(f) : check(f, 'Y', 'X');
    expect(result.value).toBe('true');
    expect(d?.cost).toBeLessThan(LONG_DERIVATION_COST);
    const other = check(mirrored(u, v, -s, t, named));
    expect(other.result.value).toBe('false');
    expect(other.d).toBeUndefined();
  }
}, 60000);

it('needs the proposed internal axis through both marks', () => {
  const { d, result } = check(mirrored(1, -2, 2, 3, false, true));
  expect(result.value).toBe('false');
  expect(d).toBeUndefined();
  expect(check(mirrored(0, 0, 2, 0, false)).d).toBeUndefined();
});

/** ADR-0244. Independent free inputs can share an expression object. */
it.each(['halves', 'reflection'])('does not substitute a shared free vertex in %s', (kind) => {
  function drawing(move?: number) {
    const f = new Figure().point('O', 0, 0).point('B', 3, -4);
    if (kind === 'reflection') f.point('X', 2, 3);
    const a = f.expr(c('point', n(3), n(4)));
    f.def('l', 'bisector', a, 'O', 'B');
    if (kind === 'halves') f.def('P', 'on', 'l', n(2));
    f.add('A', move === undefined ? a : c('point', n(move), n(4)));
    if (kind === 'halves')
      return f
        .def('X', 'on', c('bisector', 'A', 'O', 'P'), n(1))
        .def('Y', 'on', c('bisector', 'P', 'O', 'B'), n(1));
    return f
      .def('P', 'on', c('bisector', 'A', 'O', 'B'), n(2))
      .def('R', 'reflect', 'X', 'l')
      .def('Y', 'on', c('line', 'O', 'R'), n(3));
  }
  expect(check(drawing(4)).result.value).toBe('false');
  expect(check(drawing(3)).d).toBeUndefined();
  expect(check(drawing()).d).toBeUndefined();
});
