/** An isolated solution and its intermediate condition track are the very same point. */
import type { Document } from '@geomira/kernel/document';
import type { Closure } from './closure';
import { chosenPath } from './condition-facts';
import { objectKey } from './terms';

/** No collapse of two user points, even if they happen to coincide in the drawing.
 * A defined, two-argument choose() returns the point supplied by its first argument. */
export function solutionPoints(doc: Document, c: Closure): Map<number, number> {
  const paths = new Set<number>();
  const chosen = new Map<number, number>();
  for (const { id, def } of doc.objects) {
    if (def.kind === 'call' && def.tool === 'condition_path') paths.add(id);
    const p = chosenPath(def);
    if (p !== undefined && paths.has(p) && c.points.same(objectKey(p), objectKey(id)))
      chosen.set(p, id);
  }
  return chosen;
}
