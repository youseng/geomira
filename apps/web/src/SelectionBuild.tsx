import { useState } from 'react';
import type { Suggestion } from '@geomira/editor/selection-build';
import type { ToolId } from '@geomira/editor/tool-state';
import { toolUI } from '@geomira/editor/tools';
import { ToolIcon } from './icons';

/** How many suggestions show before "more" (a triangle's three vertices offer about twenty). */
export const SHOWN_SUGGESTIONS = 8;

export interface SelectionBuildProps {
  readonly suggestions: readonly Suggestion[];
  /** Builds the tool's object from the selection (one history entry; Move stays the tool). */
  readonly onBuild: (id: ToolId) => void;
  /** Previews what the tool builds while its button is hovered or focused; null ends it. */
  readonly onPreview: (id: ToolId | null) => void;
}

/**
 * Build from the selection (ADR-0089): the tools that build something new and defined from
 * exactly the selected objects, as icon buttons in palette order, each named "Build <label>"
 * and titled with what it makes; hovering or focusing one previews it on the canvas.
 */
export function SelectionBuild({ suggestions, onBuild, onPreview }: SelectionBuildProps) {
  const [all, setAll] = useState(false);
  if (suggestions.length === 0) return null;
  const shown = all ? suggestions : suggestions.slice(0, SHOWN_SUGGESTIONS);
  const more = suggestions.length - shown.length;
  return (
    <div className="selbar-build" role="group" aria-label="Build from the selection">
      <span className="selbar-build-label" aria-hidden="true">
        Build
      </span>
      {shown.map((s) => {
        const tool = toolUI(s.tool);
        if (tool === undefined) return null;
        const leave = () => {
          onPreview(null);
        };
        return (
          <button
            key={s.tool}
            type="button"
            className="tool build-tool"
            aria-label={`Build ${tool.label}`}
            title={`${tool.label}: builds ${s.names.join(', ')}`}
            onPointerEnter={() => {
              onPreview(s.tool);
            }}
            onPointerLeave={leave}
            onFocus={() => {
              onPreview(s.tool);
            }}
            onBlur={leave}
            onClick={() => {
              onBuild(s.tool);
            }}
          >
            <ToolIcon tool={s.tool} />
          </button>
        );
      })}
      {more > 0 && (
        <button
          type="button"
          className="tb small-tb"
          aria-label={`Show ${String(more)} more tools that build from the selection`}
          onClick={() => {
            setAll(true);
          }}
        >
          +{more}
        </button>
      )}
    </div>
  );
}
