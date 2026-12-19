/** ADR-0192. A reported change needs independent evidence on both drawings. */
import { expect, it } from 'vitest';
import { c, Figure, n, REGISTRY as registry } from '../../claims/test/helpers/build';
import { hunt, runHunt } from '../src/hunt';
import { statement } from './configuration-library-helpers';

function positions(f: Figure) {
  const r = hunt({ kind: 'hunt', doc: f.doc, seed: 1 }, { registry });
  if (r.kind !== 'positions') throw Error(r.kind);
  return r;
}

function newFacts(f: Figure) {
  return positions(f).positions.flatMap((p) => p.facts.map((x) => x.key));
}

it('excludes an exact identity even if it was screened false by cancellation', () => {
  const f = new Figure()
    .point('A', 0, 0)
    .point('B', 1, 1)
    .point('C', '3/10', '7/10')
    .def('P', 'divide', c('divide', 'A', 'B', n('10000000000000000')), 'C', n(1));
  expect(positions(f).skipped.unconfirmed).toBeGreaterThan(0);
  const keys = newFacts(f);
  expect(keys).toContain(statement(f, ['collinear', 'A', 'B', 'C']).key);
  expect(keys).not.toContain(statement(f, ['equal', 'C', 'P']).key);
});

function radical() {
  return new Figure()
    .point('A', 0, 0)
    .point('B', 1, 1)
    .point('C', 1, 0)
    .def('I', 'incenter', 'A', 'B', 'C');
}
it('rejects false numeric results in both solved and additional facts', () => {
  // P = I = (1/√2,1−1/√2). Adding and subtracting 10^16 loses both coordinates.
  const f = radical()
    .def('P', 'divide', c('divide', 'A', 'B', n('10000000000000000')), 'I', n(1))
    .point('D', '3/10', '1/5');
  const keys = newFacts(f);
  expect(keys).not.toContain(statement(f, ['equal', 'P', 'D']).key);
  expect(keys).not.toContain(statement(f, ['collinear', 'B', 'P', 'D']).key);
});

it('rejects an identity hidden by numeric cancellation only on the original drawing', () => {
  const f = radical()
    .point('D', '3/10', '1/5')
    .def('P', 'divide', c('divide', 'A', 'D', n('100000000000000000')), 'I', n(1));
  expect(newFacts(f)).not.toContain(statement(f, ['equal', 'I', 'P']).key);
});

it('rejects an initially degenerate triple even if the original floating-point check says false', () => {
  // Q=R on the original drawing. Collinearity requires three distinct points.
  const p = (x: string, y: string) => c('point', n(x), n(y));
  const f = new Figure()
    .point('A', 0, 0)
    .def('I', 'divide', p('3/4', '1/4'), c('incenter', 'A', p('1', '1'), p('1', '0')), n(0))
    .point('D', '1/4', '1/8')
    .def(
      'Q',
      'midpoint',
      c('divide', c('divide', 'A', 'D', n('100000000000000000')), 'I', n(1)),
      'D',
    )
    .def('R', 'midpoint', 'I', p('1/4', '1/8'))
    .def('S', 'midpoint', 'I', p('1/2', '1/4'));
  expect(newFacts(f)).not.toContain(statement(f, ['collinear', 'Q', 'R', 'S']).key);
});

it.each(['stop', 'cancel'] as const)(
  'can %s before solving any unconfirmed candidate',
  (command) => {
    const it = runHunt({ kind: 'hunt', doc: radical().doc, seed: 1 }, { registry });
    for (let r = it.next(); !r.done; r = it.next()) {
      if (r.value.phase === 'checking the original positions') {
        expect(it.next(command)).toMatchObject({
          done: true,
          value:
            command === 'stop'
              ? { kind: 'positions', positions: [], stopped: true }
              : { kind: 'cancelled' },
        });
        return;
      }
    }
    throw Error('Expected the job to yield while checking original positions');
  },
);
