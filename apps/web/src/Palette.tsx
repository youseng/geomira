import { useCallback, useLayoutEffect, useState, type ReactNode } from 'react';
import { chooseTool } from '@geomira/editor/selection-tool';
import type { EditorState } from '@geomira/editor/state';
import { familyFace, type ToolFamily, type ToolFamilyId } from '@geomira/editor/tool-families';
import { keyCap } from '@geomira/editor/tool-groups';
import type { ToolId } from '@geomira/editor/tool-state';
import type { ToolUI } from '@geomira/editor/tools';
import { AVAILABLE_FAMILIES } from './available-tools';
import { DISCOVERY_ACTIONS, type Discover } from './discovery-commands';
import { DiscoveryPalette } from './DiscoveryPalette';
import { FamilyMenu } from './FamilyMenu';
import { ToolIcon } from './icons';
import { roveFocus } from './roving';
import type { EditorStore } from './store';
import type { CardHandlers, ToolCardControl } from './tool-card';
import { toolDescription } from './ToolCard';
import { useViewport } from './workspace';

export interface PaletteProps {
  readonly store: EditorStore;
  readonly state: EditorState;
  readonly onChoose?: (id: ToolId) => void;
  /** The tool card's control (ADR-0089); without it the buttons open no card. */
  readonly card?: ToolCardControl;
  /** Whether a card is kept open: the menu it was opened from then stays open too. */
  readonly cardHeld?: boolean;
  /** The quick bar, shown before the tools (ADR-0089). */
  readonly quick?: ReactNode;
  /** The user's own tools (ADR-0280): after the others, on a phone before them. */
  readonly own?: ReactNode;
  /** The tool last used of each family (ADR-0315). */
  readonly used?: Readonly<Record<string, string>>;
  readonly onDiscover?: Discover | undefined;
  /** Whether each button shows its tool's name beside its icon (ADR-0275), and changing it. */
  readonly names?: boolean;
  readonly onNames?: () => void;
}

interface OpenMenu {
  readonly id: ToolFamilyId;
  readonly from: HTMLElement;
}

/** The open menu; a tool chosen or a pick made by any way, a key included, closes it. */
function useFamilyMenu(state: EditorState) {
  const [menu, setMenu] = useState<OpenMenu | null>(null);
  const { tool, toolState } = state;
  useLayoutEffect(() => {
    setMenu(null);
  }, [tool, toolState]);
  const toggle = (id: ToolFamilyId, from: HTMLElement) => {
    setMenu((old) => (old?.id === id ? null : { id, from }));
  };
  const close = useCallback(() => {
    setMenu(null);
  }, []);
  return { menu, setMenu, toggle, close };
}

/**
 * The tool palette (ADR-0315; on a phone a strip along the bottom): a button for each family of
 * tools (packages/editor tool-families), showing the family's active or last used tool with its
 * shortcut. A click starts that tool. The arrow, a second click, a right click, a held touch or
 * the arrow key pointing at the menu opens the family's menu. A button's accessible name is its
 * tool's label, inside a group named by the family. The buttons share one tab stop.
 */
export function Palette(p: PaletteProps) {
  const { state, store, card, onChoose, used = {} } = p;
  const horizontal = useViewport().width <= 760;
  const { menu, setMenu, toggle, close } = useFamilyMenu(state);
  const choose = (id: ToolId) => {
    close();
    if (onChoose !== undefined) onChoose(id);
    else store.run((s, env) => chooseTool(s, id, env));
  };
  const open = AVAILABLE_FAMILIES.find((f) => f.id === menu?.id);
  return (
    <>
      <nav className={`palette${p.names === true ? ' with-names' : ''}`} aria-label="Tool palette">
        {p.quick}
        {horizontal && p.own}
        <Families
          {...p}
          horizontal={horizontal}
          menu={menu}
          onChoose={choose}
          onToggle={toggle}
          onOpen={setMenu}
        />
        {!horizontal && p.own}
        {p.onNames && (
          <button type="button" className="names-toggle btn-ghost" onClick={p.onNames}>
            {p.names === true ? 'Icons only' : 'Show names'}
          </button>
        )}
      </nav>
      {menu !== null && open !== undefined && (
        <FamilyMenu
          key={menu.id}
          family={open}
          current={familyFace(open, state.tool, used[open.id])?.id}
          from={menu.from}
          horizontal={horizontal}
          card={card}
          cardHeld={p.cardHeld === true}
          onChoose={choose}
          onClose={close}
        />
      )}
    </>
  );
}

interface FamiliesProps extends PaletteProps {
  readonly horizontal: boolean;
  readonly menu: OpenMenu | null;
  readonly onChoose: (id: ToolId) => void;
  readonly onToggle: (id: ToolFamilyId, from: HTMLElement) => void;
  readonly onOpen: (menu: OpenMenu) => void;
}

/** The families' buttons, then the two searches of Discovery when it is on. */
function Families(p: FamiliesProps) {
  const { state, card, horizontal, menu, onDiscover, used = {} } = p;
  const [focus, setFocus] = useState<string>('move');
  const actions = onDiscover === undefined ? [] : DISCOVERY_ACTIONS;
  const stops: readonly string[] = [...AVAILABLE_FAMILIES, ...actions].map((x) => x.id);
  const stop = stops.includes(focus) ? focus : stops[0];
  return (
    <div
      className="families"
      role="toolbar"
      aria-label="Tools"
      aria-orientation={horizontal ? 'horizontal' : 'vertical'}
      onKeyDown={(e) => {
        roveFocus(e, horizontal, 'button[data-family], button[data-discovery]');
      }}
    >
      {AVAILABLE_FAMILIES.map((f) => (
        <FamilyButton
          key={f.id}
          family={f}
          face={familyFace(f, state.tool, used[f.id])}
          active={state.tool}
          focused={stop === f.id}
          menuOpen={menu === null ? undefined : menu.id === f.id}
          openKey={horizontal ? 'ArrowUp' : 'ArrowRight'}
          card={card}
          onFocus={() => {
            setFocus(f.id);
          }}
          onChoose={p.onChoose}
          onToggle={(from) => {
            p.onToggle(f.id, from);
          }}
          onOpen={(from) => {
            p.onOpen({ id: f.id, from });
          }}
        />
      ))}
      {onDiscover !== undefined && actions.length > 0 && (
        <div className="pgroup" role="group" aria-label="Discover">
          <h4 aria-hidden="true">Discover</h4>
          <DiscoveryPalette onDiscover={onDiscover} stop={stop} setFocus={setFocus} />
        </div>
      )}
    </div>
  );
}

interface FamilyButtonProps {
  readonly family: ToolFamily;
  readonly face: ToolUI | undefined;
  readonly active: ToolId;
  readonly focused: boolean;
  /** Whether this family's menu is open; undefined while none is. */
  readonly menuOpen: boolean | undefined;
  /** The arrow key that points at where the menu opens. */
  readonly openKey: string;
  readonly card: ToolCardControl | undefined;
  readonly onFocus: () => void;
  readonly onChoose: (id: ToolId) => void;
  readonly onToggle: (from: HTMLElement) => void;
  readonly onOpen: (from: HTMLElement) => void;
}

/** While a menu is open the pointer passing over the palette opens no card over it. */
function cardHandlers(p: FamilyButtonProps, face: ToolUI): Partial<CardHandlers> {
  if (p.card === undefined) return {};
  const many = p.family.tools.length > 1;
  const all = many ? p.card.bindMenu(face.id, p.onOpen) : p.card.bind(face.id);
  return p.menuOpen === undefined ? all : { ...all, onPointerEnter: () => undefined };
}

function FamilyButton(p: FamilyButtonProps) {
  const { family: f, face, active } = p;
  if (face === undefined) return null;
  const many = f.tools.length > 1;
  const pressed = active === face.id;
  const handlers = cardHandlers(p, face);
  return (
    <div className="pgroup" role="group" aria-label={f.label}>
      <h4 aria-hidden="true">{f.short}</h4>
      <button
        type="button"
        className={`tool${many ? ' has-menu' : ''}`}
        data-family={f.id}
        data-tool={face.id}
        tabIndex={p.focused ? 0 : -1}
        aria-pressed={pressed}
        aria-description={toolDescription(face)}
        {...(many ? { 'aria-haspopup': 'menu', 'aria-expanded': p.menuOpen === true } : {})}
        {...handlers}
        onFocus={(e) => {
          p.onFocus();
          handlers.onFocus?.(e);
        }}
        onKeyDown={(e) => {
          if (many && e.key === p.openKey) {
            e.preventDefault();
            p.card?.close();
            p.onOpen(e.currentTarget);
          } else handlers.onKeyDown?.(e);
        }}
        onClick={(e) => {
          if (p.card?.takeClick() === true) return;
          const arrow = e.target instanceof Element && e.target.closest('.menu-arrow') !== null;
          if (many && (arrow || pressed)) p.onToggle(e.currentTarget);
          else p.onChoose(face.id);
        }}
      >
        <ToolIcon tool={face.id} />
        <span className="k" aria-hidden="true">
          {keyCap(face.key)}
        </span>
        <span className="sr-only">{face.label}</span>
        {many && <span className="menu-arrow" aria-hidden="true" />}
      </button>
    </div>
  );
}
