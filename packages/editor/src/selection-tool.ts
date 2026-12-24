/**
 * Select first, then the tool (ADR-0064): when a tool is chosen while objects are selected,
 * the selection becomes the tool's picks, in the order the objects were selected, as if they
 * had been picked one by one in the Objects panel. So "select A, B, C, press Circumcenter"
 * builds the circumcenter, and "select a point and a circle, press Tangent" both tangents.
 *
 * When the selection does not fit the chosen tool at all (a pick refused, or more objects than
 * its steps), an alternative tool that takes it EXACTLY is used instead (TOOL_ALTERNATIVES:
 * three points pressed with Circle (center, point) build the circle through them); the tool
 * the user chose stays active afterwards. A selection the chosen tool can START with is its
 * own (two points with Circle (3 points) wait for the third).
 *
 * Only a selection made in the Move tool counts: a construction tool selects what it built, and
 * choosing the next tool after it must not take that object as a pick (build O, then choose
 * Incircle and click A, B, C).
 *
 * Degenerate cases: no selection, the Move tool chosen, or another tool active → the tool is
 * chosen as before. A selection
 * no tool takes (a pick refused, more objects than the tool's steps) → the tool is chosen with
 * no picks, the selection stays, and a notice says why; nothing is built. A selection that
 * fills only some steps → those picks are made and the tool waits for the rest (the selection
 * is cleared, the picks show it). A tool with a repeated step (polygon, a claim's list) takes
 * any number of objects from its step count on, and finishes.
 */
import type { EditResult } from './result';
import { applyEdit } from './edit';
import { build } from './machine-build';
import { toolEdit, tryTool } from './selection-feed';
import type { EditorEnv, EditorState } from './state';
import type { OwnTool, ToolId } from './tool-state';
import { instant } from './tool-steps';
import { activeTool } from './own-tool';
import { traceSelection } from './trace';

/**
 * Tools whose selection may go to another tool when it fits that one exactly and not this one.
 * Data, so the toolbar's help can say it.
 */
export const TOOL_ALTERNATIVES: Readonly<Partial<Record<ToolId, readonly ToolId[]>>> =
  Object.freeze({
    circle: ['circle3'],
    circle3: ['circle'],
  });

function names(state: EditorState): string {
  return state.selection
    .map((id) => state.doc.objects.find((o) => o.id === id)?.name ?? '?')
    .join(', ');
}

/** The tool edit, then its number when one is given (a refused number keeps the tool's own). */
function chosen(
  state: EditorState,
  tool: ToolId,
  env: EditorEnv,
  value?: string,
  own?: OwnTool,
): EditResult {
  const plain = applyEdit(state, toolEdit(tool, own), env);
  if (!plain.ok || value === undefined) return plain;
  const set = applyEdit(plain.state, { kind: 'toolValue', value }, env);
  return set.ok ? set : plain;
}

/**
 * Chooses `tool` (the UI edit) and gives it the selection as its picks (see the module
 * comment). `value`, when given, goes in the tool's field first (tool search's "X(8)",
 * ADR-0089). Never throws; the result's state has `tool` active.
 */
export function chooseTool(
  state: EditorState,
  tool: ToolId,
  env: EditorEnv,
  value?: string,
  own?: OwnTool,
): EditResult {
  const plain = chosen(state, tool, env, value, own);
  if (plain.ok && tool === 'trace' && state.tool === 'move') return traceSelection(plain.state);
  // A tool with no picks (the line at infinity, ADR-0086) builds as it is chosen.
  const ui = plain.ok ? activeTool(plain.state) : undefined;
  if (plain.ok && ui !== undefined && tool !== 'own' && instant(ui)) {
    const built = build(plain.state, ui, [], env);
    return built.ok ? built : { ...plain, notice: built.reason };
  }
  if (
    !plain.ok ||
    tool === 'move' ||
    tool === 'draw' ||
    tool === 'condition_point' ||
    tool === 'move_such_that' ||
    tool === 'trace' ||
    state.tool !== 'move' ||
    state.selection.length === 0
  )
    return plain;
  const fed = tryTool(state, tool, 'partial', env, value, own);
  if (typeof fed === 'object' && fed.ok) return withToolActive(fed, tool, env);
  for (const alt of TOOL_ALTERNATIVES[tool] ?? []) {
    const r = tryTool(state, alt, 'exact', env);
    if (typeof r === 'object' && r.ok && r.state.doc !== state.doc)
      return withToolActive(r, tool, env);
  }
  const label = ui?.label ?? tool;
  const why = typeof fed === 'string' ? fed : 'it takes a different number of objects';
  return { ...plain, notice: `the selection (${names(state)}) is not ${label}'s input: ${why}` };
}

/**
 * The result with `tool` active: after an alternative built, the chosen tool comes back with
 * no picks; picks waiting for more keep their tool. The selection is cleared when picks wait
 * (the picks show it); a build leaves what the builder selected.
 */
function withToolActive(r: Extract<EditResult, { ok: true }>, tool: ToolId, env: EditorEnv) {
  let state = r.state;
  if (state.tool !== tool) {
    const back = applyEdit(state, { kind: 'tool', tool }, env);
    if (back.ok) state = back.state;
  } else if (state.toolState.picks.length > 0) {
    const cleared = applyEdit(state, { kind: 'select', ids: [], mode: 'replace' }, env);
    if (cleared.ok) state = cleared.state;
  }
  return { ...r, state };
}
