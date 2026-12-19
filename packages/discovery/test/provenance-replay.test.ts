/** ADR-0107. Rebuild with just the listed parents, and independently sum the published angles. */
import { expect, it } from 'vitest';
import { evalClaim } from '@geomira/claims/eval-claim';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { createRng } from '@geomira/num/rng';
import { along, c, Figure, n, q } from '../../claims/test/helpers/build';
import { lawCount } from '../../claims/test/helpers/laws';
import { factRows } from '../src/angles';
import { termArgs, type FactData } from '../src/closure';
import { withFact } from '../src/confirm';
import { knowledgeSteps, type Knowledge } from '../src/derive';
import { givenKey } from '../src/provenance';
import { drain } from '../src/ticking';
import type { Derivation, DerivationStep } from '../src/types';
import { inversionFigure, noimage, rotationFigure, spiralFigure } from './figures';
import { REGISTRY, triangle } from './helpers';

const KINDS = claimKindRegistry();

function fact(f: Figure, kind: string, names: string, value?: number): FactData {
  const ids = names.split(' ').map((x) => ({ id: f.id(x) }));
  if (value === undefined) return { kind, args: ids };
  const lit = { lit: q(value) };
  return { kind, args: kind === 'dangle' ? [lit, ...ids] : [...ids, lit] };
}

function knowledge(f: Figure, extra: FactData[] = [], previous?: Knowledge) {
  return drain(
    knowledgeSteps(f.doc, REGISTRY, KINDS, {
      extra,
      ...(previous === undefined ? {} : { previous }),
    }),
  );
}

function holds(f: Figure, item: FactData) {
  const w = withFact(f.doc, item);
  expect(evalClaim(w.doc, w.id, REGISTRY).value, givenKey(KINDS, item)).toBe('true');
}

/** Parse the published relation into an integer residual, independently of the lattice. */
function add(out: Map<string, bigint>, relation: string, multiplier: bigint) {
  const [lhs, rhs] = relation.split(' ≡ ');
  if (lhs === undefined || rhs === undefined) throw new Error(relation);
  if (lhs !== '0')
    for (const part of lhs.split(' + ')) {
      const [k, variable] = part.split('·');
      if (k === undefined || variable === undefined) throw new Error(part);
      out.set(variable, (out.get(variable) ?? 0n) + multiplier * BigInt(k));
    }
  out.set('°', (out.get('°') ?? 0n) - multiplier * BigInt(rhs.slice(0, -1)));
}

function combine(goal: string, parts: readonly (DerivationStep | undefined)[]) {
  const residual = new Map<string, bigint>();
  add(residual, goal, -1n);
  for (const source of parts) {
    if (source?.coefficient === undefined) throw new Error('Missing coefficient');
    const w = source.coefficient;
    expect(Number.isSafeInteger(w) && w !== 0).toBe(true);
    const prefix = String(w) + ' × (';
    expect(source.output.startsWith(prefix)).toBe(true);
    add(residual, source.output.slice(prefix.length, -1), BigInt(w));
  }
  for (const [name, value] of residual) expect(name === '°' ? value % 180n : value, goal).toBe(0n);
}

function replay(f: Figure, target: FactData, extra: FactData[], d: Derivation) {
  const listed = extra.filter((x) => d.parents.includes(givenKey(KINDS, x)));
  expect(new Set(listed.map((x) => givenKey(KINDS, x)))).toEqual(new Set(d.parents));
  const known = new Map<string, DerivationStep>();
  const used = new Set<string>();
  for (const s of d.steps) {
    expect(known.has(s.output)).toBe(false);
    for (const key of s.inputs) {
      if (d.parents.includes(key)) used.add(key);
      else expect(known.has(key), key).toBe(true);
    }
    if (s.rule === 'Add directed angles modulo 180°')
      combine(
        s.output.slice(4, -1),
        s.inputs.map((key) => known.get(key)),
      );
    known.set(s.output, s);
  }
  expect(used).toEqual(new Set(d.parents));
  expect(d.steps.at(-1)?.output).toBe(givenKey(KINDS, target));
  expect(knowledge(f, listed).derives(target)).toBeDefined();
  holds(f, target);
}

function check(f: Figure, target: FactData, extra: FactData[] = []) {
  const k = knowledge(f, extra);
  const d = k.explain(target);
  if (d === undefined) throw new Error('No trace for ' + givenKey(KINDS, target));
  replay(f, target, extra, d);
  return d;
}

function rectangle() {
  return new Figure()
    .point('A', 3, 4)
    .point('B', -3, 4)
    .point('C', -3, -4)
    .point('D', 3, -4)
    .point('O', 0, 0);
}

function examples(f: Figure) {
  const extras = [
    fact(f, 'collinear', 'A O C'),
    fact(f, 'length', 'O A O B', 1),
    fact(f, 'length', 'O B O C', 1),
    fact(f, 'length', 'O D O C', 1),
    fact(f, 'concyclic', 'A B C D'),
    fact(f, 'dangle', 'A B D A C D', 1),
  ];
  const targets = [
    ...extras,
    fact(f, 'length', 'A C O B', 2),
    fact(f, 'length', 'O A O D', 1),
    fact(f, 'angle_eq', 'A B C A D C'),
    fact(f, 'dangle', 'A B C A D C', 1),
  ];
  return { extras, targets };
}

it('adding premises in seeded orders never increases cost and fresh prefixes replay identically', () => {
  const rng = createRng(107);
  const f = rectangle();
  const { extras, targets } = examples(f);
  for (const item of targets) holds(f, item);
  let improved = false;
  for (let trial = 0; trial < lawCount(10); ++trial) {
    const remaining = [...extras];
    const above: FactData[] = [];
    let previous = knowledge(f);
    const costs = new Map<FactData, number>();
    while (remaining.length > 0) {
      above.push(...remaining.splice(rng.nextInt(remaining.length), 1));
      const k = knowledge(
        f,
        above.map((x) => ({ ...x })),
        previous,
      );
      const fresh = knowledge(f, above);
      const reversed = new Map([...targets].reverse().map((x) => [x, fresh.explain(x)]));
      for (const target of targets) {
        const d = k.explain(target);
        expect(d).toEqual(reversed.get(target));
        const before = costs.get(target) ?? Infinity;
        const cost = d?.cost ?? Infinity;
        expect(cost).toBeLessThanOrEqual(before);
        if (Number.isFinite(before) && cost < before) improved = true;
        costs.set(target, cost);
        if (trial === 0 && d !== undefined) replay(f, target, above, d);
      }
      previous = k;
    }
  }
  expect(improved).toBe(true);
}, 60000);

it('a removed premise, another document and another premise order cannot supply a missing fact', () => {
  const f = rectangle();
  const first = fact(f, 'length', 'A O B O', 1);
  const next = fact(f, 'length', 'B O C O', 1);
  const previous = knowledge(f, [first]);
  expect(previous.explain(first)).toBeDefined();
  expect(knowledge(f, [], previous).explain(first)).toBeUndefined();
  expect(knowledge(f, [next, next], previous).explain(first)).toBeUndefined();
  expect(knowledge(rectangle(), [next, next], previous).explain(first)).toBeUndefined();
});

it('matches each signed row sum to the requested angle, including the ordinary lift', () => {
  const g = new Figure()
    .point('A', 1, 5)
    .point('B', -3, 0)
    .point('C', 4, 1)
    .def('w', 'circumcircle', 'A', 'B', 'C')
    .def('P', 'on', 'w', n('1/3'));
  const f = spiralFigure();
  const h = rotationFigure();
  for (const [fig, target] of [
    [g, fact(g, 'dangle', 'A P B A C B', 1)],
    [f, fact(f, 'angle_eq', 'A C* C B D* D')],
    [h, fact(h, 'angle_sum', 'B* O C* C O* B*', 90)],
  ] as const) {
    const d = check(fig, target);
    expect(d.rule).toBe('angles');
    const k = knowledge(fig);
    const rows = factRows(k.closure, k.vars, target.kind, termArgs(target.args));
    expect(rows).toHaveLength(1);
    for (const row of rows ?? []) {
      const equation = k.vars.sources.equation(row);
      const sum = d.steps.find((s) => s.output === 'sum(' + equation + ')');
      if (sum === undefined)
        combine(
          equation,
          d.steps.filter((s) => s.coefficient !== undefined),
        );
      else expect(d.steps.at(-1)?.inputs).toContain(sum.output);
    }
  }
});

it('replays a pencil and its section in both directions, using just the stated harmonic parent', () => {
  const f = new Figure()
    .point('A', -1, 0)
    .point('B', 1, 0)
    .point('X', 2, 0)
    .point('Y', '1/2', 0)
    .point('P', 2, 3)
    .def('a', 'line', 'P', 'A')
    .def('b', 'line', 'P', 'B')
    .def('x', 'line', 'P', 'X')
    .def('y', 'line', 'P', 'Y');
  const section = fact(f, 'collinear', 'A B X Y');
  const points = fact(f, 'harmonic', 'A B X Y');
  const lines = fact(f, 'harmonic_lines', 'a b x y');
  for (const [given, target] of [
    [points, lines],
    [lines, points],
  ] as const) {
    const d = check(f, target, [given, section]);
    expect(d.parents).toHaveLength(2);
    expect(d.steps.at(-1)?.rule).toContain('pencil');
  }
});

it('records inversion pairs, the harmonic inverse and fixed points', () => {
  const f = inversionFigure()
    .def('m', 'line', 'O', 'B')
    .add('P', c('intersect', 'm', 'w', along(1)))
    .add('Q', c('intersect', 'm', 'w', along(-1)));
  check(f, fact(f, 'harmonic', 'P Q B B*'));
  check(f, fact(f, 'concyclic', 'B C B* C*'));
  check(f, fact(f, 'equal', 'A A*'));
});

it('replays projective transport, an image of infinity and a conic sent to a circle', () => {
  const f = new Figure().point('A', 0, 0).point('B', 4, 1).def('l', 'line', 'A', 'B');
  noimage(f, 'l');
  f.def('f', 'send_to_infinity', 'l')
    .point('C', 1, 3)
    .point('D', 4, 5)
    .def('M', 'midpoint', 'C', 'D')
    .def('X', 'harmonic_conjugate', 'C', 'D', 'M')
    .derived('inf', 'f');
  check(f, fact(f, 'on', 'X* l'));
  check(f, fact(f, 'collinear', 'C* D* M* X*'));
  check(f, fact(f, 'harmonic', 'C* D* M* X*'));
  const g = new Figure()
    .point('A', 1, 3)
    .point('B', 0, 0)
    .point('C', 4, 0)
    .point('D', 5, 4)
    .point('E', -1, 2)
    .def('k', 'conic', 'A', 'B', 'C', 'D', 'E')
    .def('P', 'on', 'k', n(2), n(1))
    .def('Q', 'on', 'k', n(-1), n(3))
    .def('g', 'conic_to_circle', 'k')
    .derived('circ', 'g');
  check(g, fact(g, 'conconic', 'A B C D E P'));
  check(g, fact(g, 'on', 'P* k*'));
  check(g, fact(g, 'equal', 'A* A'));
  check(g, fact(g, 'concyclic', 'A* B* C* D*'));
});

it('a fresh oversized premise list cannot launch unbounded synchronous prefix rebuilding', () => {
  const f = rectangle();
  const first = fact(f, 'length', 'A O B O', 1);
  const other = fact(f, 'length', 'A O D O', 1);
  const next = fact(f, 'length', 'B O C O', 1);
  const target = fact(f, 'length', 'A O C O', 1);
  const earlier = [
    first,
    ...Array.from({ length: 63 }, (_, i) => ({ ...other, key: 'link' + String(i) })),
  ];
  const extra = [...earlier, next];
  const fresh = knowledge(f, extra);
  expect(fresh.derives(target)).toBeDefined();
  const current = fresh.explainCurrent(target);
  if (current === undefined) throw new Error('Missing full snapshot witness');
  replay(f, target, extra, current);
  expect(current.cost).toBe(1);
  expect(fresh.explainCurrent(fact(f, 'length', 'A A B B', 1))).toBeUndefined();
  expect(fresh.explainCurrent(fact(f, 'length', 'A B A C', 1))).toBeUndefined();
  expect(fresh.explain(target)).toBeUndefined();
  const retained = knowledge(f, extra, knowledge(f, earlier));
  expect(retained.explain(target)?.cost).toBe(1);
  const grouped = extra.map((x) => ({ ...x, key: 'one displayed group' }));
  expect(knowledge(f, grouped).explain(target)?.parents).toEqual(['one displayed group']);
});

it('takes the two midlines for a medial triangle angle before a long chord chase', () => {
  const f = triangle();
  const names = 'M_a M_b M_c A B C';
  for (const target of [fact(f, 'dangle', names, 1), fact(f, 'angle_eq', names)]) {
    const d = check(f, target);
    expect(d.cost).toBe(2);
    const rows = d.steps.filter((x) => x.coefficient !== undefined);
    expect(rows.map((x) => x.rule)).toEqual(['Triangle midline', 'Triangle midline']);
    expect(rows.map((x) => x.coefficient).sort()).toEqual([-1, 1]);
  }
});
