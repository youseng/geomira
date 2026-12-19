/** ADR-0112. Read the public equations independently and rebuild from just the actual premises. */
import { expect, it, vi } from 'vitest';
import { createRng } from '@geomira/num/rng';
import { rational } from '@geomira/num/rational';
import { Figure, n } from '../../claims/test/helpers/build';
import type { FactData } from '../src/closure';
import { givenKey } from '../src/provenance';
import { equation } from '../src/ratio-lattice';
import { Lattice } from '../src/lattice';
import { ratioLimitText } from '../src/ratio';
import { KINDS, checked, excluded, fact, read, trace } from './ratio-helpers';
import type { Derivation, DerivationStep } from '../src/types';

function add(out: Map<string, bigint>, relation: string, multiplier: bigint) {
  const sides = relation.split('=');
  expect(sides).toHaveLength(2);
  for (const [i, side] of sides.entries()) {
    if (side === '1') continue;
    for (const term of side.split(' · ')) {
      const [name, exp = '1'] = term.split('^');
      if (!name) throw new Error(term);
      const x = BigInt(exp) * multiplier;
      out.set(name, (out.get(name) ?? 0n) + (i ? -x : x));
    }
  }
}

function replay(f: Figure, item: FactData, extra: FactData[], d: Derivation) {
  const used = extra.filter((p) => d.parents.includes(givenKey(KINDS, p)));
  expect(new Set(used.map((p) => givenKey(KINDS, p)))).toEqual(new Set(d.parents));
  expect(read(f, used).derives(item)).toBeDefined();
  expect(checked(f, item).value).toBe('true');
  const known = new Map<string, DerivationStep>();
  const parents = new Set<string>();
  for (const s of d.steps) {
    expect(known.has(s.output)).toBe(false);
    for (const input of s.inputs) {
      if (d.parents.includes(input)) parents.add(input);
      else expect(known.has(input), input).toBe(true);
    }
    if (s.rule === 'Combine positive length ratios') {
      const product = new Map<string, bigint>();
      add(product, s.output.slice(4, -1), -1n);
      for (const name of s.inputs) {
        const k = known.get(name)?.coefficient;
        if (!k || !Number.isSafeInteger(k)) throw new Error('Missing multiplier');
        const prefix = String(k) + ' × (';
        expect(name.startsWith(prefix)).toBe(true);
        add(product, name.slice(prefix.length, -1), BigInt(k));
      }
      for (const [x, v] of product) expect(v, x).toBe(0n);
    }
    known.set(s.output, s);
  }
  expect(parents).toEqual(new Set(d.parents));
  expect(d.steps.at(-1)?.output).toBe(givenKey(KINDS, item));
}

function rectangle() {
  return new Figure()
    .point('A', 0, 0)
    .point('B', 6, 0)
    .point('C', 0, 21)
    .point('D', 1, 0)
    .point('E', 1, 84)
    .point('F', 1, 12)
    .point('G', 0, -6);
}

it('keeps exactly the two rational factors and an equal-length substitution', () => {
  const f = rectangle();
  const extra = [
    fact(f, 'length', 'A C A B', '7/2'),
    fact(f, 'length', 'D E A C', 4),
    fact(f, 'length', 'A B A G', 1),
    fact(f, 'length', 'A B A D', 6),
  ];
  const item = fact(f, 'length', 'D E A G', 14);
  const d = trace(read(f, extra), item);
  expect(new Set(d.parents)).toEqual(new Set(extra.slice(0, 3).map((p) => givenKey(KINDS, p))));
  expect(d.cost).toBe(2);
  replay(f, item, extra, d);
  for (const p of extra.slice(0, 3))
    excluded(
      read(
        f,
        extra.filter((q) => p !== q),
      ),
      item,
    );
});

it('charges the absolute sizes of signed coefficients, including repeated factors', () => {
  const f = rectangle();
  const extra = [fact(f, 'length', 'A B A D', 6), fact(f, 'length', 'D F A B', 2)];
  const added = fact(f, 'length', 'D F A D', 12);
  const target = fact(f, 'ratio_value', 'A D D F', '1/12');
  const d = trace(read(f, extra), target);
  replay(f, target, extra, d);
  expect(d.steps.flatMap((s) => s.coefficient ?? [])).toEqual([-1, -1]);
  expect(d.cost).toBe(2);
  expect(trace(read(f, [...extra, added]), target).cost).toBe(1);
  const g = new Figure().point('A', 0, 0).point('B', 1, 0).point('C', 0, 2).point('D', 0, 4);
  const assumptions = [fact(g, 'length', 'A C A B', 2), fact(g, 'length', 'A D A B', 4)];
  const check = fact(g, 'length_product', 'A C A C A D A B');
  const repeated = trace(read(g, assumptions), check);
  replay(g, check, assumptions, repeated);
  expect(repeated.steps.flatMap((s) => s.coefficient ?? []).sort()).toEqual([-1, 2]);
  expect(repeated.cost).toBe(3);
});

it('replays in seeded orders with nonincreasing costs even when a later relation changes the basis', () => {
  const f = rectangle();
  const extras = [
    fact(f, 'length', 'A B A D', 6),
    fact(f, 'length', 'D E A C', 4),
    fact(f, 'length', 'A C A B', '7/2'),
    fact(f, 'length', 'A G A B', 1),
    fact(f, 'length', 'D F A B', 2),
    fact(f, 'length', 'D E D F', 7),
    fact(f, 'length', 'A C A D', 21),
  ];
  const targets = [
    fact(f, 'ratio_value', 'A D D E', '1/84'),
    fact(f, 'ratio_value', 'D E A G', 14),
  ];
  const rng = createRng(8112);
  let improved = false;
  for (let i = 0; i < 10; i++) {
    const pending = [...extras],
      given: FactData[] = [];
    let k = read(f);
    const previous = new Map<FactData, number>();
    while (pending.length) {
      given.push(...pending.splice(rng.nextInt(pending.length), 1));
      k = read(f, [...given], k);
      const fresh = read(f, given);
      const reversed = new Map([...targets].reverse().map((goal) => [goal, fresh.explain(goal)]));
      for (const target of targets) {
        const d = k.explain(target);
        expect(d).toEqual(reversed.get(target));
        const cost = d?.cost ?? Infinity;
        const before = previous.get(target) ?? Infinity;
        expect(cost).toBeLessThanOrEqual(before);
        if (Number.isFinite(before) && cost < before) improved = true;
        previous.set(target, cost);
        if (i === 0 && d) replay(f, target, given, d);
      }
    }
    for (const t of targets) trace(k, t);
  }
  expect(improved).toBe(true);
});

it('rejects unfactored residues and excessive components, retaining arbitrary safe prime powers', () => {
  const f = rectangle();
  const c = read(f).closure;
  const row = (a: bigint, b = 1n) => equation(c, [['#1', '#2']], [['#1', '#3']], rational(a, b));
  expect(row(2n ** 63n, 3n ** 37n)?.powers).toEqual(
    new Map([
      ['2', -63],
      ['3', 37],
      ['dist(#1,#2)', 1],
      ['dist(#1,#3)', -1],
    ]),
  );
  expect(row(1031n ** 2n)).toBeUndefined();
  expect(row(2n ** 64n)).toBeUndefined();
  expect(row(1n, 2n ** 64n)).toBeUndefined();
  expect(row(0n)).toBeUndefined();
  expect(row(-1n)).toBeUndefined();
  expect(row(997n ** 2n, 31n)?.powers.get('997')).toBe(-2);
  expect(row(1n, 1000003n)?.powers.get('1000003')).toBe(1);
});

it('loads the fixed ratios lazily and never increases the work allowance with more queries', () => {
  const f = rectangle();
  for (let i = 0; i < 70; i++)
    f.point('P' + String(i), i + 1, 2).def(
      'X' + String(i),
      'homothety',
      'P' + String(i),
      'A',
      n(String(i + 9) + '/5'),
    );
  const k = read(f);
  expect(k.closure.ratios.size).toBeGreaterThan(128);
  const spy = vi.spyOn(Lattice.prototype, 'insert');
  try {
    expect(k.explain(fact(f, 'length', 'A X0 A P0', '9/5'))).toBeDefined();
    expect(spy).not.toHaveBeenCalled();
    trace(k, fact(f, 'ratio_value', 'A P0 A X0', '5/9'));
    const seen = spy.mock.calls.length;
    expect(seen).toBeGreaterThan(0);
    expect(seen).toBeLessThanOrEqual(128);
    for (const x of ['1', '2', '3', '8/9', '9/5'])
      excluded(k, fact(f, 'ratio_value', 'A P0 A X0', x));
    expect(spy).toHaveBeenCalledTimes(seen);
    expect(ratioLimitText()).toMatch(/128.*64.*1024/u);
  } finally {
    spy.mockRestore();
  }
});
