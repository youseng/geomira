/** ADR-0106. An event can outlive its render. Recheck the run and proposed action at dispatch. */
import type { BranchFixResult, Fix } from '@geomira/discovery/branch-fix';
import { hiddenAt, type InspectedFact } from '@geomira/discovery/inspect';
import type { HuntResult, Position } from '@geomira/discovery/hunt';
import { claimArgsOf, type Fact, type FindResult, type FoundFact } from '@geomira/discovery/types';
import { branchFixEdit, factEdit } from '@geomira/editor/discovery';
import type { Document } from '@geomira/kernel/document';
import { exprEquals } from '@geomira/kernel/expr';
import { withDraftDefinitions } from './discovery-identity';
import type { DiscoveryRuns, DoneRun } from './discovery-runs';
import type { EditorStore } from './store';
import type { Regime } from './test-runs';

interface Context<R> {
  readonly store: EditorStore;
  readonly discovery: DiscoveryRuns;
  readonly run: DoneRun<R>;
}

export function hasFact(doc: Pick<Document, 'claims'>, fact: FoundFact): boolean {
  return (fact.chain ?? [fact]).every((link) => hasClaim(doc, link));
}

function hasClaim(doc: Pick<Document, 'claims'>, f: Fact): boolean {
  const args = claimArgsOf(f);
  return doc.claims.some(
    (c) =>
      c.kind === f.kind &&
      c.args.length === args.length &&
      c.args.every((a, i) => {
        const b = args[i];
        return b !== undefined && exprEquals(a, b);
      }),
  );
}

/** A failed local check or an undefined drawing cannot be offered as a finding. */
export function reportable(result: FindResult, fact: FoundFact): boolean {
  const v = fact.verdict;
  return (
    v.n === result.budget.n &&
    v.kind === 'holds' &&
    v.regime === 'local' &&
    v.current?.value === 'true'
  );
}

/** Only an inspection of this very entry can add its checked statement (ADR-0114). */
function member(result: FindResult, fact: FoundFact | InspectedFact): boolean {
  if (!('inspection' in fact)) return result.facts.includes(fact);
  const { inspection } = fact;
  const { source } = inspection;
  return (
    hiddenAt(result, inspection) === source &&
    fact.kind === source.kind &&
    fact.key === source.key &&
    fact.args === source.args &&
    fact.expressions === source.expressions &&
    fact.chain === undefined
  );
}

/** A class is one undoable batch. */
export function addFact(
  { store, discovery, run }: Context<FindResult>,
  fact: FoundFact | InspectedFact,
): void {
  const doc = store.current().doc;
  if (!discovery.fresh(run, doc) || !reportable(run.result, fact) || !member(run.result, fact))
    return;
  if (fact.chain) {
    const missing = fact.chain.filter((link) => !hasClaim(doc, link));
    if (missing.length) store.apply(factEdit({ ...fact, chain: missing }));
  } else if (!hasClaim(doc, fact)) store.apply(factEdit(fact));
}

export function viewPosition(
  { store, discovery, run }: Context<HuntResult>,
  position: Position,
): void {
  const index = run.result.positions.indexOf(position);
  if (index < 0 || !discovery.fresh(run, store.current().doc)) return;
  discovery.setView({
    source: run.request,
    doc: position.doc,
    label: `special position ${String(index + 1)}`,
    objects: position.target.objects,
  });
}

/** The save before switching figures can be asynchronous. Check again after it completes. */
export function openPosition(
  { store, discovery, run }: Context<HuntResult>,
  position: Position,
): void {
  if (!run.result.positions.includes(position) || !discovery.fresh(run, store.current().doc))
    return;
  store.beforeBrowse(() => {
    const doc = store.current().doc;
    if (!discovery.fresh(run, doc)) return;
    if (store.textDraft.unappliedText() !== null) {
      store.setNotice({
        tone: 'info',
        text: 'Finish the current text edit before switching documents.',
      });
      return;
    }
    store.open(store.document(withDraftDefinitions(doc, position.doc)), 'new');
  });
}

interface FixContext extends Context<BranchFixResult> {
  readonly regime: Regime;
  readonly claim: number;
}

function currentFix({ store, discovery, run, claim, regime }: FixContext, fix: Fix): boolean {
  return (
    run.request.kind === 'branchFix' &&
    run.request.claim === claim &&
    discovery.fresh(run, store.current().doc, regime) &&
    run.result.fixes.includes(fix)
  );
}

export function previewFix(props: FixContext, fix: Fix): void {
  if (!currentFix(props, fix)) return;
  props.discovery.setView({
    source: props.run.request,
    doc: fix.doc,
    label: `branch fix ${String(props.run.result.fixes.indexOf(fix) + 1)}`,
    objects: fix.moves.length > 0 ? fix.moves : fix.edits.map((e) => e.id),
  });
}

export function applyFix(props: FixContext, fix: Fix): void {
  if (fix.repeats.length > 0 || !currentFix(props, fix)) return;
  props.discovery.setView(null);
  props.store.apply(branchFixEdit(fix));
}
