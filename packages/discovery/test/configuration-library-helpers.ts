/** Law checks for each ADR-0113 entry, independently of the local confirmation scheduler. */
import { webcrypto } from 'node:crypto';
import { expect } from 'vitest';
import { evalClaim } from '@geomira/claims/eval-claim';
import { testClaim } from '@geomira/claims/job';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { screenFigure } from '@geomira/claims/screen';
import { createRng, cryptoSource } from '@geomira/num/rng';
import { Figure, q, REGISTRY } from '../../claims/test/helpers/build';
import { lawCount } from '../../claims/test/helpers/laws';
import { makeCandidate } from '../src/candidates';
import { asFact, withFact } from '../src/confirm';
import { configurationLibrary } from '../src/configuration-library';
import { knowledgeSteps } from '../src/derive';
import type { LibraryEnv } from '../src/patterns';
import { drain } from '../src/ticking';
import type { BaseTriangle, Fact } from '../src/types';
import { show } from './helpers';

const KINDS = claimKindRegistry();

export function environment(f: Figure, triangles?: BaseTriangle[]): LibraryEnv {
  const { doc } = f;
  const screen = screenFigure(doc, REGISTRY, 91);
  if ('reason' in screen) throw new Error(screen.reason);
  return {
    doc,
    registry: REGISTRY,
    kinds: KINDS,
    screen,
    knowledge: drain(knowledgeSteps(doc, REGISTRY, KINDS, { values: screen.values })),
    triangles: triangles ?? [[f.id('A'), f.id('B'), f.id('C')]],
    points: [],
    patternLimit: 4000,
    factLimit: 64,
  };
}

/** Independent integer perturbations in four boxes, reflected across the y-axis in pairs. */
export function* figures(seed: number, fourth = false): Generator<Figure> {
  const rng = createRng(seed);
  const jitter = () => rng.nextInt(5) - 2;
  for (let i = 0; i < lawCount(24); i++) {
    const [ax, ay, bx, by] = [
      -12 + jitter(),
      -7 + rng.nextInt(3),
      12 + jitter(),
      -7 + rng.nextInt(3),
    ];
    const [cx, cy, dx, dy] = [-7 + jitter(), 4 + rng.nextInt(3), 7 + jitter(), 9 + rng.nextInt(3)];
    for (const sign of [1, -1]) {
      const f = new Figure()
        .point('A', sign * ax, ay)
        .point('B', sign * bx, by)
        .point('C', sign * cx, cy);
      if (fourth) f.point('D', sign * dx, dy);
      yield f;
    }
  }
}

type Statement = readonly [string, ...(string | number)[]];

export function statement(f: Figure, [name, ...args]: Statement): Fact {
  const kind = KINDS.get(name);
  if (kind === undefined) throw new Error(name);
  return asFact(
    makeCandidate(
      kind,
      args.map((x) => (typeof x === 'number' ? { lit: q(x) } : { id: f.id(x) })),
    ),
  );
}

export function proposals(f: Figure, name: string, env = environment(f)): Fact[] {
  const result = drain(configurationLibrary(env));
  expect(result.caps).toEqual([]);
  const matches = result.facts.filter((p) => p.source.name === name);
  for (const p of matches) {
    expect(p.source.parents).toEqual([]);
    expect(p.source.reason.length).toBeGreaterThan(0);
    expect(p.fact.objects).toEqual(p.fact.args.map((a) => ('id' in a ? a.id : undefined)));
  }
  return matches.map((p) => p.fact);
}

/** Both exact rungs for rational constructions. Use the standard noise floor for a radical. */
export function checkEntry(
  f: Figure,
  name: string,
  expected: readonly Statement[],
  rung: 'exact mod p' | 'exact over Q' | 'numeric' = 'exact mod p',
  env = environment(f),
): Fact[] {
  const facts = proposals(f, name, env);
  expect(facts.map((x) => x.key).sort()).toEqual(expected.map((x) => statement(f, x).key).sort());
  const entropy = cryptoSource((b) => webcrypto.getRandomValues(b));
  for (const fact of facts) {
    const { doc, id } = withFact(f.doc, fact);
    const why = show(doc, fact);
    const current = evalClaim(doc, id, REGISTRY);
    expect(current.value, why).toBe('true');
    if (rung !== 'numeric') expect(current).toMatchObject({ rung: 'exact over Q' });
    const verdict = testClaim(
      { kind: 'testClaim', regime: 'local', doc, claim: id, seed: 83, n: 4 },
      { registry: REGISTRY, entropy, ...(rung === 'exact mod p' ? { budgetBits: 1 } : {}) },
    );
    if (verdict.kind !== 'verdict') throw new Error(verdict.kind);
    expect(verdict.verdict.kind, why).toBe('holds');
    expect(Object.keys(verdict.verdict.rungs), why).toEqual([rung]);
  }
  return facts;
}

/** Feed the listed facts into the real closure and angle lattice. Reject false substitutions. */
export function checkHidden(
  f: Figure,
  facts: Fact[],
  consequences: readonly Statement[] = [],
): void {
  const k = drain(knowledgeSteps(f.doc, REGISTRY, KINDS, { extra: facts }));
  let falseCount = 0;
  for (const fact of [...facts, ...consequences.map((x) => statement(f, x))]) {
    expect(k.derives(fact), show(f.doc, fact)).toBeDefined();
    const w = withFact(f.doc, fact);
    expect(evalClaim(w.doc, w.id, REGISTRY).value).toBe('true');
    for (const [i, a] of fact.args.entries()) {
      if (!('id' in a)) continue;
      for (const { id } of f.doc.objects) {
        if (fact.objects.includes(id)) continue;
        const other = {
          kind: fact.kind,
          args: fact.args.map((arg, j) => (i === j ? { id } : arg)),
        };
        const m = withFact(f.doc, other);
        if (evalClaim(m.doc, m.id, REGISTRY).value !== 'false') continue;
        expect(k.derives(other), show(f.doc, other)).toBeUndefined();
        falseCount++;
      }
    }
  }
  expect(falseCount).toBeGreaterThan(0);
}
