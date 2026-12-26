/**
 * The edits of the document (each one history entry, edit.ts) and the check that the text
 * format can hold what one writes (checks.ts).
 */
import type { DocEdit } from '@geomira/kernel/doc-edit';
import type { Document, Viewport } from '@geomira/kernel/document';
import type { Expr } from '@geomira/kernel/expr';
import type { InkStroke } from '@geomira/kernel/ink';
import type { Registry } from '@geomira/kernel/registry';
import { assertNever } from '@geomira/num/assert';
import type { NewAssumption, NewClaim } from './claim-edit';
import { definitionProblem, styleProblem } from './checks';
import type { ReplaceText } from './text-edit';

/** Edits of the document (each one history entry). */
export type DocumentEdit =
  | DocEdit
  | { readonly kind: 'addStroke'; readonly stroke: InkStroke }
  | { readonly kind: 'addClaim'; readonly claim: NewClaim }
  | { readonly kind: 'removeClaim'; readonly id: number }
  | { readonly kind: 'renameClaim'; readonly id: number; readonly name?: string }
  | { readonly kind: 'addAssumption'; readonly assumption: NewAssumption }
  | { readonly kind: 'removeAssumption'; readonly id: number }
  | ReplaceText
  | { readonly kind: 'docViewport'; readonly viewport: Viewport | null };

/** Why the text format could not hold what `e` writes (checks.ts), or undefined. */
export function textProblem(
  doc: Document,
  e: DocumentEdit,
  registry: Registry,
): string | undefined {
  const defs = (xs: readonly Expr[]) =>
    xs.map((x) => definitionProblem(doc, x, registry)).find((p) => p !== undefined);
  switch (e.kind) {
    case 'add':
      return defs([e.object.def]) ?? styleProblem(e.object.style ?? {});
    case 'redefine':
      return defs([e.def]);
    case 'style':
      return styleProblem(e.style);
    case 'addClaim':
      return defs(e.claim.args);
    case 'addAssumption':
      return defs(e.assumption.args);
    case 'remove':
    case 'rename':
    case 'setLayers':
    case 'move':
    case 'addLayer':
    case 'updateLayer':
    case 'removeLayer':
    case 'addDerivedLayer':
    case 'updateRule':
    case 'removeRule':
    case 'updateView':
    case 'moveView':
    case 'duplicateView':
    case 'addView':
    case 'applyView':
    case 'removeView':
    case 'renameView':
    case 'setCommand':
    case 'removeCommand':
    case 'expandCommand':
    case 'removeClaim':
    case 'renameClaim':
    case 'removeAssumption':
    case 'replaceText':
    case 'addStroke':
    case 'docViewport':
      // Nothing written that the text could refuse (a whole text goes through the parser).
      return undefined;
    default:
      return assertNever(e, 'document edit');
  }
}
