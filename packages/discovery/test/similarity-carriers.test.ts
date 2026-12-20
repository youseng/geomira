/** ADR-0122. Transfer carrier incidences only with a declared similarity. */
import { expect, it } from 'vitest';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { evalClaim } from '@geomira/claims/eval-claim';
import { createRng } from '@geomira/num/rng';
import { c, Figure, n, REGISTRY } from '../../claims/test/helpers/build';
import { withFact } from '../src/confirm';
import { knowledgeSteps } from '../src/derive';
import { drain } from '../src/ticking';
import { ask } from './inline-check';

const kinds = claimKindRegistry();

function read(f: Figure) {
  const k = drain(knowledgeSteps(f.doc, REGISTRY, kinds));
  return (kind: string, ...names: string[]) => {
    const data = { kind, args: names.map((name) => ({ id: f.id(name) })) };
    const d = k.explain(data);
    if (d) {
      const w = withFact(f.doc, data);
      const check = evalClaim(w.doc, w.id, REGISTRY);
      expect(check.value, names.join(' ')).toBe('true');
      if (check.value !== 'true') throw new Error('Expected a checked claim');
      expect(d.parents).toEqual([]);
      expect(k.derives(data)).toBeDefined();
      return { d, check };
    }
    return undefined;
  };
}

it('carries a fixed center into the rotated line through it', () => {
  const rng = createRng(980);
  for (let i = 0; i < 48; i++) {
    const t = i % 2 ? 90 : 10 + rng.nextInt(154);
    const f = new Figure()
      .point('O', -1 - rng.nextInt(5), rng.nextInt(7))
      .point('A', 3 + rng.nextInt(9), rng.nextInt(6))
      .def('l', 'line', 'A', 'O')
      .def('m', 'rotate', 'l', 'O', n(t))
      .def('X', 'on', 'm', n(2))
      .def('Y', 'on', 'm', n(4));
    const result = read(f)('collinear', 'X', 'O', 'Y');
    expect(result?.d.steps.some((s) => s.rule === 'Incidence under a similarity')).toBe(true);
    if (i % 2) expect(result?.check.rung).toBe('exact over Q');
  }
});

it('carries a named point onto the reflected line and circle', () => {
  const rng = createRng(981);
  for (let i = 0; i < 40; i++) {
    const f = new Figure()
      .point('O', -4, 0)
      .point('A', 3, 0)
      .point('B', rng.nextInt(8), 2 + rng.nextInt(8))
      .point('C', -7, 7)
      .def('l', 'line', 'O', 'A')
      .def('m', 'line', 'A', 'B')
      .def('k', 'circle', 'C', 'B')
      .def('X', 'reflect', 'B', 'l')
      .def('M', 'reflect', 'm', 'l')
      .def('K', 'reflect', 'k', 'l');
    const test = read(f);
    expect(test('on', 'X', 'M')?.check.rung).toBe('exact over Q');
    expect(test('on', 'X', 'K')?.check.rung).toBe('exact over Q');
  }
});

it('requires an actual carrier incidence and never transfers a segment range', () => {
  const f = new Figure()
    .point('A', -2, 0)
    .point('B', 3, 0)
    .point('O', 0, 0)
    .point('C', 0, 1)
    .def('l', 'line', 'A', 'B')
    .def('m', 'rotate', 'l', 'O', n(90))
    .def('P', 'on', 'l', n(2))
    .def('s', 'segment', 'A', 'B')
    .def('S', 'rotate', 's', 'C', n(90))
    .def('Q', 'rotate', 'P', 'C', n(90));
  const test = read(f);
  expect(test('on', 'O', 'm')).toBeUndefined();
  expect(test('on', 'Q', 'S')).toBeUndefined();
});

it('treats an opaque nested point as one independent symbol in later translations', () => {
  const rng = createRng(982);
  for (let i = 0; i < 32; i++) {
    const f = new Figure()
      .point('A', -4, 0)
      .point('B', 1, 0)
      .point('C', 0, 3 + rng.nextInt(5))
      .point('D', 2, -2 - rng.nextInt(7))
      .def('P', 'translate', c('translate', 'C', 'A', 'D'), 'A', 'C')
      .def('Q', 'translate', 'P', 'A', 'B')
      .def('R', 'translate', 'Q', 'D', 'A');
    expect(ask(f, 'parallel', c('line', 'D', 'B'), c('line', 'P', 'R'))).toBeDefined();
    expect(ask(f, 'parallel', c('line', 'A', 'B'), c('line', 'P', 'Q'))).toBeDefined();
    expect(ask(f, 'parallel', c('line', 'A', 'C'), c('line', 'P', 'Q'))).toBeUndefined();
  }
});
