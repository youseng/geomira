/** The same public tool metadata drives search, the palette and recent tools. */
import { AVAILABLE_GROUPS } from './available-tools';
import type { ToolUI } from '@geomira/editor/tools';

export const SEARCH_TOOLS: readonly ToolUI[] = AVAILABLE_GROUPS.flatMap((group) => group.tools);
function words(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .replace(/centre/gu, 'center')
    .replace(/[_-]/gu, ' ');
}
/**
 * The tools whose label, id, operation or help hold every word of the query, in palette order,
 * except that a tool whose label is the query itself comes first (so "Draw" then Enter is Draw,
 * not an earlier tool whose help says "drawn").
 */
export function matchingTools(query: string): readonly ToolUI[] {
  const parts = words(query).trim().split(/\s+/u).filter(Boolean);
  if (parts.length === 0) return [];
  const found = SEARCH_TOOLS.filter((tool) => {
    const operation = tool.build.kind === 'call' ? tool.build.tool : '';
    const content = words(`${tool.label} ${tool.id} ${operation} ${tool.help}`);
    return parts.every((part) => content.includes(part));
  });
  const named = (tool: ToolUI) => words(tool.label).trim() === parts.join(' ');
  return [...found.filter(named), ...found.filter((tool) => !named(tool))].slice(0, 12);
}
