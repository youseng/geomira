/** ADR-0128. A translation supplies an image even if no separate point was constructed. */
import { expect, it } from 'vitest';
import { createRng } from '@geomira/num/rng';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { Figure, c, n, REGISTRY } from '../../claims/test/helpers/build';
import { knowledgeSteps } from '../src/derive';
import { drain } from '../src/ticking';
import { ask } from './inline-check';

const kinds = claimKindRegistry();

function joins(f: Figure) {
  return ask(f, 'parallel', c('line', 'A', 'B'), c('line', 'D', 'Y'));
}

it('transports the carrier through a projection with a declared image', () => {
  const rng = createRng(4509);
  for (let i = 0; i < 48; i++) {
    const y = rng.nextInt(40);
    const f = new Figure()
      .point('A', -1 - rng.nextInt(12), y)
      .point('B', 1 + rng.nextInt(12), y)
      .point('D', -20, y + (i % 2 ? 1 : -1) * (2 + rng.nextInt(14)))
      .point('U', 0, y - 12)
      .def('X', 'foot', 'U', c('line', 'A', 'B'));
    if (i % 2) f.def('Y', 'translate', 'X', 'B', 'D');
    else f.def('T', 'translate', 'B', 'D').def('Y', 'apply', 'T', 'X');
    expect(joins(f)).toBeDefined();
    const k = drain(knowledgeSteps(f.doc, REGISTRY, kinds));
    const args = ['B', 'X', 'D', 'Y'].map((name) => ({ id: f.id(name) }));
    expect(k.explain({ kind: 'length', args: [...args, { lit: n(1).value }] })).toBeDefined();
  }
});

it('uses a homothety with a variable ratio only for its radial line', () => {
  const rng = createRng(4310);
  for (let i = 0; i < 24; i++) {
    const f = new Figure()
      .point('A', 0, 0)
      .point('B', 4 + rng.nextInt(10), 0)
      .point('D', 0, 3 + rng.nextInt(9))
      .def('Y', 'translate', 'D', 'A', c('homothety', 'B', 'A', c('dist', 'A', 'D')));
    expect(joins(f)).toBeDefined();
  }
});

it('does not infer a direction from a coincident join, observed alignment, or a turn', () => {
  const f = new Figure()
    .point('A', 0, 0)
    .point('B', 4, 0)
    .point('D', -3, 7)
    .point('X', 2, 0)
    .def('Y', 'translate', 'X', 'B', 'D');
  expect(joins(f)).toBeUndefined();
  const g = new Figure()
    .point('A', 0, 0)
    .point('B', 4, 0)
    .point('D', -3, 7)
    .def('Y', 'translate', 'B', 'B', 'D');
  expect(joins(g)).toBeUndefined();
  const h = new Figure()
    .point('A', 0, 0)
    .point('B', 4, 0)
    .point('D', -3, 7)
    .def('X', 'rotate', 'B', 'A', n(90))
    .def('Y', 'translate', 'D', 'A', 'X');
  expect(joins(h)).toBeUndefined();
});

it('supports an applied translation with a perpendicular projection for its vector', () => {
  const rng = createRng(7018);
  for (let i = 0; i < 24; i++) {
    const f = new Figure()
      .point('A', 0, 0)
      .point('B', 2 + rng.nextInt(10), 0)
      .point('D', -3, 5 + rng.nextInt(9))
      .point('P', -3, -2)
      .def('U', 'foot', 'P', c('line', 'A', 'B'))
      .def('T', 'translate', 'A', 'U')
      .def('Y', 'apply', 'T', 'D');
    expect(joins(f)).toBeDefined();
    const k = drain(knowledgeSteps(f.doc, REGISTRY, kinds));
    const args = ['D', 'Y', 'A', 'U'].map((name) => ({ id: f.id(name) }));
    expect(k.explain({ kind: 'length', args: [...args, { lit: n(1).value }] })).toBeDefined();
  }
});

it('does not treat a half-turn as a translation and uses a fixed centre only with zero line turn', () => {
  const f = new Figure()
    .point('A', 0, 0)
    .point('B', 7, 0)
    .point('D', -5, 3)
    .def('T', 'reflect', 'A')
    .def('Y', 'apply', 'T', 'D');
  expect(joins(f)).toBeUndefined();
  const g = new Figure()
    .point('A', 0, 0)
    .point('B', 7, 0)
    .point('D', 0, 3)
    .def('T', 'homothety', 'A', c('dist', 'A', 'D'))
    .def('X', 'apply', 'T', 'B')
    .def('Y', 'translate', 'D', 'A', 'X');
  expect(joins(g)).toBeDefined();
});
