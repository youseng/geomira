/** The same public tool metadata drives search, the palette and recent tools. */
import { AVAILABLE_GROUPS } from './available-tools';
import { keyCap } from '@geomira/editor/tool-groups';
import { discoveryMatches, type DiscoveryAction } from './discovery-commands';
import {
  SEARCH_LIMIT,
  searchTools,
  type SearchHit as EditorHit,
} from '@geomira/editor/tool-search';
import type { ToolId } from '@geomira/editor/tool-state';
import type { ToolUI } from '@geomira/editor/tools';

export type SearchHit =
  EditorHit | { readonly kind: 'discovery'; readonly action: DiscoveryAction };

export const SEARCH_TOOLS: readonly ToolUI[] = AVAILABLE_GROUPS.flatMap((group) => group.tools);

/**
 * The hits for a query among the public tools in palette order (ADR-0089: the editor's ranking
 * over labels, other names, Kimberling centers and recipes).
 */
export function searchHits(query: string, discovery = true): readonly SearchHit[] {
  const commands = (discovery ? discoveryMatches(query) : []).map((action): SearchHit => ({
    kind: 'discovery',
    action,
  }));
  return [...commands, ...searchTools(SEARCH_TOOLS, query)].slice(0, SEARCH_LIMIT);
}

/** The tools among the hits, in their order (recipes and Kimberling indices left out). */
export function matchingTools(query: string): readonly ToolUI[] {
  return searchHits(query).flatMap((h) =>
    h.kind === 'tool' && h.value === undefined ? [h.tool] : [],
  );
}

/** The palette group label of a public tool ("Measure" in public builds). */
export function groupLabel(id: ToolId): string {
  return AVAILABLE_GROUPS.find((g) => g.tools.some((t) => t.id === id))?.label ?? '';
}

/** "Centers · key 2": where a tool sits and its key, for a result's detail line. */
export function toolPlace(tool: ToolUI): string {
  return `${groupLabel(tool.id)} · key ${keyCap(tool.key)}`;
}
