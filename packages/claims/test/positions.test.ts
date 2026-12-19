import { describe, expect, it } from 'vitest';
import { rational } from '@geomira/num/rational';
import { evalAtMoves, evalClaim, type EvalOptions } from '../src/eval-claim';
import { writeFree, type Assignment } from '../src/free';
import { prepare } from '../src/prepare';
import { c, Figure, n, q, REGISTRY } from './helpers/build';

function check(f: Figure, id: number, options: EvalOptions, rows: readonly Assignment[][]) {
  const at = evalAtMoves(f.doc, id, REGISTRY, options);
  const compare = (moves: Assignment[]) => {
    const actual = at(moves);
    expect(actual).toEqual(evalClaim(writeFree(f.doc, moves), id, REGISTRY, options));
    return actual.value;
  };
  const values = rows.map(compare);
  expect(rows.slice().reverse().map(compare)).toEqual(values.slice().reverse());
  return values;
}

function moves(f: Figure, id: number) {
  const p = prepare(f.doc, id, REGISTRY);
  if (!p.ok) throw Error(p.reason);
  const free = p.prepared.free;
  return (name: string, ...numbers: number[]): Assignment => {
    const input = free.find((a) => a.id === f.id(name));
    if (!input) throw Error(name);
    return { input, values: numbers.map(q) };
  };
}

function triangle() {
  return new Figure().point('A', 1, 3).point('B', 0, 0).point('C', 4, 0);
}

describe('Repeated checks against a fresh current-figure evaluation (ADR-0143)', () => {
  it('reaches both angle branches and nondecisions on both rungs', () => {
    const f = triangle().def('H', 'orthocenter', 'A', 'B', 'C').assume('acute', 'A', 'B', 'C');
    const id = f.claim('angle_sum', 'B', 'H', 'C', 'B', 'A', 'C', n(180));
    const move = moves(f, id);
    const rows = [[], [move('A', -1, 2)], [move('C', 0, 0)], [move('A', 0, 4)]];
    for (const opts of [{}, { budgetBits: 0, seed: 964 }])
      expect(check(f, id, opts, rows)).toEqual(['true', 'false', 'undefined', 'undefined']);
  });

  it('re-evaluates the chart, including its disappearance and recovery', () => {
    const f = triangle()
      .def('P', 'on', c('line', 'B', 'C'), n('1/2'))
      .def('S', 'on', c('circle', 'B', 'A'), n(30))
      .def('T', 'on', c('circle', 'C', 'A'), n(1), n(1))
      .def('x', 'param', n(1), n(2), n('3/2'));
    const id = f.claim('collinear', 'B', 'C', 'P');
    const move = moves(f, id);
    const rows = Array.from({ length: 41 }, (_, j) => [
      move('C', j - 20, 0),
      move('P', (j + 1) / 8),
      move('S', j),
      move('T', j, 1),
      move('x', 1, 2, 1 + j / 40),
    ]);
    for (const opts of [{}, { budgetBits: 0, seed: 7765 }]) {
      expect(check(f, id, opts, rows)).toContain('undefined');
      check(f, f.claim('on', 'S', c('circle', 'B', 'A')), opts, rows);
    }
  });

  it('handles nested edits inside a supporting object and invalid coordinates', () => {
    const f = triangle().def('P', 'on', c('line', 'A', c('point', n(2), n(0))), n('1/2'));
    const id = f.claim('collinear', 'A', 'P', 'C');
    const p = prepare(f.doc, id, REGISTRY);
    if (!p.ok) throw Error(p.reason);
    const input = p.prepared.free.find((a) => a.path.length > 0);
    if (!input) throw Error('missing nested point');
    const large = { ...moves(f, id)('A', 0), values: [rational(1n << 2000n)] };
    expect(
      check(f, id, { budgetBits: 0 }, [
        [],
        [{ input, values: [q(4), q(0)] }],
        [{ input, values: [q(1), q(3)] }],
        [large],
      ]),
    ).toEqual(['false', 'true', 'undefined', 'undefined']);
  });

  it('preserves the reason when preparation fails', () => {
    check(triangle(), 9999, {}, [[]]);
  });
});
