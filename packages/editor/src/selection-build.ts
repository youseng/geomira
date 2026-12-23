/**
 * Build from the selection (ADR-0089). The selection bar offers every tool that takes the Move
 * tool's selection EXACTLY and builds something new and defined at once: three points give the
 * centers, the triangle's circles and its bisectors; two circles their radical axis, common
 * tangents and centers of similitude. Building one keeps the Move tool and the selection, so
 * several can be built in turn (O, then H, then the nine-point circle from A, B, C), each one
 * edit and one undo. A hovered suggestion draws what it would build as a preview.
 *
 * Each runs the same tentative feed as choosing the tool with the selection
 * (selection-feed.ts, ADR-0064), so a suggestion builds exactly what the tool would.
 *
 * Degenerate cases: another tool active or nothing selected → no suggestions, and building
 * is refused; a tool that asks for a number (rotate's angle, a Kimberling index), types text,
 * or builds with no picks → never suggested (the selection does not say its number); a
 * selection that only starts a tool, or that a tool refuses → not suggested; a build that only
 * reuses an existing object (ADR-0029) or whose new object is Undefined → not suggested;
 * the preview of a suggestion that builds nothing drawn (a number, a map) → null.
 */
import type { Value } from '@geomira/kernel/value';
import type { Scene } from '@geomira/scene/types';
import { applyEdit } from './edit';
import { valuesScene } from './preview-scene';
import { refuse, type EditResult } from './result';
import { tryTool } from './selection-feed';
import type { EditorEnv, EditorState } from './state';
import type { ToolId } from './tool-state';
import type { ToolUI } from './tool-ui';
import { toolUI } from './tools';

/** A tool that builds from the selection, and the names of what it would build. */
export interface Suggestion {
  readonly tool: ToolId;
  readonly names: readonly string[];
}

/** Tools never suggested: they take no selection, ask for text, or build with no picks. */
const NEVER: readonly ToolId[] = Object.freeze([
  'move',
  'point',
  'glider',
  'draw',
  'condition_point',
  'text',
  'text_box',
  'claim',
  'line_at_infinity',
]);

/** Whether the tool might take `n` objects at once (the cheap test before running it). */
function mayTake(tool: ToolUI, n: number): boolean {
  if (NEVER.includes(tool.id) || tool.value !== undefined) return false;
  const k = tool.steps.length;
  if (tool.rest !== undefined) return n >= k;
  return n === k || (tool.map === true && n === k - 1);
}

type Built = Extract<EditResult, { ok: true }>;

/** The tentative build of `tool` from the selection, or undefined when it is not offered. */
function tentative(state: EditorState, tool: ToolUI, env: EditorEnv): Built | undefined {
  if (state.tool !== 'move' || !mayTake(tool, state.selection.length)) return undefined;
  const r = tryTool(state, tool.id, 'exact', env);
  return typeof r === 'object' && r.ok && r.state.tool === tool.id ? r : undefined;
}

/** The objects a build added, with their values. */
function added(before: EditorState, after: EditorState) {
  const old = new Set(before.doc.objects.map((o) => o.id));
  return after.doc.objects
    .filter((o) => !old.has(o.id))
    .map((o) => ({ name: o.name, value: after.values.values.get(o.id) }));
}

/** What a build offers: something new, and nothing Undefined. */
function offered(state: EditorState, r: Built) {
  const made = added(state, r.state);
  const ok =
    made.length > 0 && made.every((m) => m.value !== undefined && m.value.kind !== 'undefined');
  return ok ? made : undefined;
}

/** The tools among `tools` (in their order) that build from the selection at once. */
export function selectionSuggestions(
  state: EditorState,
  tools: readonly ToolUI[],
  env: EditorEnv,
): Suggestion[] {
  if (state.tool !== 'move' || state.selection.length === 0) return [];
  return tools.flatMap((tool) => {
    const r = tentative(state, tool, env);
    const made = r === undefined ? undefined : offered(state, r);
    return made === undefined ? [] : [{ tool: tool.id, names: made.map((m) => m.name) }];
  });
}

/**
 * The tools among `tools` that take the selection as their first picks and then wait for more
 * (ADR-0275: "Use in…" in the selection bar): a point starts a line, a line starts an
 * intersection. A tool that would finish at once is selectionSuggestions' instead.
 */
export function selectionStarts(
  state: EditorState,
  tools: readonly ToolUI[],
  env: EditorEnv,
): ToolId[] {
  const n = state.selection.length;
  if (state.tool !== 'move' || n === 0) return [];
  return tools
    .filter((t) => !NEVER.includes(t.id) && t.steps.length > n)
    .filter((t) => {
      const r = tryTool(state, t.id, 'partial', env);
      if (typeof r !== 'object' || !r.ok) return false;
      return r.state.tool === t.id && r.state.toolState.picks.length === n;
    })
    .map((t) => t.id);
}

/**
 * Builds `tool` from the selection and returns to the Move tool with the same selection (see
 * the module comment); refused, with the reason, when the selection is not all it takes.
 */
export function buildFromSelection(state: EditorState, tool: ToolId, env: EditorEnv): EditResult {
  const ui = toolUI(tool);
  if (state.tool !== 'move' || state.selection.length === 0)
    return refuse(state, 'select objects with the Move tool first');
  const r = ui === undefined ? undefined : tentative(state, ui, env);
  if (r === undefined || offered(state, r) === undefined)
    return refuse(state, `${ui?.label ?? tool} does not build from this selection`);
  const back = applyEdit(r.state, { kind: 'tool', tool: 'move' }, env);
  if (!back.ok) return refuse(state, back.reason);
  const kept = applyEdit(
    back.state,
    { kind: 'select', ids: state.selection, mode: 'replace' },
    env,
  );
  return { ...r, state: kept.ok ? kept.state : back.state };
}

/** What `tool` would build from the selection, as a preview scene (null: nothing drawn). */
export function selectionPreview(state: EditorState, tool: ToolId, env: EditorEnv): Scene | null {
  const ui = toolUI(tool);
  const r = ui === undefined ? undefined : tentative(state, ui, env);
  const made = r === undefined ? undefined : offered(state, r);
  if (made === undefined) return null;
  return valuesScene(
    made.flatMap((m): Value<number>[] => (m.value === undefined ? [] : [m.value])),
  );
}
