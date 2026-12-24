/**
 * The tentative run of a tool over the selection (ADR-0064), shared by "select first, then the
 * tool" (selection-tool.ts) and the suggestions built from the selection (selection-build.ts,
 * ADR-0089), so a suggestion never disagrees with choosing the tool: the tool is chosen (its
 * number set first, when given), then each selected object is fed to it as a panel pick, in
 * selection order. Internal: no subpath of its own.
 *
 * Degenerate cases: a tool with no build of its own, or a pick refused → the reason; more
 * objects than the tool takes → "it takes a different number of objects"; a tool with a
 * repeated step whose steps are filled → it finishes (a refused finish keeps the picks, with
 * the reason as a notice).
 */
import { NO_REMOVAL } from '@geomira/kernel/derived-edit';
import type { EditResult } from './result';
import { applyEdit } from './edit';
import { toolInput } from './machine';
import type { EditorEnv, EditorState } from './state';
import type { UiEdit } from './ui-edit';
import type { OwnTool, ToolId } from './tool-state';
import { filledSteps, pendingPair, stepsOf } from './tool-steps';
import { activeTool } from './own-tool';

/** Choosing a tool: the command of the `own` tool comes with it. */
export function toolEdit(tool: ToolId, own: OwnTool | undefined): UiEdit {
  return own === undefined ? { kind: 'tool', tool } : { kind: 'tool', tool, own };
}

/** Fit is determined by the same sequential consumption as ordinary panel picks. */
export type Fit = 'exact' | 'partial';
type Fed = { readonly result: Extract<EditResult, { ok: true }>; readonly fit: Fit };

/** Run tentatively: refusing any pick discards all tentative edits/history. */
function feed(chosen: EditorState, ids: readonly number[], env: EditorEnv): Fed | string {
  const ui = activeTool(chosen);
  if (ui === undefined || ui.build.kind === 'none') return 'it takes a different number of objects';
  let r: Extract<EditResult, { ok: true }> = {
    ok: true,
    state: chosen,
    removed: NO_REMOVAL,
    added: [],
  };
  let complete = false;
  for (const id of ids) {
    if (complete) return 'it takes a different number of objects';
    const next = toolInput(r.state, { kind: 'object', id }, env);
    if (!next.ok) return next.reason;
    r = next;
    // Successful fixed-input builds reset their picks, including equivalent-object reuse.
    complete = r.state.toolState.picks.length === 0;
  }
  const ts = r.state.toolState;
  const { steps, rest } = stepsOf(ui, ts);
  if (rest !== undefined && filledSteps(ts) >= steps.length && pendingPair(ts) === undefined) {
    const finished = toolInput(r.state, { kind: 'finish' }, env);
    return {
      result: finished.ok ? finished : { ...r, notice: finished.reason },
      fit: 'exact',
    };
  }
  return { result: r, fit: complete ? 'exact' : 'partial' };
}

/**
 * The selection's picks for `tool` (with `value` in its field, when given), or why not
 * (undefined: the selection only starts the tool and `want` is exact).
 */
export function tryTool(
  state: EditorState,
  tool: ToolId,
  want: Fit,
  env: EditorEnv,
  value?: string,
  own?: OwnTool,
): EditResult | string | undefined {
  const picked = applyEdit(state, toolEdit(tool, own), env);
  if (!picked.ok) return picked.reason;
  const chosen =
    value === undefined ? picked : applyEdit(picked.state, { kind: 'toolValue', value }, env);
  if (!chosen.ok) return chosen.reason;
  const r = feed(chosen.state, state.selection, env);
  if (typeof r === 'string') return r;
  if (want === 'exact' && r.fit !== 'exact') return undefined;
  return r.result;
}
