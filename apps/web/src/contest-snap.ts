import { isFreePoint } from '@geomira/editor/drag';
import { applyEdit, type DocumentEdit } from '@geomira/editor/edit';
import { checkMove } from '@geomira/editor/move-such-that';
import { refuse, type EditResult } from '@geomira/editor/result';
import type { EditorEnv, EditorState } from '@geomira/editor/state';
import { findObject, findObjectByName, type Document } from '@geomira/kernel/document';
import { exprEquals, type Expr } from '@geomira/kernel/expr';
import { printExpr } from '@geomira/lang/print-expr';
import { placementIssue } from './contest-placement';

function names(doc: Document) {
  return (id: number) => findObject(doc, id)?.name;
}

// Transfer only coordinates or literal glider parameters. A saved copy can
// number its objects differently. Always retain the live carrier and ids.
function position(doc: Document, def: Expr, from: Document, old: Expr): Expr | undefined {
  if (isFreePoint(def) && isFreePoint(old)) return old;
  if (def.kind !== 'call' || old.kind !== 'call' || def.tool !== 'on' || old.tool !== 'on') return;
  const [carrier, ...params] = def.args;
  const [prior, ...saved] = old.args;
  if (
    carrier &&
    prior &&
    params.length === saved.length &&
    params.every((p) => p.kind === 'lit') &&
    saved.every((p) => p.kind === 'lit') &&
    printExpr(carrier, names(doc)) === printExpr(prior, names(from))
  )
    return { ...def, args: [carrier, ...saved] };
  return undefined;
}

function changes(doc: Document, dependencies: ReadonlySet<number>, from: Document) {
  const edits: DocumentEdit[] = [];
  for (const o of doc.objects) {
    if (!dependencies.has(o.id) || o.managedBy !== undefined) continue;
    const prior = findObjectByName(from, o.name);
    if (!prior || prior.managedBy !== undefined || prior.def === o.def) continue;
    const def = position(doc, o.def, from, prior.def);
    if (def && !exprEquals(def, o.def)) edits.push({ kind: 'redefine', id: o.id, def });
  }
  return edits;
}

/** Try earlier inputs in order, then the archive's exact inputs after a
 * reopen. Accept one ordinary batch only after rechecking all placements
 * against the rebuilt diagram. No verdict participates in the choice. */
export function snapBack(state: EditorState, env: EditorEnv): EditResult {
  if (state.drag) return refuse(state, 'Finish the drag before snapping back.');
  const issue = placementIssue(state.doc, env.registry, state.values);
  if (!issue) return refuse(state, 'The figure has no broken placement conditions.');
  if (!issue.dependencies.size) return refuse(state, issue.detail);
  const { placement, dependencies } = issue;
  let reason = 'Cannot restore the conditions. Check the construction in Text.';
  for (let i = state.history.past.length - 1; i >= -1; i--) {
    const source = state.history.past[i]?.before ?? placement.original;
    const edits = changes(state.doc, dependencies, source);
    if (!edits.length) continue;
    const result = applyEdit(state, { kind: 'batch', label: 'Snap back', edits }, env);
    if (!result.ok) {
      reason = result.reason;
      continue;
    }
    const check = checkMove(result.state, env, placement.lines);
    if (check.failed?.length === 0) return result;
  }
  return refuse(state, reason);
}
