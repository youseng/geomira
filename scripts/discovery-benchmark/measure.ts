import { claimKindRegistry } from '../../packages/claims/src/kind-registry';
import { runFind } from '../../packages/discovery/src/find';
import {
  claimArgsOf,
  type Fact,
  type FactList,
  type FindResult,
  type FoundFact,
} from '../../packages/discovery/src/types';
import { emptyDocument, type Document } from '../../packages/kernel/src/document';
import type { Registry } from '../../packages/kernel/src/registry';
import { parsePortable } from '../../packages/lang/src/portable';
import { printClaim } from '../../packages/lang/src/print-claim';
import { cryptoSource } from '../../packages/num/src/rng';
import { audit } from './audit';
import { exclusion, matcher } from './match';

export interface Score {
  readonly statement: string;
  readonly kind: string;
  readonly reason?: string;
  readonly tier?: number;
  readonly above?: number;
}

export interface Figure {
  readonly name: string;
  readonly ms: number;
  readonly steps: number;
  readonly caps: readonly string[];
  readonly tested: number;
  readonly failures: readonly string[];
  readonly counts: number[];
  readonly scores: Score[];
  readonly top: string[];
}

export function readFigure(source: string, registry: Registry) {
  const { doc: input, diagnostics } = parsePortable(source, registry);
  const errors = diagnostics.filter((d) => d.severity === 'error');
  if (errors.length > 0) throw new Error(errors.map((e) => e.message).join(' / '));
  const { objects, layers, nextId, assumptions } = input;
  const doc: Document = { ...emptyDocument(), objects, layers, nextId, assumptions };
  return { doc, goals: input.claims };
}

export function run(doc: Document, registry: Registry) {
  const env = { registry, entropy: cryptoSource((a) => crypto.getRandomValues(a)) };
  const start = performance.now();
  const it = runFind({ kind: 'find', doc, seed: 12035 }, env);
  let steps = 0;
  let r = it.next();
  for (; r.done !== true; r = it.next()) steps++;
  const ms = performance.now() - start;
  if (r.value.kind !== 'found')
    throw new Error(r.value.kind === 'invalid' ? r.value.reason : 'cancelled');
  return { result: r.value, steps, ms };
}

function tierOf(f: FoundFact & { readonly tier?: number }): number {
  return f.tier ?? 1;
}

export function score(
  input: ReturnType<typeof readFigure>,
  registry: Registry,
  r: FindResult,
): Score[] {
  const { doc, goals } = input;
  const kinds = claimKindRegistry();
  return goals.map((goal) => {
    const reason = exclusion(goal, kinds);
    const m = matcher(doc, registry, kinds, goal);
    const statement = printClaim(doc, goal.kind, goal.args);
    const row = { statement, kind: goal.kind, ...(reason === undefined ? {} : { reason }) };
    const above = r.facts.findIndex(m.unit);
    const hit = r.facts[above];
    if (hit !== undefined) return { ...row, tier: tierOf(hit), above };
    const contains = (list: FactList<Fact> | undefined) =>
      list !== undefined &&
      (list.shown.some(m.matches) || list.remaining?.some(m.matches) === true);
    const hidden = contains(r.construction) || r.facts.some((f) => contains(f.consequences));
    return hidden ? { ...row, tier: 5 } : row;
  });
}

export function measure(source: string, name: string, registry: Registry): Figure | undefined {
  const input = readFigure(source, registry);
  if (input.goals.length === 0) return undefined;
  const { doc } = input;
  const { result: r, steps, ms } = run(doc, registry);
  const print = (f: Fact) => printClaim(doc, f.kind, claimArgsOf(f));
  const counts = [1, 2, 3, 4].map((t) => r.facts.filter((f) => tierOf(f) === t).length);
  counts.push(r.construction.count + (r.consequenceCount ?? 0));
  const statements = r.facts.flatMap((f) => f.chain ?? [f]);
  const failures = statements.flatMap((f, i) => {
    const why = audit(doc, registry, f, i + 1);
    return why === undefined ? [] : [`${print(f)} (${why})`];
  });
  const top = r.facts.slice(0, 10).map((f) => (f.chain ?? [f]).map(print).join(' • '));
  return {
    name,
    ms,
    steps,
    caps: r.caps,
    tested: statements.length,
    failures,
    counts,
    scores: score(input, registry, r),
    top,
  };
}
