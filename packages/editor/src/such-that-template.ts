/**
 * The "Point with condition" button (ADR-0087): it writes the start of a `such that`
 * statement into the command bar, so the GUI and the text share one code path (the command
 * runs the statement). The stem is the first of P, Q, R, … whose numbered names are free too
 * (P_1 … P_4 are the most slots a statement creates); the object is the selected line,
 * segment, ray, circle or arc when exactly one is selected.
 */
import type { Document } from '@geomira/kernel/document';
import { nameProblem } from '@geomira/kernel/names';
import { freshName } from './names';
import type { EditorState } from './state';

const STEMS = 'PQRSTXYZUVW';
const SLOTS = 4;

function taken(doc: Document): ReadonlySet<string> {
  return new Set([
    ...doc.objects.map((o) => o.name),
    ...doc.claims.flatMap((c) => (c.name === undefined ? [] : [c.name])),
    ...doc.layers.map((l) => l.name),
  ]);
}

/** The unknown's name for a new statement in `doc`. */
export function conditionStem(doc: Document): string {
  const used = taken(doc);
  const free = (n: string) => !used.has(n) && nameProblem(n) === undefined;
  for (const s of STEMS) {
    const all = [s, ...Array.from({ length: SLOTS }, (_, i) => `${s}_${String(i + 1)}`)];
    if (all.every(free)) return s;
  }
  return freshName(doc, 'point');
}

/** The selected object the point must lie on, when exactly one line or circle is selected. */
function selectedCarrier(state: EditorState): string | undefined {
  if (state.selection.length !== 1) return undefined;
  const id = state.selection[0];
  const v = id === undefined ? undefined : state.values.values.get(id);
  if (v?.kind !== 'line' && v?.kind !== 'circle') return undefined;
  return state.doc.objects.find((o) => o.id === id)?.name;
}

/**
 * The command text to start with and where the cursor goes: after "on " when no object is
 * selected (the user types it), else at the end (the user types the condition).
 */
export function conditionTemplate(state: EditorState): { text: string; cursor: number } {
  const stem = conditionStem(state.doc);
  const carrier = selectedCarrier(state);
  if (carrier !== undefined) {
    const text = `${stem} on ${carrier} such that `;
    return { text, cursor: text.length };
  }
  const head = `${stem} on `;
  return { text: `${head} such that `, cursor: head.length };
}
