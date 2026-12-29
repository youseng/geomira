import { followRecipe } from './recipe-progress';
import { chooseTool } from '@geomira/editor/selection-tool';
import type { Recipe } from '@geomira/editor/tool-search';
import type { ToolId } from '@geomira/editor/tool-state';
import { toolUI } from '@geomira/editor/tools';
import type { EditorStore, Notice } from './store';
import type { Workspace } from './workspace';

/**
 * A recipe as one notice (ADR-0089): its definition, then each step's tool and what to pick
 * with it, numbered ("Median: … 1. Midpoint: B and C: their midpoint M 2. Segment: A and M").
 */
export function recipeText(recipe: Recipe): string {
  const steps = recipe.steps.map(
    (step, i) => `${String(i + 1)}. ${toolUI(step.tool)?.label ?? step.tool}: ${step.picks}`,
  );
  return `${recipe.title}: ${recipe.summary} ${steps.join(' ')}`;
}

/** A recipe's notice: information kept until closed, since its steps are followed while drawing (ADR-0091). */
export function recipeNotice(recipe: Recipe): Notice {
  return {
    tone: 'info',
    text: recipeText(recipe),
    sticky: true,
    recipeRun: { recipe, outputs: [] },
  };
}

/**
 * Choosing tools from the palette, the quick bar and search: the pan mode ends, the first-use
 * guide closes and the tool is remembered among the recent ones (ADR-0089: with the number for
 * its field when search gave one, a Kimberling X(n)). A recipe chooses its first step's tool
 * and keeps its steps in an information notice until it is closed.
 */
export function useToolActions(store: EditorStore, workspace: Workspace) {
  const choose = (id: ToolId, value?: string) => {
    workspace.setPan(false);
    workspace.dismissGuide();
    workspace.remember(id);
    // Some tools are done at once and hand back to Move: their button still remembers them.
    workspace.rememberUsed(id);
    return store.run((s, env) => chooseTool(s, id, env, value));
  };
  const chooseRecipe = (recipe: Recipe) => {
    const first = recipe.steps[0];
    if (first === undefined) return;
    const edit = choose(first.tool);
    if (edit.ok) store.setNotice(followRecipe(recipeNotice(recipe), edit));
  };
  return { choose, chooseRecipe };
}
