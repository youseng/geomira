import type { Recipe } from '@geomira/editor/tool-search';
import type { Document } from '@geomira/kernel/document';
import {
  validateHandout,
  type PortableDocument,
  type PortableHandout,
} from '@geomira/lang/portable';
import { checkReferences, revise, syncLayers } from './handout/reconcile';
import type { EditResult } from '@geomira/editor/edit';
import type { EditorState } from '@geomira/editor/state';
import type { Diagnostic } from '@geomira/lang/diagnostic';

export interface HandoutState {
  readonly handout?: PortableHandout | undefined;
  readonly handoutNotice?: string | undefined;
}

/** Only an instruction, never an edit. IDs follow renames and previous steps survive undo. */
export interface RecipeRun {
  readonly recipe: Recipe;
  readonly outputs: readonly number[];
}

export interface Notice {
  readonly recipeRun?: RecipeRun;
  readonly tone: 'refusal' | 'info' | 'error';
  readonly text: string;
  readonly diagnostics?: readonly Diagnostic[];
  /** A partial recovery keeps its original available for a private download. */
  readonly originalText?: string;
  /** Answered like a refusal by the next document edit or tool action (ADR-0029). */
  readonly transient?: boolean;
  /** Stays until closed, whatever its tone: a recipe's steps, a persistent refusal (ADR-0091). */
  readonly sticky?: boolean;
}

export interface Snapshot extends HandoutState {
  readonly state: EditorState;
  readonly notice: Notice | null;
  /** Increases whenever a document is opened. */
  readonly openCount: number;
  readonly writeUp: string;
  readonly writeUpRevision: number;
  /**
   * Increases whenever the view is to fit the figure: a document opened, or a sample figure
   * of a verdict shown (ADR-0028).
   */
  readonly fits: number;
}

function sameLayers(a: string[], b: string[] | undefined): boolean {
  if (!b || a.length !== b.length) return false;
  if (a === b) return true;
  const names = new Set(b);
  return a.every((name) => names.has(name));
}

/** Undo and Redo restore the exact immutable layer array. Remember only the layer
 * names each diagram selected on that array. A fresh layer can reuse a name and an
 * id, but never the old array. Nothing is added to the drawing or its Undo log. */
export class HandoutLayers {
  private readonly choices = new Map<number, WeakMap<Document['layers'], string[]>>();

  merge(old: Snapshot, patch: Partial<Snapshot>): Snapshot {
    if (patch.openCount !== undefined) this.choices.clear();
    else if (!patch.state && 'handout' in patch) this.edited(old.handout, patch.handout);
    return { ...old, ...patch };
  }

  /** A deliberate layer change wins for that diagram. Captions, writing and moves
   * do not sever the link. Removal invalidates a section id before it can be reused. */
  private edited(old?: PortableHandout, next?: PortableHandout) {
    if (!old || !next) {
      this.choices.clear();
      return;
    }
    if (!this.choices.size || old === next) return;
    const masks = new Map<number, string[]>();
    for (const s of next.sections) if (s.kind === 'diagram') masks.set(s.id, s.layers);
    for (const s of old.sections)
      if (s.kind === 'diagram' && !sameLayers(s.layers, masks.get(s.id))) this.choices.delete(s.id);
  }

  private reconcile(layout: PortableHandout, before: Document, after: Document) {
    const synced = syncLayers(layout, after, before);
    const sections = synced.sections.map((s, i) => {
      const prior = layout.sections[i];
      if (s.kind !== 'diagram' || prior?.kind !== 'diagram') return s;
      let diagram = this.choices.get(s.id);
      if (!diagram) {
        diagram = new WeakMap<Document['layers'], string[]>();
        this.choices.set(s.id, diagram);
      }
      diagram.set(before.layers, prior.layers);
      const layers = diagram.get(after.layers);
      if (!layers || sameLayers(s.layers, layers)) return s;
      return { ...s, layers };
    });
    const restored = sections.some((section, i) => section !== synced.sections[i]);
    return restored ? { ...synced, sections } : synced;
  }

  /** Check the portable budget before committing an edit. Restoring a layer
   * after a large text edit can otherwise silently discard the whole layout. */
  plan(
    old: Snapshot,
    result: EditResult,
  ): { result: EditResult; handout: PortableHandout | undefined } {
    const { handout, state } = old;
    if (!handout || !result.ok || state.doc.layers === result.state.doc.layers)
      return { result, handout };
    const next = this.reconcile(handout, state.doc, result.state.doc);
    if (next === handout || validateHandout(next)) return { result, handout: next };
    const reason =
      'This layer change would exceed the saved handout limits. Shorten the layer name or trim the handout and try again.';
    return { result: { ok: false, state, reason }, handout };
  }
}

export function portable(
  geometry: Document,
  snap: Pick<Snapshot, 'writeUp' | 'handout'>,
): PortableDocument {
  const { writeUp, handout } = snap;
  if (handout) return { ...geometry, writeUp, handout: syncLayers(handout, geometry) };
  return writeUp ? { ...geometry, writeUp } : geometry;
}

const invalid =
  'The saved handout layout is invalid. The figure and write-up are available with the default layout.';

/** Keep private portable fields completely outside the geometry and its Undo log. */
export function unpack(doc: PortableDocument) {
  const { writeUp, handout, handoutIssue, ...geometry } = doc;
  const source = writeUp ?? '';
  const drawing = writeUp === undefined && !handout && !handoutIssue ? doc : geometry;
  const clean = handout && validateHandout(handout);
  const layout = clean && checkReferences(clean, source) ? syncLayers(clean, drawing) : undefined;
  return {
    geometry: drawing,
    writeUp: source,
    handout: layout,
    handoutNotice: handoutIssue || (handout && !layout ? invalid : ''),
  };
}

export function writingChange(snap: Snapshot, source: string): HandoutState {
  if (!snap.handout) return {};
  try {
    const { handout, notice } = revise(snap.handout, snap.writeUp, source);
    const checked = validateHandout(handout);
    if (checked && checkReferences(checked, source))
      return { handout: checked, handoutNotice: notice || snap.handoutNotice };
  } catch {
    // Formatting a secondary layout must never prevent saving the Markdown.
  }
  return {
    handout: undefined,
    handoutNotice:
      'This write-up exceeds the saved layout limits. The handout will use its default layout.',
  };
}
