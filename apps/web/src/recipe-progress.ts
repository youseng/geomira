import type { Recipe, RecipeStep } from '@geomira/editor/tool-search';
import type { EditorState } from '@geomira/editor/state';
import type { EditResult } from '@geomira/editor/result';
import { toolUI } from '@geomira/editor/tools';
import type { DocObject } from '@geomira/kernel/document';
import type { Notice } from './session-document';

function plan(recipe: Recipe): readonly RecipeStep[] {
  const first = recipe.steps[0];
  if (!first || !['medial_triangle', 'orthic_triangle', 'simson_line'].includes(recipe.id))
    return recipe.steps;
  return [first, first, ...recipe.steps];
}

function refs(o: DocObject): number[] {
  return o.def.kind === 'call'
    ? o.def.args.flatMap((arg) => (arg.kind === 'ref' ? [arg.id] : []))
    : [];
}

function opposite(state: EditorState, midpoint: DocObject) {
  const ends = refs(midpoint);
  if (ends.length !== 2) return undefined;
  const candidates = new Set<number>();
  for (const o of state.doc.objects) {
    if (o.def.kind !== 'call' || o.def.tool !== 'polygon') continue;
    const ids = refs(o);
    if (o.def.args.length !== 3 || ids.length !== 3 || !ends.every((id) => ids.includes(id)))
      continue;
    for (const id of ids) if (!ends.includes(id)) candidates.add(id);
  }
  if (candidates.size !== 1) return undefined;
  return state.doc.objects.find((o) => candidates.has(o.id))?.name;
}

/** Use actual output names, including a reused, renamed or non-default point. */
function instruction(recipe: Recipe, state: EditorState, made: DocObject[], step: RecipeStep) {
  const first = made[0];
  if (!first) return step.picks;
  const names = made.map((o) => o.name).join(' and ');
  switch (recipe.id) {
    case 'median':
      return (opposite(state, first) ?? 'the opposite vertex') + ' and ' + first.name;
    case 'euler_line':
      return made.length === 2
        ? names
        : refs(first)
            .map((id) => state.doc.objects.find((o) => o.id === id)?.name)
            .join(', ');
    case 'arc_midpoint':
      return first.name + ' and the circle';
    case 'midline':
      return made.length === 2 ? names : 'the next side sharing a vertex';
    case 'medial_triangle':
    case 'orthic_triangle':
    case 'simson_line':
      if (made.length < 3) return step.picks + ' (' + String(made.length + 1) + ' of 3)';
      return recipe.id === 'simson_line'
        ? 'two of ' + made.map((o) => o.name).join(', ')
        : made.map((o) => o.name).join(', ');
    case 'miquel_point':
      return made.length === 2 ? names + ', then their shared vertex' : step.picks;
    default:
      return step.picks;
  }
}

/** A partial pick, pointer move or unsuccessful build cannot complete a recipe step. */
export function followRecipe(old: Notice, edit: Extract<EditResult, { ok: true }>): Notice | null {
  const run = old.recipeRun;
  if (!run) return old;
  const { state, id } = edit;
  const { recipe, outputs } = run;
  const steps = plan(recipe);
  const made: DocObject[] = [];
  for (const key of outputs) {
    const obj = state.doc.objects.find((o) => o.id === key);
    if (!obj) break;
    made.push(obj);
  }
  const expected = steps[made.length];
  const output = id === undefined ? undefined : state.doc.objects.find((o) => o.id === id);
  const value = output && state.values.values.get(output.id);
  const build = expected && toolUI(expected.tool)?.build;
  if (
    expected?.tool === state.tool &&
    output &&
    state.toolState.picks.length === 0 &&
    !made.includes(output) &&
    output.def.kind === 'call' &&
    (build?.kind !== 'call' || build.tool === output.def.tool) &&
    value &&
    value.kind !== 'undefined'
  )
    made.push(output);
  const next = steps[made.length];
  if (!next) return edit.notice ? { tone: 'info', text: edit.notice, transient: true } : null;
  const prefix = edit.notice ? edit.notice + ' · ' : '';
  if (!made.length && !outputs.length && old.tone !== 'refusal')
    return prefix ? { ...old, text: prefix + old.text } : old;
  const text =
    prefix +
    recipe.title +
    ' · ' +
    String(made.length + 1) +
    ' of ' +
    String(steps.length) +
    ' · ' +
    (toolUI(next.tool)?.label ?? next.tool) +
    ': ' +
    instruction(recipe, state, made, next);
  return {
    tone: 'info',
    sticky: true,
    text,
    recipeRun: { recipe, outputs: made.map((o) => o.id) },
  };
}

export function suggestedTool(notice: Notice) {
  const run = notice.recipeRun;
  return run && plan(run.recipe)[run.outputs.length]?.tool;
}

/** A refused pick doesn't discard an unfinished construction. */
export function keepRecipe(old: Notice | null, refusal: Notice): Notice {
  if (!old?.recipeRun) return refusal;
  const { recipeRun } = old;
  const hint = old.tone === 'refusal' ? recipeRun.recipe.title : old.text;
  return { ...refusal, sticky: true, recipeRun, text: refusal.text + ' · ' + hint };
}
