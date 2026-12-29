import { expect, it } from 'vitest';
import { RECIPES } from '@geomira/editor/tool-search';
import { chooseTool } from '@geomira/editor/selection-tool';
import { EditorStore } from '../src/store';
import { recipeNotice } from '../src/tool-actions';
import { followRecipe, suggestedTool } from '../src/recipe-progress';
import { registry } from './helpers';

function guide(name: string, selection: string[] = []) {
  const recipe = RECIPES.find((r) => r.id === name);
  const first = recipe?.steps[0];
  if (!recipe || !first) throw new Error('missing recipe');
  const store = new EditorStore({ registry }, (message) => {
    throw new Error(message);
  });
  store.command('A B C isosceles');
  const id = (name: string) => {
    const o = store.current().doc.objects.find((o) => o.name === name);
    if (!o) throw new Error('No object ' + name);
    return o.id;
  };
  store.apply({ kind: 'tool', tool: 'move' });
  store.apply({ kind: 'select', ids: selection.map(id), mode: 'replace' });
  const edit = store.run((s, env) => chooseTool(s, first.tool, env));
  if (!edit.ok) throw new Error(edit.reason);
  store.setNotice(followRecipe(recipeNotice(recipe), edit));
  function notice() {
    const current = store.getSnapshot().notice;
    if (!current) throw new Error('expected a step');
    return current;
  }
  function pick(...names: string[]) {
    for (const n of names) expect(store.input({ kind: 'object', id: id(n) }).ok).toBe(true);
  }
  return { id, notice, pick, store };
}

it('accounts for an initial selection, a rename and Undo', () => {
  const { store, id, notice } = guide('median', ['B', 'C']);
  expect(notice().text).toContain('A and D');
  expect(suggestedTool(notice())).toBe('segment');
  store.apply({ kind: 'rename', id: id('D'), name: 'K' });
  expect(notice().text).toContain('A and K');
  store.apply({ kind: 'undo' });
  expect(notice().text).toContain('A and D');
  store.apply({ kind: 'undo' });
  expect(suggestedTool(notice())).toBe('midpoint');
});

it('a reused midpoint counts once, with its own name', () => {
  const { store, notice, pick } = guide('midline');
  store.command('K = midpoint(A,B)');
  pick('A', 'B');
  expect(suggestedTool(notice())).toBe('midpoint');
  pick('A', 'B');
  expect(suggestedTool(notice())).toBe('midpoint');
  pick('A', 'C');
  expect(suggestedTool(notice())).toBe('segment');
  expect(notice().text).toContain('K and D');
});

it('waits for all three distinct midpoints before suggesting Polygon', () => {
  const { notice, pick } = guide('medial_triangle');
  pick('B', 'C', 'C', 'A', 'A');
  expect(suggestedTool(notice())).toBe('midpoint');
  pick('B');
  expect(suggestedTool(notice())).toBe('polygon');
  expect(notice().text).toContain('D, E, F');
});

it('can correct a rejected second pick without losing the recipe', () => {
  const { store, id, notice, pick } = guide('median');
  pick('B');
  expect(store.input({ kind: 'object', id: id('B') }).ok).toBe(false);
  expect(notice().tone).toBe('refusal');
  expect(suggestedTool(notice())).toBe('midpoint');
  pick('C');
  expect(notice().tone).toBe('info');
  expect(suggestedTool(notice())).toBe('segment');
  expect(notice().text).toContain('A and D');
});
