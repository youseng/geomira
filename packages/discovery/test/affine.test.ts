/** Exact consequences of short affine definitions (ADR-0116). */
import { describe, expect, it } from 'vitest';
import { evalClaim } from '@geomira/claims/eval-claim';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { ndgFailure } from '@geomira/claims/ndg';
import { addProbes } from '@geomira/claims/probes';
import { evalContextFor } from '@geomira/kernel/context';
import type { Document } from '@geomira/kernel/document';
import { evaluate } from '@geomira/kernel/evaluate';
import type { Value } from '@geomira/kernel/value';
import { FloatField } from '@geomira/num/float-field';
import { ModPField } from '@geomira/num/modp';
import { add, mul, sub, type Rational } from '@geomira/num/rational';
import { RationalField } from '@geomira/num/rational-field';
import { createRng } from '@geomira/num/rng';
import { bandThreshold } from '@geomira/num/tolerance';
import { c, Figure, q, REGISTRY } from '../../claims/test/helpers/build';
import { lawCount } from '../../claims/test/helpers/laws';
import { AffineIncidence } from '../src/affine';
import { withFact } from '../src/confirm';
import type { Derivation } from '../src/types';

function goal(kind: string, ...ids: number[]) {
  return { kind, args: ids.map((id) => ({ id })), key: `${kind}(${ids.join(',')})` };
}

type Goal = ReturnType<typeof goal>;
function named(f: Figure, kind: string, ...names: string[]): Goal {
  return goal(kind, ...names.map((name) => f.id(name)));
}

function context(doc: Document) {
  const r = evalContextFor(doc);
  if (!r.ok) throw new Error(r.reason);
  return r.ctx;
}

function rules(doc: Document) {
  const ctx = context(doc);
  const { values } = evaluate(doc, REGISTRY, FloatField, ctx);
  return new AffineIncidence(doc, values, bandThreshold('length', ctx));
}

const definitions = new Map([
  ['point', 'Named point'],
  ['midpoint', 'Midpoint (1/2, 1/2)'],
  ['centroid', 'Centroid (1/3, 1/3, 1/3)'],
  ['translate', 'Translation (1, -1, 1)'],
  ['reflect', 'Reflection in a point (-1, 2)'],
  ['line', 'Line through two points'],
]);

function label(id: number) {
  return `affine(#${String(id)})`;
}

/** Re-read the original ordered arguments and account for each definition exactly once. */
function replay(doc: Document, d: Derivation, fact: Goal) {
  expect(d).toMatchObject({ rule: 'incidence', cost: 1, parents: [] });
  const done = new Set<string>();
  for (const s of d.steps) {
    expect(done.has(s.output)).toBe(false);
    for (const x of s.inputs) expect(done.has(x)).toBe(true);
    done.add(s.output);
    if (s.output === fact.key) continue;
    const expr = doc.objects.find((o) => label(o.id) === s.output)?.def;
    if (expr?.kind !== 'call') throw new Error(s.output);
    const rule = definitions.get(expr.tool) ?? 'Named point';
    expect(s.rule).toBe(rule);
    const refs = expr.args.flatMap((a) => (a.kind === 'ref' ? [label(a.id)] : []));
    expect(s.inputs).toEqual(rule === 'Named point' ? [] : refs);
  }
  const last = d.steps.at(-1);
  if (!last) throw new Error('Missing terminal rule');
  expect(last.output).toBe(fact.key);
  expect(last.inputs).toEqual(fact.args.map(({ id }) => label(id)));
  return last.rule;
}

/** Replay the final parameter(s) on both axes over Q, independently of the symbolic forms. */
function replayParameters(rule: string, fact: Goal, values: ReadonlyMap<number, Value<Rational>>) {
  const axes: readonly ('x' | 'y')[] = ['x', 'y'];
  for (const axis of axes) {
    const v = fact.args.map(({ id }) => values.get(id));
    const [a, b] = v;
    if (fact.kind === 'equal' && a?.kind === 'point' && b?.kind === 'point') {
      expect(rule).toBe('Equal affine weights');
      expect(a[axis]).toEqual(b[axis]);
    } else if (fact.kind === 'on' && a?.kind === 'point' && b?.kind === 'line') {
      const t = q(rule.replace(/^Point on line at parameter /, ''));
      expect(a[axis]).toEqual(add(b.p[axis], mul(t, b.d[axis])));
    } else if (fact.kind === 'parallel' && a?.kind === 'line' && b?.kind === 'line') {
      const t = q(rule.replace(/^Parallel with direction multiplier /, ''));
      expect(b.d[axis]).toEqual(mul(t, a.d[axis]));
    } else if (fact.kind === 'concurrent') {
      const ts = rule
        .replace(/^Concurrent at parameters /, '')
        .split(', ')
        .map(q);
      expect(ts).toHaveLength(3);
      const positions = ts.map((t, i) => {
        const l = v[i];
        if (l?.kind !== 'line') throw new Error('Expected a full line');
        return add(l.p[axis], mul(t, l.d[axis]));
      });
      expect(positions[0]).toEqual(positions[1]);
      expect(positions[1]).toEqual(positions[2]);
    } else if (fact.kind === 'collinear' && a?.kind === 'point' && b?.kind === 'point') {
      const ts = rule
        .replace(/^Collinear at parameters /, '')
        .split(', ')
        .map(q);
      expect(ts).toHaveLength(v.length);
      const dx = sub(b[axis], a[axis]);
      for (const [i, t] of ts.entries()) {
        const p = v[i];
        if (p?.kind !== 'point') throw new Error('Expected a finite point');
        expect(p[axis]).toEqual(add(a[axis], mul(t, dx)));
      }
    } else throw new Error(rule);
  }
}

const kinds = claimKindRegistry();
function exact(doc: Document, fact: Goal, expected: 'true' | 'false') {
  const w = withFact(doc, fact);
  expect(evalClaim(w.doc, w.id, REGISTRY)).toEqual({ value: expected, rung: 'exact over Q' });
  const ctx = context(doc);
  const { values } = evaluate(doc, REGISTRY, ModPField, ctx);
  const args = fact.args.map(({ id }) => {
    const value = values.get(id);
    if (!value) throw new Error('Missing object');
    return value;
  });
  const a = kinds.get(fact.kind)?.algebra(ModPField, args, ctx);
  if (!a || 'kind' in a) throw new Error(fact.kind);
  expect(a.order).toEqual([]);
  expect(ndgFailure(ModPField, a.ndg, ctx)).toBeUndefined();
  expect(a.conditions.every((x) => x === 0n)).toBe(expected === 'true');
}

function example(seed: number): Figure {
  const rng = createRng(seed);
  const scale = 2 ** (((seed % 5) - 1) * 10);
  const x = rng.nextInt(1000) - 500,
    y = rng.nextInt(1000) - 500;
  const sign = seed % 2 === 0 ? 1 : -1;
  return new Figure()
    .point('A', x * scale, y * scale)
    .point('B', (x + 25 + rng.nextInt(50)) * scale, (y + rng.nextInt(15)) * scale)
    .point('C', (x - 7 + rng.nextInt(15)) * scale, (y + sign * (25 + rng.nextInt(50))) * scale)
    .def('P', 'midpoint', 'A', 'C')
    .def('Q', 'midpoint', 'A', 'B')
    .def('R', 'midpoint', 'B', 'C')
    .def('G', 'centroid', 'A', 'B', 'C')
    .def('H', 'centroid', 'R', 'P', 'Q')
    .def('D', 'translate', 'B', 'A', 'C')
    .def('S', 'reflect', 'A', 'R')
    .def('T', 'reflect', 'B', 'Q')
    .def('U', 'midpoint', 'P', 'Q')
    .def('V', 'midpoint', 'B', 'P')
    .def('W', 'midpoint', 'G', 'R')
    .def('a', 'line', 'A', 'G')
    .def('b', 'line', 'R', 'Q')
    .def('c', 'line', 'C', 'A')
    .def('d', 'line', 'B', 'D')
    .def('e', 'line', 'B', 'P')
    .def('f', 'line', 'Q', 'C')
    .def('g', 'line', 'A', 'R')
    .def('h', 'line', 'U', 'R');
}

describe('short affine consequences', () => {
  it('replays every step and checks every conclusion and mutant on mirrored, rescaled triangles', () => {
    for (let seed = 0; seed < lawCount(60); seed++) {
      const f = example(seed);
      const { doc } = f;
      const k = rules(doc);
      const qValues = evaluate(doc, REGISTRY, RationalField, context(doc)).values;
      for (const x of [
        named(f, 'equal', 'D', 'S'),
        named(f, 'equal', 'T', 'A'),
        named(f, 'equal', 'H', 'G'),
        named(f, 'on', 'U', 'a'),
        named(f, 'on', 'V', 'b'),
        named(f, 'on', 'S', 'a'),
        named(f, 'parallel', 'c', 'b'),
        named(f, 'parallel', 'd', 'c'),
        named(f, 'concurrent', 'g', 'e', 'f'),
        named(f, 'concurrent', 'f', 'h', 'e'),
        named(f, 'collinear', 'G', 'R', 'A', 'D', 'U', 'W'),
      ]) {
        const d = k.explain(x);
        if (!d) throw new Error(`${x.key} seed ${String(seed)}`);
        replayParameters(replay(doc, d, x), x, qValues);
        expect(k.explain(x)).toEqual(d);
        exact(doc, x, 'true');
      }
      for (const x of [
        named(f, 'equal', 'R', 'S'),
        named(f, 'equal', 'T', 'C'),
        named(f, 'on', 'V', 'a'),
        named(f, 'on', 'U', 'b'),
        named(f, 'parallel', 'c', 'a'),
        named(f, 'concurrent', 'g', 'e', 'c'),
        named(f, 'collinear', 'G', 'R', 'A', 'D', 'U', 'V'),
      ]) {
        exact(doc, x, 'false');
        expect(k.explain(x)).toBeUndefined();
      }
    }
  });

  it('compares every coefficient on four independent symbols after choosing a two-row pivot', () => {
    const rng = createRng(2607);
    for (let i = 0; i < lawCount(24); i++) {
      // The sums P+Q, R+S and T+U are all half the sum of the four input points.
      const f = new Figure()
        .point('A', 0, 0)
        .point('B', 80, 0)
        .point('C', 0, 80)
        .point('D', 4 + rng.nextInt(12), 20 + rng.nextInt(12))
        .def('P', 'midpoint', 'A', 'B')
        .def('Q', 'midpoint', 'C', 'D')
        .def('R', 'midpoint', 'A', 'C')
        .def('S', 'midpoint', 'B', 'D')
        .def('T', 'midpoint', 'A', 'D')
        .def('U', 'midpoint', 'B', 'C')
        .def('a', 'line', 'P', 'Q')
        .def('b', 'line', 'R', 'S')
        .def('c', 'line', 'T', 'U')
        .def('d', 'line', 'P', 'D')
        .def('V', 'midpoint', 'P', 'Q')
        .def('W', 'midpoint', 'R', 'S');
      const k = rules(f.doc);
      const qValues = evaluate(f.doc, REGISTRY, RationalField, context(f.doc)).values;
      for (const x of [
        named(f, 'concurrent', 'a', 'b', 'c'),
        named(f, 'on', 'V', 'c'),
        named(f, 'equal', 'V', 'W'),
      ]) {
        const d = k.explain(x);
        if (!d) throw new Error(x.key);
        replayParameters(replay(f.doc, d, x), x, qValues);
        exact(f.doc, x, 'true');
      }
      for (const x of [
        named(f, 'concurrent', 'd', 'c', 'b'),
        named(f, 'concurrent', 'c', 'b', 'd'),
      ]) {
        expect(k.explain(x)).toBeUndefined();
        exact(f.doc, x, 'false');
      }
    }
  });

  it('finds the three medians with an opaque vertex and no named meeting point', () => {
    const f = new Figure()
      .point('A', 1, 5)
      .point('B', -2, 0)
      .point('C', 4, 0)
      .def('H', 'orthocenter', 'A', 'B', 'C')
      .def('M', 'midpoint', 'B', 'C')
      .def('N', 'midpoint', 'B', 'H')
      .def('P', 'midpoint', 'C', 'H');
    const { doc, ids } = addProbes(f.doc, [
      f.expr(c('line', 'B', 'P')),
      f.expr(c('line', 'C', 'N')),
      f.expr(c('line', 'H', 'M')),
    ]);
    const x = goal('concurrent', ...ids);
    const d = rules(doc).explain(x);
    expect(d?.steps.at(-1)).toEqual({
      rule: 'Concurrent at parameters 2/3, 2/3, 2/3',
      inputs: ids.map(label),
      output: x.key,
    });
    if (!d) throw new Error(x.key);
    const qValues = evaluate(doc, REGISTRY, RationalField, context(doc)).values;
    replayParameters(replay(doc, d, x), x, qValues);
    expect(d.steps.map((s) => s.output)).not.toContain(label(f.id('A')));
    exact(doc, x, 'true');
  });

  it('preserves the public key and uses temporary objects for the midpoint and join', () => {
    const f = example(7);
    const { doc, ids } = addProbes(f.doc, [
      f.expr(c('midpoint', 'P', 'Q')),
      f.expr(c('line', 'A', 'G')),
    ]);
    const x = { ...goal('on', ...ids), key: 'on(midpoint(#5,#4),line(#1,#7))' };
    const d = rules(doc).explain(x);
    if (!d) throw new Error(x.key);
    expect(replay(doc, d, x)).toBe('Point on line at parameter 3/4');
    const renamed = {
      ...doc,
      objects: doc.objects.map((o) => ({ ...o, name: 'X_' + String(o.id) })),
    };
    expect(rules(renamed).explain(x)).toEqual(d);
    exact(doc, x, 'true');
  });
});
