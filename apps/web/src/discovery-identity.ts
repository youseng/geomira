/** ADR-0106. Discovery depends on the construction and every statement in the figure. */
import { exprAt, replaceAt } from '@geomira/claims/expr-path';
import { DEFAULT_HUNT_BUDGET, type Position } from '@geomira/discovery/hunt';
import type { DiscoveryJob, DiscoveryOutcome } from '@geomira/discovery/job';
import { DEFAULT_FIND_BUDGET } from '@geomira/discovery/types';
import { findObject, type Claim, type Document, type DocObject } from '@geomira/kernel/document';
import { exprEquals } from '@geomira/kernel/expr';
import { assertNever } from '@geomira/num/assert';

/** Each immutable array can be shared independently of the others. */
function sameList<T>(a: readonly T[], b: readonly T[], equal: (x: T, y: T) => boolean): boolean {
  return (
    a === b ||
    (a.length === b.length &&
      a.every((x, i) => {
        const y = b[i];
        return y !== undefined && (x === y || equal(x, y));
      }))
  );
}

/** Assumptions have the same shape as unnamed claims. Undo can reuse an id. */
function sameStatement(a: Claim, b: Claim): boolean {
  return (
    a.id === b.id && a.name === b.name && a.kind === b.kind && sameList(a.args, b.args, exprEquals)
  );
}

export function sameFigure(a: Document, b: Document): boolean {
  return (
    a === b ||
    (a.version === b.version &&
      sameList(a.claims, b.claims, sameStatement) &&
      sameList(a.assumptions, b.assumptions, sameStatement) &&
      sameList(
        a.objects,
        b.objects,
        (x, y) =>
          x.id === y.id &&
          x.name === y.name &&
          x.managedBy === y.managedBy &&
          (x.def === y.def || exprEquals(x.def, y.def)),
      ))
  );
}

/**
 * A position or branch fix changes definitions only. Keep the current figure's styles,
 * layers, annotations and other presentation edits made since the search started.
 * Call only after checking the result's source against the live figure.
 */
export function withDraftDefinitions(current: Document, draft: Document): Document {
  const objects = current.objects.map((object, i) => {
    const replacement = draft.objects[i];
    if (replacement?.id !== object.id) throw new Error('mismatched discovery draft');
    return exprEquals(replacement.def, object.def) ? object : { ...object, def: replacement.def };
  });
  return { ...current, objects };
}

/** Replaying the proposed edits on the request must give the draft, including its statements. */
function matchesDraft(
  source: Document,
  draft: Document,
  edits: readonly Pick<DocObject, 'id' | 'def'>[],
): boolean {
  const changes = new Map(edits.map(({ id, def }) => [id, def]));
  if (changes.size !== edits.length) return false;
  const objects = source.objects.map((o) => {
    const def = changes.get(o.id);
    if (def === undefined) return o;
    changes.delete(o.id);
    return { ...o, def };
  });
  return changes.size === 0 && sameFigure({ ...source, objects }, draft);
}

/** A position changes literal arguments at a single input path (ADR-0035 decision 13). */
function matchesPosition(source: Document, p: Position): boolean {
  const base = findObject(source, p.object);
  const moved = findObject(p.doc, p.object);
  if (!base || !moved) return false;
  const input = exprAt(base.def, p.path);
  const output = exprAt(moved.def, p.path);
  if (input?.kind !== 'call' || output?.kind !== 'call') return false;
  const args = input.args.map((arg, i) => {
    const next = output.args[i];
    return arg.kind === 'lit' && next?.kind === 'lit' ? next : arg;
  });
  const def = replaceAt(base.def, p.path, () => ({ ...input, args }));
  return matchesDraft(source, p.doc, [{ id: p.object, def }]);
}

/** The engine reports the effective budget, including defaults for omitted options. */
function sameBudget<T extends object>(a: T, b: T): boolean {
  for (const key in a) if (a[key] !== b[key]) return false;
  for (const key in b) if (a[key] !== b[key]) return false;
  return true;
}

/** Check the fields the worker echoes, in addition to the individual request token. */
export function matchesRequest(job: DiscoveryJob, r: DiscoveryOutcome): boolean {
  switch (r.kind) {
    case 'invalid':
    case 'cancelled':
      return true;
    case 'found':
      return (
        job.kind === 'find' &&
        job.seed === r.seed &&
        sameBudget({ ...DEFAULT_FIND_BUDGET, ...job.budget }, r.budget)
      );
    case 'positions':
      return (
        job.kind === 'hunt' &&
        job.seed === r.seed &&
        sameBudget({ ...DEFAULT_HUNT_BUDGET, ...job.budget }, r.budget) &&
        r.positions.every((p) => matchesPosition(job.doc, p))
      );
    case 'fixes':
      return (
        job.kind === 'branchFix' &&
        job.seed === r.seed &&
        job.regime === r.regime &&
        r.fixes.every(
          (f) =>
            f.verdict.regime === job.regime &&
            f.verdict.n === job.n &&
            matchesDraft(job.doc, f.doc, f.edits),
        )
      );
    default:
      return assertNever(r, 'discovery result');
  }
}

/** A figure can run one job per slot, with a separate branch fix per claim. */
export type Slot = 'find' | 'hunt' | `fix:${string}`;

export function slotOf(job: DiscoveryJob): Slot {
  switch (job.kind) {
    case 'find':
    case 'hunt':
      return job.kind;
    case 'branchFix':
      return fixSlot(job.claim);
    default:
      return assertNever(job, 'discovery job');
  }
}

export function fixSlot(claim: number): Slot {
  return `fix:${String(claim)}`;
}

export function claimOf(slot: `fix:${string}`): number {
  return Number(slot.slice(4));
}
