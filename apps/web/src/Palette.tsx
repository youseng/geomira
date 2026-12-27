import { useCallback, useLayoutEffect, useState, type PointerEvent, type ReactNode } from 'react';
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
import { ARROW_REST_MS, PointerRest, REST_MS } from './menu-hover';
import { roveFocus } from './roving';
import { timeout } from './schedule';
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
  /** Opened by a press or a key and kept until dismissed; else it follows the mouse. */
  readonly kept: boolean;
}

/** The open menu; a tool chosen or a pick made by any way, a key included, closes it. */
function useFamilyMenu(state: EditorState) {
  const [menu, setMenu] = useState<OpenMenu | null>(null);
  const { tool, toolState } = state;
  useLayoutEffect(() => {
    setMenu(null);
  }, [tool, toolState]);
  // A click on the arrow the mouse already opened the menu from keeps the menu.
  const toggle = (id: ToolFamilyId, from: HTMLElement) => {
    setMenu((old) => (old?.id === id && old.kept ? null : { id, from, kept: true }));
  };
  const open = (id: ToolFamilyId, from: HTMLElement) => {
    setMenu({ id, from, kept: true });
  };
  const rest = (id: ToolFamilyId, from: HTMLElement) => {
    setMenu((old) => (old?.id === id ? old : { id, from, kept: old?.kept === true }));
  };
  const close = useCallback(() => {
    setMenu(null);
  }, []);
  return { menu, open, toggle, rest, close };
}

/**
 * The tool palette (ADR-0315; on a phone a strip along the bottom): a button for each family of
 * tools (packages/editor tool-families), showing the family's active or last used tool with its
 * shortcut. A click starts that tool. The mouse resting on the button, a click on its arrow, a
 * second click, a right click, a held touch or the arrow key pointing at the menu opens the
 * family's menu. A button's accessible name is its tool's label, inside a group named by the family. The
 * buttons share one tab stop.
 */
export function Palette(p: PaletteProps) {
  const { state, store, card, onChoose, used = {} } = p;
  const horizontal = useViewport().width <= 760;
  const { menu, open, toggle, rest, close } = useFamilyMenu(state);
  const choose = (id: ToolId) => {
    close();
    if (onChoose !== undefined) onChoose(id);
    else store.run((s, env) => chooseTool(s, id, env));
  };
  const shown = AVAILABLE_FAMILIES.find((f) => f.id === menu?.id);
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
          onOpen={open}
          onRest={(id, from) => {
            // A card kept open is being read or used: the menu under it stays.
            if (p.cardHeld === true) return;
            card?.close();
            rest(id, from);
          }}
        />
        {!horizontal && p.own}
        {p.onNames && (
          <button type="button" className="names-toggle btn-ghost" onClick={p.onNames}>
            {p.names === true ? 'Icons only' : 'Show names'}
          </button>
        )}
      </nav>
      {menu !== null && shown !== undefined && (
        <FamilyMenu
          key={menu.id}
          family={shown}
          current={familyFace(shown, state.tool, used[shown.id])?.id}
          from={menu.from}
          kept={menu.kept}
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
  readonly onOpen: (id: ToolFamilyId, from: HTMLElement) => void;
  readonly onRest: (id: ToolFamilyId, from: HTMLElement) => void;
}

/** The families' buttons, then the two searches of Discovery when it is on. */
function Families(p: FamiliesProps) {
  const { state, card, horizontal, menu, onDiscover, used = {} } = p;
  const [focus, setFocus] = useState<string>('move');
  const [rest] = useState(() => new PointerRest(timeout));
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
            p.onOpen(f.id, from);
          }}
          onRest={(from) => {
            p.onRest(f.id, from);
          }}
          rest={rest}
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
  readonly onRest: (from: HTMLElement) => void;
  /** The wait before the mouse resting on a button opens its menu: one for the palette. */
  readonly rest: PointerRest;
}

/** Waits for the mouse to rest here; a finger, a pen or a drag opens nothing this way. */
function waitOn(p: FamilyButtonProps, e: PointerEvent, ms: number, from: HTMLElement): void {
  if (e.pointerType !== 'mouse' || e.buttons !== 0) return;
  p.rest.enter(e.clientX, e.clientY, ms, () => {
    p.onRest(from);
  });
}

/**
 * A button without a menu shows its tool's card, but not over an open menu. One with a menu opens
 * that instead when the mouse rests on it: its rows show the cards. A press ends the wait until
 * the mouse comes back, so a click that starts the tool opens nothing. Going to the arrow
 * waits again, after a press too.
 */
function familyHandlers(p: FamilyButtonProps, face: ToolId): Partial<CardHandlers> {
  const { card, rest } = p;
  if (p.family.tools.length === 1) {
    const all: Partial<CardHandlers> = card?.bind(face) ?? {};
    return p.menuOpen === undefined ? all : { ...all, onPointerEnter: () => undefined };
  }
  const all: Partial<CardHandlers> = card?.bindMenu(face, p.onOpen) ?? {};
  return {
    ...all,
    onPointerEnter: (e) => {
      const from = e.currentTarget;
      waitOn(p, e, REST_MS, from);
    },
    onPointerMove: (e) => {
      rest.move(e.clientX, e.clientY);
      all.onPointerMove?.(e);
    },
    onPointerLeave: () => {
      rest.stop();
      all.onPointerLeave?.();
    },
    onPointerDown: (e) => {
      rest.stop();
      all.onPointerDown?.(e);
    },
  };
}

function FamilyButton(p: FamilyButtonProps) {
  const { family: f, face, active } = p;
  if (face === undefined) return null;
  const many = f.tools.length > 1;
  const pressed = active === face.id;
  const handlers = familyHandlers(p, face.id);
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
        {many && <MenuArrow {...p} />}
      </button>
    </div>
  );
}

/** The strip that opens the menu at a click: the mouse resting on it need not wait as long. */
function MenuArrow(p: FamilyButtonProps) {
  return (
    <span
      className="menu-arrow"
      aria-hidden="true"
      onPointerEnter={(e) => {
        const from = e.currentTarget.closest('button');
        if (from !== null) waitOn(p, e, ARROW_REST_MS, from);
      }}
      onPointerLeave={() => {
        p.rest.pace(REST_MS);
      }}
    />
  );
}
