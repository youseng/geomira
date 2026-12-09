import type { ToolUI } from '@geomira/editor/tools';

export interface QuickItem {
  readonly tool: ToolUI;
  readonly pinned: boolean;
}

/**
 * The quick bar's tools (ADR-0089): the pinned ones in the order they were pinned, then the
 * recent ones that are not pinned, in palette order, so a tool keeps its place while it stays
 * recent. Move is left out of the recent ones (Escape and V reach it, and it is always first
 * in the palette). Ids that are not tools of `tools` (a build without them, an old preference)
 * are left out.
 */
export function quickItems(
  pinned: readonly string[],
  recent: readonly string[],
  tools: readonly ToolUI[],
): readonly QuickItem[] {
  const pins = pinned.flatMap((id) => {
    const tool = tools.find((t) => t.id === id);
    return tool === undefined ? [] : [{ tool, pinned: true }];
  });
  const recents = tools
    .filter((t) => t.id !== 'move' && recent.includes(t.id) && !pinned.includes(t.id))
    .map((tool) => ({ tool, pinned: false }));
  return [...pins, ...recents];
}
