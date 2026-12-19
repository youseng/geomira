/** Scoring is outside discovery. No stored goal is passed to the job. */
import type { ClaimKindSpec } from '../../packages/claims/src/kind';
import type { ClaimKinds } from '../../packages/claims/src/kind-registry';
import { claimKey, type KeyArg } from '../../packages/claims/src/symmetry';
import { claimArgsOf, type Fact, type FoundFact } from '../../packages/discovery/src/types';
import { constructionKey } from '../../packages/kernel/src/construction-key';
import { objectKinds } from '../../packages/kernel/src/derived';
import type { Claim, Document } from '../../packages/kernel/src/document';
import type { Expr } from '../../packages/kernel/src/expr';
import type { Registry } from '../../packages/kernel/src/registry';
import { eq, formatRational, ONE } from '../../packages/num/src/rational';

export function exclusion(goal: Claim, kinds: ClaimKinds): string | undefined {
  const spec = kinds.get(goal.kind);
  if (spec === undefined) throw new Error(goal.kind);
  const hints = spec.finder;
  if (hints?.notSearched !== undefined) return hints.notSearched;
  const arity = hints?.arity ?? spec.params.length;
  if (arity !== goal.args.length) return `searched arity ${String(arity)}`;
  const lits = goal.args.flatMap((a) => (a.kind === 'lit' ? [a.value] : []));
  const options = hints?.literals ?? [[]];
  if (
    !options.some(
      (xs) =>
        xs.length === lits.length && xs.every((x, i) => lits[i] !== undefined && eq(x, lits[i])),
    )
  )
    return `searched literals ${options.map((xs) => xs.map(formatRational).join(',')).join(' / ')}`;
  return undefined;
}

function argumentsOf(doc: Document, registry: Registry) {
  const kinds = objectKinds(doc, registry);
  const defs = new Map(doc.objects.map((o) => [o.id, o.def]));
  return (arg: Expr): KeyArg => {
    if (arg.kind === 'lit') return { lit: arg.value };
    const def = arg.kind === 'ref' ? defs.get(arg.id) : arg;
    const key = def === undefined ? undefined : constructionKey(def, registry, kinds);
    if (key !== undefined) return { key: `def:${encodeURIComponent(key)}` };
    if (arg.kind === 'ref') return { key: `ref:${String(arg.id)}` };
    throw new Error('Inline free input cannot be matched structurally');
  };
}

/** Class links all start at the same node. Generate the relation between two other nodes. */
function* pairs(chain: readonly Fact[]): Generator<Expr[]> {
  const head = chain[0];
  if (head === undefined) return;
  const width = head.kind === 'length' ? 2 : 3;
  const skip = head.kind === 'dangle' ? 1 : 0;
  const rest = chain.map((f) => claimArgsOf(f).slice(skip + width, skip + 2 * width));
  for (const [i, a] of rest.entries()) {
    for (const b of rest.slice(i + 1)) {
      const pts = [...a, ...b];
      if (head.kind === 'length') yield [...pts, { kind: 'lit', value: ONE }];
      else if (head.kind === 'dangle') yield [{ kind: 'lit', value: ONE }, ...pts];
      else yield pts;
    }
  }
}

function same(spec: ClaimKindSpec, goal: KeyArg[], args: KeyArg[]): boolean {
  if (['collinear', 'concurrent', 'concyclic', 'conconic'].includes(spec.name)) {
    const remaining = [...args];
    return goal.every((a) => {
      const i = remaining.findIndex((b) => 'key' in a && 'key' in b && a.key === b.key);
      if (i < 0) return false;
      remaining.splice(i, 1);
      return true;
    });
  }
  return claimKey(spec, goal) === claimKey(spec, args);
}

export function matcher(doc: Document, registry: Registry, kinds: ClaimKinds, goal: Claim) {
  const spec = kinds.get(goal.kind);
  if (spec === undefined) throw new Error(goal.kind);
  const key = argumentsOf(doc, registry);
  const target = goal.args.map(key);
  const matches = (f: Fact) => f.kind === goal.kind && same(spec, target, claimArgsOf(f).map(key));
  const unit = (f: Pick<FoundFact, keyof Fact | 'chain'>): boolean => {
    if (matches(f)) return true;
    if (f.kind !== goal.kind || f.chain === undefined) return false;
    if (f.chain.some(matches)) return true;
    for (const args of pairs(f.chain)) if (same(spec, target, args.map(key))) return true;
    return false;
  };
  return { matches, unit };
}
