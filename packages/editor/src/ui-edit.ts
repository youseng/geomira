/**
 * UI edits (SPEC §12: outside history): the selection, the hovered object, the viewport,
 * the active layer (where new objects are built), and the active tool. None changes the
 * document. Each refers only to what exists: unknown ids and layers are refused.
 */
import type { Viewport } from '@geomira/kernel/document';
import { assertNever } from '@geomira/num/assert';
import type { EditorState } from './state';
import { activeTool, ownDefinition, ownNumbers } from './own-tool';
import { idleTool, type OwnTool, type ToolId } from './tool-state';
import { TOOLS, toolUI } from './tools';
import { toolValue, typedKey } from './tool-steps';
import { done as ok, refuse, viewportProblem, type EditResult } from './result';

export type UiEdit =
  /** replace: the selection becomes `ids`; add: appended; toggle: each id in or out. */
  | {
      readonly kind: 'select';
      readonly ids: readonly number[];
      readonly mode: 'replace' | 'add' | 'toggle';
    }
  | { readonly kind: 'hover'; readonly id: number | null }
  | { readonly kind: 'viewport'; readonly viewport: Viewport }
  | { readonly kind: 'activeLayer'; readonly id: string }
  /**
   * Switches tools; the claim tool takes a claim kind. The new tool starts with no picks and,
   * when it asks for a number, the number last typed for it (else its initial text).
   */
  | {
      readonly kind: 'tool';
      readonly tool: ToolId;
      readonly claimKind?: string;
      readonly own?: OwnTool;
    }
  /** The text of the active tool's number (rotate's angle, …), by name for the own tool's; its picks stay. */
  | {
      readonly kind: 'toolValue';
      readonly value: string;
      readonly name?: string;
      readonly slot?: 0 | 1;
    }
  /**
   * A map tool builds the map alone (`f = reflect(l)`) or an object's image (ToolUI.map,
   * ToolState.mapOnly). The picks are cleared: the steps change.
   */
  | { readonly kind: 'toolMapOnly'; readonly on: boolean };

function selection(state: EditorState, ids: readonly number[], mode: 'replace' | 'add' | 'toggle') {
  const missing = ids.find((id) => !state.doc.objects.some((o) => o.id === id));
  if (missing !== undefined) return refuse(state, `there is no object #${String(missing)}`);
  const unique = [...new Set(ids)];
  switch (mode) {
    case 'replace':
      return ok({ ...state, selection: unique });
    case 'add':
      return ok({
        ...state,
        selection: [...state.selection, ...unique.filter((id) => !state.selection.includes(id))],
      });
    case 'toggle': {
      const kept = state.selection.filter((id) => !unique.includes(id));
      const added = unique.filter((id) => !state.selection.includes(id));
      return ok({ ...state, selection: [...kept, ...added] });
    }
    default:
      return assertNever(mode, 'selection mode');
  }
}

function ownNumber(state: EditorState, name: string, value: string): EditResult {
  const { own } = state.toolState;
  if (own === undefined || !ownNumbers(state).some((n) => n.name === name))
    return refuse(state, `the active tool takes no number ${name}`);
  const next = { ...own, numbers: { ...own.numbers, [name]: value } };
  return ok({ ...state, toolState: { ...state.toolState, own: next } });
}

/** The own tool with its command; a definition that is not there is refused. */
function ownChosen(state: EditorState, own: OwnTool | undefined): EditResult {
  if (own === undefined || ownDefinition(state.doc, own) === undefined)
    return refuse(state, 'this tool is gone');
  const { claimKind, typed } = state.toolState;
  return ok({ ...state, tool: 'own', toolState: idleTool(claimKind, '', typed, false, own) });
}

export function uiEdit(state: EditorState, e: UiEdit): EditResult {
  switch (e.kind) {
    case 'select':
      return selection(state, e.ids, e.mode);
    case 'hover':
      if (e.id !== null && !state.doc.objects.some((o) => o.id === e.id))
        return refuse(state, `there is no object #${String(e.id)}`);
      return ok({ ...state, hover: e.id });
    case 'viewport': {
      const p = viewportProblem(e.viewport);
      return p === undefined ? ok({ ...state, viewport: e.viewport }) : refuse(state, p);
    }
    case 'activeLayer':
      return state.doc.layers.some((l) => l.id === e.id)
        ? ok({ ...state, activeLayer: e.id })
        : refuse(state, `there is no layer "${e.id}"`);
    case 'tool': {
      if (e.tool === 'own') return ownChosen(state, e.own);
      if (!TOOLS.some((t) => t.id === e.tool)) return refuse(state, `there is no tool "${e.tool}"`);
      const kind = e.claimKind ?? state.toolState.claimKind;
      const typed = state.toolState.typed;
      const tool = toolUI(e.tool);
      const next = idleTool(kind, '', typed);
      const asks = tool === undefined ? undefined : toolValue(tool, next);
      const key = tool === undefined ? e.tool : typedKey(tool, next);
      const value = typed[key] ?? asks?.initial ?? '';
      // Building maps alone stays chosen while the user switches between map tools.
      const mapOnly = state.toolState.mapOnly === true && toolUI(e.tool)?.map === true;
      return ok({ ...state, tool: e.tool, toolState: idleTool(kind, value, typed, mapOnly) });
    }
    case 'toolValue': {
      if (e.name !== undefined) return ownNumber(state, e.name, e.value);
      const tool = activeTool(state);
      if (tool === undefined || toolValue(tool, state.toolState, e.slot) === undefined)
        return refuse(state, 'the active tool takes no number');
      const ts = state.toolState;
      const typed = { ...ts.typed, [typedKey(tool, ts, e.slot)]: e.value };
      const value = e.slot === 1 ? ts.value : e.value;
      return ok({ ...state, toolState: { ...ts, value, typed } });
    }
    case 'toolMapOnly': {
      if (activeTool(state)?.map !== true)
        return refuse(state, 'the active tool does not build a transformation');
      const t = state.toolState;
      return ok({ ...state, toolState: idleTool(t.claimKind, t.value, t.typed, e.on) });
    }
    default:
      return assertNever(e, 'UI edit');
  }
}
