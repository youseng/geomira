/** ADR-0193. A homogeneous glider is measured on its carrier. */
import { expect, it } from 'vitest';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { screenFigure } from '@geomira/claims/screen';
import { evalContextFor } from '@geomira/kernel/context';
import { evaluate } from '@geomira/kernel/evaluate';
import type { Document } from '@geomira/kernel/document';
import { FloatField } from '@geomira/num/float-field';
import { Figure, n, REGISTRY as registry } from '../../claims/test/helpers/build';
import { hunt } from '../src/hunt';
import { rounded } from '../src/position';
import { drain } from '../src/ticking';
import { statement } from './configuration-library-helpers';

function distances(u: number, v: number, radius: number) {
  const f = new Figure()
    .point('O', 0, 0)
    .point('B', radius, 0)
    .def('w', 'circle', 'O', 'B')
    .def('P', 'on', 'w', n(u), n(v))
    .def('l', 'line', 'O', 'B');
  const id = f.id('P');
  function at(doc: Document) {
    const c = evalContextFor(doc);
    if (!c.ok) throw Error(c.reason);
    const p = evaluate(doc, registry, FloatField, c.ctx).values.get(id);
    if (p?.kind !== 'point') throw Error('Undefined glider');
    return p;
  }
  const start = at(f.doc);
  const result = hunt({ kind: 'hunt', doc: f.doc, seed: 1 }, { registry });
  if (result.kind !== 'positions') throw Error(result.kind);
  return result.positions
    .filter((p) => p.object === id)
    .map((p) => {
      const end = at(p.doc);
      return Math.hypot(start.x - end.x, start.y - end.y);
    });
}

it('rejects a six-unit move on a circle of diameter ten', () => {
  for (const factor of [1, -2, 10]) {
    const moves = distances(4 * factor, 3 * factor, 5);
    expect(moves.filter((d) => d > 5)).toEqual([]);
  }
});

it('keeps the nearer axial crossing under rescaling and sign changes', () => {
  for (const radius of [1, 5, 35])
    for (const factor of [1, -2, 10]) {
      const moves = distances(factor, 2 * factor, radius);
      expect(moves.length).toBeGreaterThan(0);
      for (const d of moves) expect(d).toBeLessThanOrEqual(radius);
    }
});

it('refuses a successful coarser grid if rounding alone would cross the limit', () => {
  const kinds = claimKindRegistry();
  const f = new Figure().point('A', 0, 0).point('B', 1, 0).point('P', '499/1000', 0);
  const { doc } = f;
  const screen = screenFigure(doc, registry, 1);
  if ('reason' in screen) throw Error(screen.reason);
  const target = statement(f, ['equal', 'P', 'B']);
  const input = screen.free.find((x) => x.id === f.id('P'));
  const kind = kinds.get(target.kind);
  if (!input || !kind) throw Error('missing input or kind');
  const p = {
    doc,
    registry,
    ctx: screen.ctx,
    kind,
    args: target.args,
    input,
    units: [1, 1],
    size: 1,
  };
  const x = [999 / 1000, 0];
  expect(drain(rounded(p, x, target, { registry }, kinds))).toBeUndefined();
  const larger = { ...p, units: [2, 2], size: 2 };
  expect(drain(rounded(larger, x, target, { registry }, kinds))).toMatchObject({
    rung: 'exact over Q',
  });
});
