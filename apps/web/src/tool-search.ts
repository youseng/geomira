/** The same public tool metadata drives search, the palette and recent tools. */
import { AVAILABLE_GROUPS, familyOf } from './available-tools';
import { keyCap } from '@geomira/editor/tool-groups';
import { discoveryMatches, type DiscoveryAction } from './discovery-commands';
import {
  SEARCH_LIMIT,
  searchTools,
  searchWords,
  type SearchHit as EditorHit,
} from '@geomira/editor/tool-search';
import type { OwnedTool } from '@geomira/editor/tool-library';
import type { ToolId } from '@geomira/editor/tool-state';
import type { ToolUI } from '@geomira/editor/tools';

export type SearchHit =
  | EditorHit
  | { readonly kind: 'command'; readonly title: string; readonly command: string }
  | { readonly kind: 'discovery'; readonly action: DiscoveryAction }
  | { readonly kind: 'own'; readonly tool: OwnedTool };

/** The user's own tools whose name or description has every word of the query (ADR-0280). */
function ownHits(query: string, own: readonly OwnedTool[]): readonly SearchHit[] {
  const words = searchWords(query).split(' ');
  return own.flatMap((tool) => {
    const text = searchWords(
      `${tool.def.name.replace(/_/gu, ' ')} ${tool.def.name} ${tool.def.about ?? ''}`,
    );
    return words.every((w) => text.includes(w)) ? [{ kind: 'own' as const, tool }] : [];
  });
}

/** Offer editable examples for the named triangle shortcuts in the command bar. */
function triangleHits(query: string): SearchHit[] {
  const shape = searchWords(query).replace(/^triangle | triangle$/gu, '');
  if (!['isosceles', 'right', 'acute'].includes(shape)) return [];
  return [
    {
      kind: 'command',
      title: shape.charAt(0).toUpperCase() + shape.slice(1) + ' triangle',
      command: 'A B C ' + shape,
    },
  ];
}

export const SEARCH_TOOLS: readonly ToolUI[] = AVAILABLE_GROUPS.flatMap((group) => group.tools);

/**
 * The hits for a query among the public tools in palette order (ADR-0089: the editor's ranking
 * over labels, other names, Kimberling centers and recipes).
 */
export function searchHits(
  query: string,
  discovery = true,
  own: readonly OwnedTool[] = [],
): readonly SearchHit[] {
  const commands = (discovery ? discoveryMatches(query) : []).map((action): SearchHit => ({
    kind: 'discovery',
    action,
  }));
  return [
    ...ownHits(query, own),
    ...triangleHits(query),
    ...commands,
    ...searchTools(SEARCH_TOOLS, query),
  ].slice(0, SEARCH_LIMIT);
}

/** The tools among the hits, in their order (recipes and Kimberling indices left out). */
export function matchingTools(query: string): readonly ToolUI[] {
  return searchHits(query).flatMap((h) =>
    h.kind === 'tool' && h.value === undefined ? [h.tool] : [],
  );
}

/** The label of the palette button that has a tool (ADR-0315). */
export function familyLabel(id: ToolId): string {
  return familyOf(id)?.label ?? '';
}

/** "Triangle centers · key 2": where a tool sits and its key, for a result's detail line. */
export function toolPlace(tool: ToolUI): string {
  const label = familyLabel(tool.id);
  return `${label === tool.label ? '' : `${label} · `}key ${keyCap(tool.key)}`;
}
