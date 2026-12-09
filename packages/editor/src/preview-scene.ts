/**
 * Values drawn as a preview scene of their own (world primitives, no labels), for the canvas to
 * draw over the figure: the active tool's rubber band (preview.ts, ADR-0024) and what a
 * suggestion would build from the selection (selection-build.ts, ADR-0089). Internal: no
 * subpath of its own.
 *
 * Degenerate cases: no value of a drawn kind (point, line, circle, polygon) → null.
 */
import { emptyDocument, MAIN_LAYER_ID, type DocObject } from '@geomira/kernel/document';
import { lit, type Expr } from '@geomira/kernel/expr';
import type { Value } from '@geomira/kernel/value';
import { fromInteger } from '@geomira/num/rational';
import { buildScene } from '@geomira/scene/build';
import type { Scene } from '@geomira/scene/types';

/** The definition of a preview object (unused: its value is given). */
const PLACEHOLDER: Expr = lit(fromInteger(0));

/** The kinds a preview draws. */
const DRAWN: readonly string[] = Object.freeze(['point', 'line', 'circle', 'polygon']);

/** The scene of `values`' drawn kinds, or null when none is drawn. */
export function valuesScene(values: readonly Value<number>[]): Scene | null {
  const drawn = values.filter((v) => DRAWN.includes(v.kind));
  if (drawn.length === 0) return null;
  const objects: DocObject[] = drawn.map((_, i) => ({
    id: i + 1,
    name: `preview${String(i)}`,
    def: PLACEHOLDER,
    style: { label: '' },
    layers: [MAIN_LAYER_ID],
  }));
  const doc = { ...emptyDocument(), objects, nextId: objects.length + 1 };
  return buildScene(doc, new Map(drawn.map((v, i) => [i + 1, v])));
}
