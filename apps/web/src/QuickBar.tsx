import { useState } from 'react';
import type { EditorState } from '@geomira/editor/state';
import type { ToolId } from '@geomira/editor/tool-state';
import { ToolIcon } from './icons';
import type { QuickItem } from './quick-bar';
import { roveFocus } from './roving';
import type { ToolCardControl } from './tool-card';
import { toolDescription } from './ToolCard';

export interface QuickBarProps {
  readonly items: readonly QuickItem[];
  readonly state: EditorState;
  readonly horizontal: boolean;
  readonly card: ToolCardControl;
  readonly onChoose: (id: ToolId) => void;
}

/**
 * The quick bar (ADR-0089): pinned and recent tools above the palette (on a phone, at the
 * start of its strip), so a figure's few tools are one press away. A toolbar of its own, one
 * tab stop, with a heading over each part (ADR-0275); each button is named "<label>, pinned" or "<label>, recent" and described as the
 * palette's button is. Nothing is shown before a tool is chosen or pinned.
 */
export function QuickBar({ items, state, horizontal, card, onChoose }: QuickBarProps) {
  const [focus, setFocus] = useState<ToolId | null>(null);
  if (items.length === 0) return null;
  const first = items.some((i) => i.tool.id === focus) ? focus : items[0]?.tool.id;
  const button = ({ tool, pinned }: QuickItem) => (
    <button
      key={tool.id}
      type="button"
      className={`tool${pinned ? ' pinned' : ''}`}
      data-quick={tool.id}
      tabIndex={first === tool.id ? 0 : -1}
      aria-pressed={state.tool === tool.id}
      aria-label={`${tool.label}, ${pinned ? 'pinned' : 'recent'}`}
      aria-description={toolDescription(tool)}
      {...card.bind(tool.id)}
      onFocus={(e) => {
        setFocus(tool.id);
        card.bind(tool.id).onFocus(e);
      }}
      onClick={() => {
        if (!card.takeClick()) onChoose(tool.id);
      }}
    >
      <ToolIcon tool={tool.id} />
      <span className="sr-only" aria-hidden="true">
        {tool.label}
      </span>
    </button>
  );
  return (
    <div
      className="quickbar"
      role="toolbar"
      aria-label="Quick bar"
      aria-orientation={horizontal ? 'horizontal' : 'vertical'}
      onKeyDown={(e) => {
        roveFocus(e, horizontal, 'button[data-quick]');
      }}
    >
      {[true, false].map((pins) => {
        const part = items.filter((i) => i.pinned === pins);
        return part.length === 0 ? null : (
          <div className="pgroup" key={String(pins)}>
            <h4 aria-hidden="true">{pins ? 'Pinned' : 'Recent'}</h4>
            <div className="pgrid">{part.map(button)}</div>
          </div>
        );
      })}
    </div>
  );
}
