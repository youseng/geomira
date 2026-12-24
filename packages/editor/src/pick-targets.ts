/**
 * Pick guidance (ADR-0089): while a construction tool waits for a line, a circle, a conic or a
 * polygon side, the objects that pick may take, for the canvas to ring, so a wrong tool shows
 * at once: nothing is ringed. Points are never ringed: a point step also takes a click on empty
 * canvas, and rings on every point would hide the figure. The same tables decide as the tool's
 * clicks and panel picks do (pick-kinds.ts).
 *
 * Degenerate cases: the Move tool, Draw, a point satisfying a condition, or no open step → none;
 * open steps that take only points or maps (not drawn) → none; open steps that take every line,
 * circle, conic and polygon of the figure → none (the rings would say nothing); an object
 * picked already → not ringed, unless the tool may pick it again.
 */
import { fits, HIT_KINDS } from './pick-kinds';
import type { EditorState } from './state';
import type { ToolId } from './tool-state';
import { mayRepeat, openSteps } from './tool-steps';
import { activeTool } from './own-tool';

/** The drawn kinds a ring can mark. */
const RINGED: readonly string[] = Object.freeze(['line', 'circle', 'conic', 'polygon']);

/** Tools that take no picks of this kind of guidance. */
const UNGUIDED: readonly ToolId[] = Object.freeze(['move', 'draw', 'condition_point']);

/** The ids of the objects the active tool's next pick may take (see the module comment). */
export function pickTargets(state: EditorState): ReadonlySet<number> {
  const tool = activeTool(state);
  if (tool === undefined || UNGUIDED.includes(tool.id)) return new Set();
  const ts = state.toolState;
  const picks = openSteps(tool, ts)
    .map((o) => o.step.pick)
    .filter((p) => p !== 'point' && p !== 'ppoint');
  if (picks.length === 0) return new Set();
  // A click on a polygon's side gives its segment to a step that takes lines (machine.ts).
  const sides = picks.some((p) => HIT_KINDS[p].includes('line'));
  const repeat = mayRepeat(tool, ts);
  const drawn = state.doc.objects.filter((o) => {
    const k = state.values.values.get(o.id)?.kind;
    return k !== undefined && RINGED.includes(k);
  });
  const open = drawn.filter((o) => repeat || !ts.picks.includes(o.id));
  const targets = open.filter((o) => {
    const v = state.values.values.get(o.id);
    return picks.some((p) => fits(v, p)) || (sides && v?.kind === 'polygon');
  });
  if (targets.length === 0 || targets.length === open.length) return new Set();
  return new Set(targets.map((o) => o.id));
}
