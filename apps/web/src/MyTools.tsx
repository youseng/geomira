import { useState } from 'react';
import type { CommandDef } from '@geomira/kernel/document';
import type { EditorState } from '@geomira/editor/state';
import { ownUI } from '@geomira/editor/own-tool';
import type { OwnedTool } from '@geomira/editor/tool-library';
import { roveFocus } from './roving';

/** Two letters of a tool's name: "ratio_circle" → RC, "simson" → Si. */
export function monogram(name: string): string {
  const [first = '', second] = name.split('_').filter((w) => w !== '');
  return second === undefined
    ? first.slice(0, 1).toUpperCase() + first.slice(1, 2)
    : (first.slice(0, 1) + second.slice(0, 1)).toUpperCase();
}

/** The symbol of an own tool: the letters of its name in a frame. */
export function OwnIcon({ name }: { name: string }) {
  return (
    <span className="own-icon" aria-hidden="true">
      {monogram(name)}
    </span>
  );
}

function OwnButton(p: {
  def: CommandDef;
  stop: boolean;
  active: boolean;
  onFocus: () => void;
  onUse: () => void;
  onChange: () => void;
}) {
  const { name } = p.def;
  const { help } = ownUI(p.def);
  return (
    <button
      type="button"
      className="tool"
      data-own={name}
      tabIndex={p.stop ? 0 : -1}
      aria-pressed={p.active}
      aria-description={help}
      title={`${name}: ${help}`}
      onFocus={p.onFocus}
      onClick={p.onUse}
      onContextMenu={(e) => {
        e.preventDefault();
        p.onChange();
      }}
    >
      <OwnIcon name={name} />
      <span className="sr-only">{name}</span>
    </button>
  );
}

export interface MyToolsProps {
  readonly tools: readonly OwnedTool[];
  readonly state: EditorState;
  readonly horizontal: boolean;
  readonly onUse: (tool: OwnedTool) => void;
  /** Opens the list of tools, or the one named. */
  readonly onManage: (name?: string) => void;
  readonly onMake: () => void;
}

/**
 * The user's own tools and the figure's (ADR-0280), before the palette: a toolbar of its own, one
 * tab stop. A phone's strip has it once there is a tool; the ⋯ menu opens the list at any time. A right click on a tool opens it for a change.
 */
export function MyTools({ tools, state, horizontal, onUse, onManage, onMake }: MyToolsProps) {
  const [focus, setFocus] = useState<string | null>(null);
  const names = tools.map((t) => t.def.name);
  const stop = focus !== null && names.includes(focus) ? focus : (names[0] ?? '');
  if (horizontal && tools.length === 0) return null;
  const active = state.tool === 'own' ? state.toolState.own?.name : undefined;
  return (
    <div
      className="pgroup my-tools"
      role="toolbar"
      aria-label="My tools"
      aria-orientation={horizontal ? 'horizontal' : 'vertical'}
      onKeyDown={(e) => {
        roveFocus(e, horizontal, 'button[data-own]');
      }}
    >
      <h4>
        <button
          type="button"
          className="my-tools-title"
          onClick={() => {
            onManage();
          }}
        >
          My tools
        </button>
      </h4>
      {tools.length > 0 && (
        <div className="pgrid">
          {tools.map((t) => (
            <OwnButton
              key={t.def.name}
              def={t.def}
              stop={stop === t.def.name}
              active={active === t.def.name}
              onFocus={() => {
                setFocus(t.def.name);
              }}
              onUse={() => {
                onUse(t);
              }}
              onChange={() => {
                onManage(t.def.name);
              }}
            />
          ))}
        </div>
      )}
      <button type="button" className="make-tool" onClick={onMake}>
        <span aria-hidden="true">+</span> Make a tool
      </button>
    </div>
  );
}
