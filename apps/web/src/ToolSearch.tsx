import { useEffect, useState, type KeyboardEvent, type RefObject } from 'react';
import { assertNever } from '@geomira/num/assert';
import type { Discover } from './discovery-commands';
import type { Recipe } from '@geomira/editor/tool-search';
import type { OwnedTool } from '@geomira/editor/tool-library';
import type { ToolId } from '@geomira/editor/tool-state';
import { HeaderIcon } from './HeaderIcon';
import { modalOwnsInteraction } from './Modal';
import { searchHits, SEARCH_TOOLS, type SearchHit } from './tool-search';
import { Results } from './ToolSearchResults';

export interface ToolSearchProps {
  /** A tool chosen, with the number for its field when the hit gives one (a Kimberling X(n)). */
  readonly onChoose: (id: ToolId, value?: string) => void;
  /** Stage a command for editing. */
  readonly onCommand: (command: string) => void;
  /** A recipe chosen (ADR-0089): its first step's tool is chosen and its steps shown. */
  readonly onRecipe: (recipe: Recipe) => void;
  readonly onDiscover: Discover | undefined;
  readonly inputRef: RefObject<HTMLInputElement | null>;
  readonly recent: readonly string[];
  /** The user's own tools, and using one (ADR-0280). */
  readonly own: readonly OwnedTool[];
  readonly onOwn: (tool: OwnedTool) => void;
}
function useSearch(props: ToolSearchProps) {
  const { onChoose, onRecipe, recent } = props;
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(-1);
  const hits: readonly SearchHit[] = query.trim()
    ? searchHits(query, props.onDiscover !== undefined, props.own)
    : recent.flatMap((id) => {
        const tool = SEARCH_TOOLS.find((t) => t.id === id);
        return tool === undefined ? [] : [{ kind: 'tool' as const, tool }];
      });
  const choose = (hit: SearchHit) => {
    switch (hit.kind) {
      case 'command':
        props.onCommand(hit.command);
        break;
      case 'discovery':
        props.onDiscover?.(hit.action.id);
        break;
      case 'own':
        props.onOwn(hit.tool);
        break;
      case 'recipe':
        onRecipe(hit.recipe);
        break;
      case 'tool':
        if (hit.value === undefined) onChoose(hit.tool.id);
        else onChoose(hit.tool.id, hit.value);
        break;
      default:
        assertNever(hit, 'search result');
    }
    setQuery('');
    setIndex(-1);
    setOpen(false);
  };
  const key = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      e.stopPropagation();
      setOpen(false);
      return;
    }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      setOpen(true);
      setIndex((i) => Math.max(0, Math.min(hits.length - 1, i + (e.key === 'ArrowDown' ? 1 : -1))));
    } else if (e.key === 'Enter' && open) {
      e.preventDefault();
      const hit = hits[index] ?? hits[0];
      if (hit !== undefined) choose(hit);
    }
  };
  const change = (text: string) => {
    setQuery(text);
    setIndex(-1);
    setOpen(true);
  };
  return { query, open, index, hits, choose, key, change, setOpen };
}
function useToolSearchShortcut(
  inputRef: ToolSearchProps['inputRef'],
  setOpen: (open: boolean) => void,
) {
  useEffect(() => {
    const focus = (event: globalThis.KeyboardEvent) => {
      if (
        !(event.ctrlKey || event.metaKey) ||
        event.altKey ||
        event.shiftKey ||
        event.key.toLowerCase() !== 'k' ||
        event.defaultPrevented ||
        modalOwnsInteraction()
      )
        return;
      event.preventDefault();
      inputRef.current?.focus();
      inputRef.current?.select();
      setOpen(true);
    };
    window.addEventListener('keydown', focus);
    return () => {
      window.removeEventListener('keydown', focus);
    };
  }, [inputRef, setOpen]);
}

export function ToolSearch(props: ToolSearchProps) {
  const { inputRef } = props;
  const s = useSearch(props);
  const mac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/u.test(navigator.userAgent);
  const { setOpen } = s;
  useToolSearchShortcut(inputRef, setOpen);
  const expanded = s.open && (s.query.trim() !== '' || s.hits.length > 0);
  return (
    <div className="tool-search">
      <label className="sr-only" htmlFor="tool-search-input">
        Find a tool
      </label>
      <HeaderIcon name="search" />
      <input
        id="tool-search-input"
        ref={inputRef}
        role="combobox"
        autoComplete="off"
        placeholder="Find a tool"
        aria-keyshortcuts="Control+K Meta+K"
        value={s.query}
        aria-expanded={expanded}
        aria-controls={expanded ? 'tool-search-list' : undefined}
        aria-autocomplete="list"
        aria-activedescendant={
          s.open && s.hits[s.index] !== undefined ? `tool-result-${String(s.index)}` : undefined
        }
        onClick={() => {
          s.setOpen(true);
        }}
        onFocus={() => {
          s.setOpen(true);
        }}
        onBlur={() => {
          s.setOpen(false);
        }}
        onChange={(e) => {
          s.change(e.target.value);
        }}
        onKeyDown={s.key}
      />
      <Results search={s} />
      <kbd className="search-shortcut" aria-hidden="true">
        {mac ? '⌘ K' : 'Ctrl K'}
      </kbd>
    </div>
  );
}
