import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { pickTargets } from '@geomira/editor/pick-targets';
import {
  buildFromSelection,
  selectionPreview,
  selectionStarts,
  selectionSuggestions,
  type Suggestion,
} from '@geomira/editor/selection-build';
import type { EditorState } from '@geomira/editor/state';
import type { Recipe } from '@geomira/editor/tool-search';
import type { ToolId } from '@geomira/editor/tool-state';
import type { Scene } from '@geomira/scene/types';
import { quickItems } from './quick-bar';
import { timeout } from './schedule';
import type { EditorStore } from './store';
import { useToolActions } from './tool-actions';
import { useToolCard } from './tool-card';
import { SEARCH_TOOLS } from './tool-search';
import type { Workspace } from './workspace';

/** A function with a stable identity that always calls the latest `f` (memoised bars keep it). */
export function useLatest<A extends unknown[]>(f: (...a: A) => void): (...a: A) => void {
  const ref = useRef(f);
  ref.current = f;
  return useCallback((...a: A) => {
    ref.current(...a);
  }, []);
}

interface Offered {
  /** The tools that build from the selection at once. */
  readonly builds: readonly Suggestion[];
  /** The tools that take it as their first picks (ADR-0275). */
  readonly starts: readonly ToolId[];
}
const NONE: Offered = { builds: [], starts: [] };

/**
 * Render the partial picks with the selection so "Use in" cannot arrive under a
 * pointer between clicks (ADR-0319). Defer actual trial builds (ADR-0089). A
 * previous result only applies to the selection for which it was computed.
 */
function useSuggestions(store: EditorStore, settled: EditorState): Offered {
  const [list, setList] = useState(NONE);
  const { doc, selection, tool } = settled;
  const starts = useMemo(
    () => selectionStarts(settled, SEARCH_TOOLS, store.env),
    [store, doc, selection, tool],
  );
  useEffect(() => {
    if (tool !== 'move' || selection.length === 0) return;
    return timeout(() => {
      setList({ builds: selectionSuggestions(settled, SEARCH_TOOLS, store.env), starts });
    }, 0);
    // The suggestions depend on the figure, the selection and the tool, not on hover.
  }, [store, doc, selection, tool, starts]);
  return list.starts === starts ? list : { builds: NONE.builds, starts };
}

/**
 * The tool interface around the palette (ADR-0089): choosing tools and recipes, the tool card,
 * the quick bar's items, the objects the next pick may take (pick guidance), the tools that
 * build from the selection and the preview of one of them while it is hovered or focused.
 */
export function useToolUi(store: EditorStore, workspace: Workspace, settled: EditorState) {
  const actions = useToolActions(store, workspace);
  const choose = useLatest((id: ToolId, value?: string) => {
    actions.choose(id, value);
  });
  const chooseRecipe = useLatest((recipe: Recipe) => {
    actions.chooseRecipe(recipe);
  });
  const { card, control } = useToolCard();
  const { pinned } = workspace.prefs;
  // Pinned tools only: the families remember what was used, and search lists the recent tools.
  const quick = useMemo(() => quickItems(pinned, [], SEARCH_TOOLS), [pinned]);
  const { doc, values, tool, toolState } = settled;
  const { rememberUsed } = workspace;
  useEffect(() => {
    rememberUsed(tool);
  }, [rememberUsed, tool]);
  const targets = useMemo(() => pickTargets(settled), [doc, values, tool, toolState]);
  const { builds: suggestions, starts } = useSuggestions(store, settled);
  const [ghost, setGhost] = useState<Scene | null>(null);
  useEffect(() => {
    setGhost(null);
  }, [suggestions]);
  const preview = useLatest((id: ToolId | null) => {
    setGhost(id === null ? null : selectionPreview(store.current(), id, store.env));
  });
  const build = useLatest((id: ToolId) => {
    setGhost(null);
    store.run((s, env) => buildFromSelection(s, id, env));
  });
  return {
    choose,
    chooseRecipe,
    card,
    control,
    quick,
    targets,
    suggestions,
    starts,
    ghost,
    preview,
    build,
  };
}
export type ToolUiState = ReturnType<typeof useToolUi>;
