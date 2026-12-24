/** ADR-0281: the ready-made tools make what they say, and a file of tools can be added. */
import { describe, expect, it } from 'vitest';
import { testClaim } from '@geomira/claims/job';
import { evalContextFor } from '@geomira/kernel/context';
import type { Document } from '@geomira/kernel/document';
import { evaluate } from '@geomira/kernel/evaluate';
import { createRegistry } from '@geomira/kernel/registry';
import { parse } from '@geomira/lang/parse';
import { createRng } from '@geomira/num/rng';
import { FloatField } from '@geomira/num/float-field';
import { EXAMPLE_TOOLS, toolExamples } from '../src/tool-examples';
import { toolSample } from '../src/tool-sample';
import { mergeTools, printLibrary, readLibrary } from '../src/tool-library';

const registry = createRegistry();

const read = (text: string): Document => {
  const r = parse(text, registry);
  expect(r.diagnostics).toEqual([]);
  return r.doc;
};

/** The figure with the examples and random places for the points named. */
function figure(points: readonly string[], lines: readonly string[], seed: number): Document {
  const rng = createRng(seed);
  const at = () => String(Math.round(rng.nextFloat() * 2000 - 1000) / 100);
  const free = points.map((p) => `${p} = (${at()}, ${at()})`);
  return read(`${[EXAMPLE_TOOLS.trimEnd(), ...free, ...lines].join('\n')}\n`);
}

/** Every claim holds in 60 random figures of the same construction. */
function checkClaims(doc: Document, what: string): void {
  expect(doc.claims.length).toBeGreaterThan(0);
  for (const c of doc.claims) {
    const job = { kind: 'testClaim', doc, claim: c.id, regime: 'global', n: 60, seed: 5 } as const;
    const r = testClaim(job, { registry });
    expect(r.kind === 'verdict' ? r.verdict.kind : r, `${what}, claim ${String(c.id)}`).toBe(
      'holds-across',
    );
  }
}

function kindOf(doc: Document, name: string): string | undefined {
  const c = evalContextFor(doc);
  const id = doc.objects.find((o) => o.name === name)?.id ?? -1;
  return c.ok ? evaluate(doc, registry, FloatField, c.ctx).values.get(id)?.kind : undefined;
}

const CASES: readonly (readonly [string, readonly string[], readonly string[]])[] = [
  [
    'apollonius: XA = k·XB on the circle, for k above and below 1',
    ['A', 'B'],
    [
      'c = apollonius(A, B, 3)',
      'd = apollonius(A, B, 1/4)',
      'X = on(c, 1/3)',
      'Y = on(d, 1/5)',
      'claim XA/XB = 3',
      'claim YA/YB = 1/4',
    ],
  ],
  [
    'orthic: the vertices are the feet of the altitudes',
    ['A', 'B', 'C'],
    [
      't, D, E, F = orthic(A, B, C)',
      'claim AD ⟂ BC',
      'claim B, C, D collinear',
      'claim BE ⟂ CA',
      'claim A, C, E collinear',
      'claim CF ⟂ AB',
      'claim A, B, F collinear',
    ],
  ],
  [
    'medial: the sides are parallel to those of the triangle',
    ['A', 'B', 'C'],
    ['t, D, E, F = medial(A, B, C)', 'claim DE ∥ AB', 'claim EF ∥ BC', 'claim FD ∥ CA'],
  ],
  [
    'simson: all three feet are on the line, and Q is on the circle',
    ['A', 'B', 'C', 'P'],
    [
      'l = simson(A, B, C, P)',
      'Q = simson.Q(A, B, C, P)',
      'D = simson.D(A, B, C, P)',
      'E = simson.E(A, B, C, P)',
      'F = simson.F(A, B, C, P)',
      'claim A, B, C, Q concyclic',
      'claim D, E, F collinear',
      'claim D on l',
      'claim F on l',
    ],
  ],
  [
    'miquel: the point is on all four circles',
    ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
    [
      ...['a = line(A, B)', 'b = line(C, D)', 'e = line(E, F)', 'h = line(G, H)'],
      'M, u, v, w, z = miquel(a, b, e, h)',
      ...['claim M on u', 'claim M on v', 'claim M on w', 'claim M on z'],
    ],
  ],
];

describe('the example tools', () => {
  it('are read without a problem, each with a title and a description', () => {
    const list = toolExamples(registry);
    expect(list.map((e) => e.def.name)).toEqual([
      ...['apollonius', 'medial', 'orthic', 'simson', 'miquel', 'nested_triangles'],
    ]);
    for (const { title, def } of list) {
      expect(title).not.toBe(def.name);
      expect(def.about, def.name).toBeDefined();
    }
  });

  it('each picture shows every result', () => {
    const list = toolExamples(registry);
    const all = list.map((e) => e.def);
    for (const { def } of list) {
      const { missing, made } = toolSample(def, all, { registry });
      expect(missing, def.name).toEqual([]);
      expect(made.primitives.length, def.name).toBeGreaterThan(0);
    }
  });

  it('the sample has six different lines and four different circles', () => {
    const inputs = ['a', 'b', 'c', 'd', 'e', 'f']
      .map((n) => `${n}: line`)
      .concat(['p', 'q', 'r', 's'].map((n) => `${n}: circle`));
    const [def] = readLibrary(
      `@version 1\ncommand many(${inputs.join(', ')})\n  result X = intersect(a, b)\nend\n`,
      registry,
    ).library;
    if (def === undefined) throw new Error('not read');
    const shapes = toolSample(def, [def], { registry }).inputs.primitives.map((p) => p.shape);
    expect(new Set(shapes.map((s) => JSON.stringify(s))).size).toBe(10);
  });

  for (const [name, points, lines] of CASES)
    it(name, () => {
      for (let seed = 1; seed <= 3; seed += 1)
        checkClaims(figure(points, lines, seed), `${name}, figure ${String(seed)}`);
    });

  it('apollonius gives the perpendicular bisector for k = 1 and nothing for k = 0', () => {
    const doc = figure(
      ['A', 'B'],
      ['l = apollonius(A, B, 1)', 'n = apollonius(A, B, 0)', 'X = on(l, 2)', 'claim XA = XB'],
      7,
    );
    expect(kindOf(doc, 'l')).toBe('line');
    expect(kindOf(doc, 'n')).toBe('undefined');
    checkClaims(doc, 'bisector');
  });

  it('simson at a vertex is the altitude', () => {
    for (const V of ['A', 'B', 'C']) {
      const [p, q] = ['A', 'B', 'C'].filter((x) => x !== V);
      const doc = read(
        `${EXAMPLE_TOOLS}A = (0, 5)\nB = (-3, 4)\nC = (4, -3)\nl = simson(A, B, C, ${V})\nclaim ${V} on l\nclaim l ⟂ ${p ?? ''}${q ?? ''}\n`,
      );
      checkClaims(doc, V);
    }
  });

  it('nested_triangles gives four triangles', () => {
    const doc = figure(['A', 'B', 'C'], ['p, q, r, s = nested_triangles(A, B, C)'], 3);
    for (const n of ['p', 'q', 'r', 's']) expect(kindOf(doc, n)).toBe('polygon');
  });
});

describe('a file of tools', () => {
  const tools = readLibrary(EXAMPLE_TOOLS, registry).library;

  it('is the text of the list, and adds the tools the list does not have', () => {
    expect(readLibrary(printLibrary(tools), registry)).toEqual({ library: tools, problems: 0 });
    const r = mergeTools(tools.slice(0, 2), tools, registry);
    expect(r.added).toEqual(tools.slice(2).map((c) => c.name));
    expect(r.refused).toEqual([]);
    expect(mergeTools(r.library, tools, registry).added).toEqual([]);
  });

  it('keeps the reader’s own tool of the same name, and says so', () => {
    const mine = readLibrary(
      '@version 1\ncommand medial(A, B)\n  result M = midpoint(A, B)\nend\n',
      registry,
    ).library;
    const r = mergeTools(mine, tools, registry);
    expect(r.library[0]).toEqual(mine[0]);
    expect(r.refused).toEqual([
      { name: 'medial', reason: 'you have another tool medial: rename yours first' },
    ]);
    expect(r.added).toHaveLength(tools.length - 1);
  });
});
