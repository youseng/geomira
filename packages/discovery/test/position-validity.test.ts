/** ADR-0190. The rounded document sets its own validity thresholds. */
import { evalContextFor } from '@geomira/kernel/context';
import { evaluate } from '@geomira/kernel/evaluate';
import type { Document } from '@geomira/kernel/document';
import { FloatField } from '@geomira/num/float-field';
import { expect, it } from 'vitest';
import { c, Figure, n, REGISTRY as registry } from '../../claims/test/helpers/build';
import { hunt } from '../src/hunt';

function check(doc: Document, id: number) {
  const context = evalContextFor(doc);
  if (!context.ok) throw Error(context.reason);
  return evaluate(doc, registry, FloatField, context.ctx).values.get(id)?.kind;
}
function kept(f: Figure, id: number, kind: string) {
  expect(check(f.doc, id)).toBe(kind);
  const run = hunt({ kind: 'hunt', doc: f.doc, seed: 1 }, { registry });
  if (run.kind !== 'positions') throw Error(run.kind);
  for (const p of run.positions) expect(check(p.doc, id)).toBe(kind);
  expect(run.skipped.degenerate).toBeGreaterThan(0);
}

it('does not enlarge the scale past the radius of a small circle', () => {
  const f = new Figure()
    .point('A', 0, 4)
    .point('B', -3, 0)
    .point('C', 4, 0)
    .def('O', 'circumcenter', 'A', 'B', 'C')
    .def('M', 'midpoint', 'B', 'C')
    .def('w', 'circle', 'B', n('85/100000000'));
  kept(f, f.id('w'), 'circle');
});

it('keeps short lines defined in the moved drawing', () => {
  const f = new Figure()
    .point('O', 0, 0)
    .point('B', 10, 0)
    .point('C', 9, 0)
    .def('P', 'divide', 'O', 'B', n('13/10'))
    .def('l', 'line', 'O', c('divide', 'O', 'B', n('11/10000000000')));
  kept(f, f.id('l'), 'line');
});
