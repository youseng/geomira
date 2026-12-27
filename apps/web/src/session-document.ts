import type { Document } from '@geomira/kernel/document';
import {
  validateHandout,
  type PortableDocument,
  type PortableHandout,
} from '@geomira/lang/portable';
import { checkReferences, revise, syncLayers } from './handout/reconcile';
import type { EditorState } from '@geomira/editor/state';
import type { Diagnostic } from '@geomira/lang/diagnostic';

export interface HandoutState {
  readonly handout?: PortableHandout | undefined;
  readonly handoutNotice?: string | undefined;
}

export interface Notice {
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

/** Reconcile layer choices on geometry edits, never across distinct documents. */
export function mergeSnapshot(old: Snapshot, patch: Partial<Snapshot>): Snapshot {
  const handout =
    old.handout && patch.state && patch.openCount === undefined
      ? syncLayers(old.handout, patch.state.doc, old.state.doc)
      : old.handout;
  return { ...old, handout, ...patch };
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
