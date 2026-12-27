/**
 * The status line's text (SPEC §15, Geomdraw's hint line): what the active tool waits for,
 * from the tool's data. An order-free tool (ADR-0024) names every step still open, joined
 * by "and", with "in either order" while more than one is.
 */
import type { EditorState } from './state';
import { filledSteps, openSteps, pendingPair, stepsOf } from './tool-steps';
import { activeTool } from './own-tool';

/** Whether a tool with a rest step has its picks and may end now (ADR-0051: say so). */
function finishable(state: EditorState): boolean {
  const tool = activeTool(state);
  if (tool === undefined) return false;
  const ts = state.toolState;
  const { steps, rest } = stepsOf(tool, ts);
  return rest !== undefined && pendingPair(ts) === undefined && filledSteps(ts) >= steps.length;
}

export function toolPrompt(state: EditorState, compact = false): string {
  if (state.tool === 'trace') {
    const t = state.toolState.trace;
    if (t && 'id' in t)
      return 'Trace · Click the path to recover a position. Sweep to see the motion.';
    if (!t?.targets.length || t.adding)
      return 'Trace · Pick a point for its locus or a line for its envelope.';
    if (t.driver === null) return 'Trace · Pick the moving point. Shift-click adds another target.';
    return 'Trace · Check the path and choose Draw. Press Escape to clear the picks.';
  }
  const tool = activeTool(state);
  if (tool === undefined) return '';
  const ts = state.toolState;
  if (tool.build.kind === 'text' && ts.picks.length > 0) return `${tool.label}: type the text`;
  const open = openSteps(tool, ts);
  const [first] = open;
  if (first === undefined && tool.build.kind === 'own') return `${tool.label}: click to make it`;
  if (first === undefined) return `${tool.label}: ${tool.help}`;
  // Leave room for the two picked names beside the zoom controls on phones.
  if (compact && state.tool === 'second_intersection' && open.length === 1)
    return `Pick ${first.step.prompt}`;
  const pair = tool.pair;
  // ADR-0045: a second object of the filled step's kind completes the tool too.
  if (open.length === 1 && pair !== undefined && ts.slots.length === 1 && ts.slots[0] === pair.slot)
    return `${tool.label}: ${first.step.prompt} (${pair.prompt})`;
  if (open.length === 1)
    return `${tool.label}: ${first.step.prompt}${finishable(state) ? ', or Finish' : ''}`;
  const steps = open.map((o) => o.step.prompt).join(' and ');
  return `${tool.label}: ${steps}, in either order`;
}
