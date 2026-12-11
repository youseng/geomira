/** The editable construction source omits the board's pen strokes and their attached comments. */
import type { Comment, Document } from '@geomira/kernel/document';
import { strokeProblem } from '@geomira/kernel/ink';
import { stable } from '@geomira/lang/canonical';
import { error } from '@geomira/lang/diagnostic';
import type { ParseResult } from '@geomira/lang/parse';

export function scriptDocument(doc: Document): Document {
  if (!doc.strokes?.length) return doc;
  const comments = doc.meta.comments?.filter((c) => c.anchor.kind !== 'stroke');
  return { ...doc, strokes: [], meta: comments ? { ...doc.meta, comments } : doc.meta };
}

/** Board ink edits and their undo/redo share the rest of the immutable document. */
export function onlyInkChanged(before: Document, after: Document): boolean {
  return (
    before.strokes !== after.strokes &&
    before.objects === after.objects &&
    before.layers === after.layers &&
    before.claims === after.claims &&
    before.assumptions === after.assumptions &&
    before.views === after.views &&
    before.viewport === after.viewport &&
    before.meta === after.meta &&
    before.nextId === after.nextId &&
    before.version === after.version
  );
}

/** Restore the live ink onto edited geometry. A pasted .geo can supply strokes too:
 * match identical occurrences once in board order and append only previously absent strokes.
 * New strokes are checked against the limits of the combined drawing before any edit commits. */
export function withScriptInk(current: Document, parsed: ParseResult): ParseResult {
  const existing = current.strokes;
  if (!existing?.length) return parsed;
  const doc = parsed.doc;
  const inkComments = new Map<number, Comment>();
  for (const c of current.meta.comments ?? [])
    if (c.anchor.kind === 'stroke') inkComments.set(c.anchor.index, c);
  let strokes = existing;
  if (doc.strokes?.length) {
    const available = new Map<string, number[]>();
    for (const [index, stroke] of existing.entries()) {
      const key = stable(stroke);
      const indices = available.get(key);
      if (indices) indices.push(index);
      else available.set(key, [index]);
    }
    const combined = [...existing];
    const targets = [];
    for (const stroke of doc.strokes) {
      const found = available.get(stable(stroke))?.shift();
      if (found !== undefined) targets.push(found);
      else {
        const problem = strokeProblem(stroke, combined);
        if (problem) {
          const d = error(
            { line: 1, column: 1, endColumn: 2 },
            problem,
            'Paste fewer strokes or use a new document.',
          );
          return { ...parsed, diagnostics: [...parsed.diagnostics, d] };
        }
        targets.push(combined.length);
        combined.push(stroke);
      }
    }
    for (const c of doc.meta.comments ?? []) {
      if (c.anchor.kind !== 'stroke') continue;
      const index = targets[c.anchor.index];
      if (index !== undefined) inkComments.set(index, { ...c, anchor: { kind: 'stroke', index } });
    }
    strokes = combined;
  }
  const meta = inkComments.size
    ? {
        ...doc.meta,
        comments: [
          ...(doc.meta.comments ?? []).filter((c) => c.anchor.kind !== 'stroke'),
          ...inkComments.values(),
        ],
      }
    : doc.meta;
  return { ...parsed, doc: { ...doc, strokes, meta } };
}
