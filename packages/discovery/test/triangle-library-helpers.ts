/** ADR-0109. Match on a construction closure, then independently check every resulting claim. */
import { webcrypto } from 'node:crypto';
import { expect } from 'vitest';
import { evalClaim } from '@geomira/claims/eval-claim';
import { testClaim } from '@geomira/claims/job';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { screenFigure } from '@geomira/claims/screen';
import { createRng, cryptoSource } from '@geomira/num/rng';
import { Figure, REGISTRY, type Arg } from '../../claims/test/helpers/build';
import { lawCount } from '../../claims/test/helpers/laws';
import { withFact } from '../src/confirm';
import { knowledgeSteps } from '../src/derive';
import type { KnownPoint, LibraryEnv, StandardFact } from '../src/patterns';
import { drain } from '../src/ticking';
import { triangleLibrary } from '../src/triangle-library';
import type { BaseTriangle, PointRole } from '../src/types';
import { show } from './helpers';

export const CYCLES = [
  ['A', 'B', 'C'],
  ['B', 'C', 'A'],
  ['C', 'A', 'B'],
] as const;

export function base(): Figure {
  return new Figure().point('A', 1, 5).point('B', -3, 0).point('C', 4, 1);
}

export function right(): Figure {
  return new Figure().point('A', 0, 0).point('B', 3, 0).point('C', 0, 4);
}

export function abc(f: Figure): BaseTriangle {
  return [f.id('A'), f.id('B'), f.id('C')];
}

/** Undistinguished object names in the matcher. Alternatives supply an actual tested equality. */
export function role(
  f: Figure,
  name: string,
  role: PointRole,
  vertex?: string,
  alternative?: Arg,
): KnownPoint {
  const point = f.id(name);
  const def = f.doc.objects.find((o) => o.id === point)?.def;
  if (def === undefined) throw new Error(name);
  const pointData = {
    triangle: abc(f),
    point,
    role,
    ...(vertex === undefined ? {} : { vertex: f.id(vertex) }),
  };
  if (alternative === undefined) return { ...pointData, expression: def, byDefinition: true };
  const expression = f.expr(alternative);
  const w = withFact(f.doc, { kind: 'equal', args: [], expressions: [f.expr(name), expression] });
  const test = testClaim(
    { kind: 'testClaim', regime: 'local', seed: 19, doc: w.doc, claim: w.id, n: 24 },
    { registry: REGISTRY },
  );
  expect(test.kind === 'verdict' && test.verdict.kind).toBe('holds');
  expect(evalClaim(w.doc, w.id, REGISTRY).value).toBe('true');
  return { ...pointData, expression, byDefinition: false, factKey: `known-${name}` };
}

export function environment(f: Figure, points: readonly KnownPoint[]): LibraryEnv {
  const screen = screenFigure(f.doc, REGISTRY, 7);
  if ('reason' in screen) throw new Error(screen.reason);
  const kinds = claimKindRegistry();
  const knowledge = drain(knowledgeSteps(f.doc, REGISTRY, kinds, { values: screen.values }));
  return {
    doc: f.doc,
    registry: REGISTRY,
    kinds,
    screen,
    knowledge,
    points,
    triangles: [abc(f)],
    patternLimit: 4000,
    factLimit: 64,
  };
}

export function proposals(env: LibraryEnv): readonly StandardFact[] {
  const report = drain(triangleLibrary(env));
  expect(report.caps).toEqual([]);
  return report.facts;
}

export function statements(env: LibraryEnv): string[] {
  return proposals(env).map(({ fact }) => show(env.doc, fact));
}

/** Random scalene triangles of both orientations, with wide angles as well as acute ones. */
function* randomTriangles(): Generator<Figure> {
  const rng = createRng(109);
  for (let i = 0; i < lawCount(24); i++) {
    const b = 12 + rng.nextInt(19);
    const h = 4 + rng.nextInt(25);
    const x = rng.nextInt(2 * b) - Math.floor(b / 2);
    const lengths = [b * b, h * h + x * x, h * h + (x - b) * (x - b)];
    const sum = lengths.reduce((s, t) => s + t, 0);
    if (new Set(lengths).size < 3 || lengths.some((v) => 2 * v === sum)) {
      i--;
      continue;
    }
    for (const sign of [1, -1])
      yield new Figure()
        .point('A', x, sign * h)
        .point('B', 0, 0)
        .point('C', b, 0);
  }
}

/** Check a fixed complete set on every triangle, so dropping failed screens cannot mask errors. */
export function onTriangles(make: (f: Figure) => LibraryEnv): void {
  const template = make(base());
  const expected = statements(template);
  expect(expected.length).toBeGreaterThan(0);
  for (const f of randomTriangles()) {
    const env = make(f);
    const results = proposals(env);
    expect(results.map(({ fact }) => show(env.doc, fact))).toEqual(expected);
    for (const { fact } of results) {
      const w = withFact(env.doc, fact);
      expect(evalClaim(w.doc, w.id, REGISTRY).value, show(env.doc, fact)).toBe('true');
    }
  }
}

/** Exercise the local job, then force the mod-p rung where allowed, the noise floor elsewhere. */
export function localChecks(
  env: LibraryEnv,
  expected: (s: StandardFact) => 'exact mod p' | 'numeric' = () => 'exact mod p',
): void {
  const entropy = cryptoSource((b) => webcrypto.getRandomValues(b));
  const facts = proposals(env);
  expect(facts.length).toBeGreaterThan(0);
  for (const s of facts) {
    const { doc, id } = withFact(env.doc, s.fact);
    const name = show(doc, s.fact);
    for (const budget of [{}, { budgetBits: 4 }]) {
      const result = testClaim(
        { kind: 'testClaim', regime: 'local', doc, claim: id, seed: 109, n: lawCount(32) },
        { registry: REGISTRY, entropy, ...budget },
      );
      if (result.kind !== 'verdict') throw new Error(name);
      expect(result.verdict.kind, name).toBe('holds');
      expect(result.verdict.current?.value, name).toBe('true');
      if ('budgetBits' in budget)
        expect(Object.keys(result.verdict.rungs), name).toEqual([expected(s)]);
    }
  }
}

/** Introduce the entries as closure facts. No false one-argument mutant may be hidden. */
export function checkHiding(env: LibraryEnv) {
  const extra = proposals(env).map((s) => s.fact);
  const k = drain(knowledgeSteps(env.doc, REGISTRY, env.kinds, { extra }));
  let checked = 0;
  for (const fact of extra) {
    const spec = env.kinds.get(fact.kind);
    if (spec === undefined) throw new Error(fact.kind);
    expect(k.derives(fact), show(env.doc, fact)).toBeDefined();
    for (const o of env.doc.objects) {
      for (const [i, a] of fact.args.entries()) {
        if (!('id' in a) || a.id === o.id) continue;
        const args = fact.args.map((b, j) => (i === j ? { id: o.id } : b));
        if (env.screen.decide(spec, args).kind !== 'false') continue;
        const mutant = { kind: fact.kind, args };
        expect(k.derives(mutant), show(env.doc, mutant)).toBeUndefined();
        checked++;
      }
    }
  }
  expect(checked).toBeGreaterThan(0);
  return k;
}
