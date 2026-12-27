import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from 'react';
import type { ToolFamily } from '@geomira/editor/tool-families';
import { keyCap } from '@geomira/editor/tool-groups';
import type { ToolId } from '@geomira/editor/tool-state';
import type { ToolUI } from '@geomira/editor/tools';
import { placeCard } from './card-place';
import { ToolIcon } from './icons';
import { PointerLeave } from './menu-hover';
import { roveFocus } from './roving';
import { timeout } from './schedule';
import { boxOf, type ToolCardControl } from './tool-card';
import { toolDescription } from './ToolCard';

export interface FamilyMenuProps {
  readonly family: ToolFamily;
  /** The tool the family's button shows. */
  readonly current: ToolId | undefined;
  /** The family's button: the menu opens beside it and gives the focus back to it. */
  readonly from: HTMLElement;
  /** Opened by a press or a key: it takes the focus. Else it closes when the mouse leaves it. */
  readonly kept: boolean;
  readonly horizontal: boolean;
  readonly card: ToolCardControl | undefined;
  /** A kept tool card is open over the menu: Escape and presses are the card's. */
  readonly cardHeld: boolean;
  readonly onChoose: (id: ToolId) => void;
  readonly onClose: () => void;
}

/** In the menu, on the button it came from or in a tool card. */
function inside(target: EventTarget | null, menu: HTMLElement | null, from: HTMLElement): boolean {
  if (!(target instanceof Element)) return false;
  return (
    menu?.contains(target) === true ||
    from.contains(target) ||
    target.closest('.tool-card') !== null
  );
}

/**
 * Escape closes the menu and returns the focus. A press elsewhere closes it and is not swallowed:
 * a press on the canvas is still the tool's pick. A resize closes it, since its place is gone.
 */
function useDismissal(p: FamilyMenuProps, ref: RefObject<HTMLElement | null>) {
  const latest = useRef(p);
  latest.current = p;
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || latest.current.cardHeld) return;
      e.preventDefault();
      e.stopPropagation();
      latest.current.onClose();
      if (latest.current.kept) latest.current.from.focus({ preventScroll: true });
      latest.current.card?.close();
    };
    const press = (e: PointerEvent) => {
      if (!inside(e.target, ref.current, latest.current.from)) latest.current.onClose();
    };
    const resize = () => {
      latest.current.onClose();
    };
    window.addEventListener('keydown', key, true);
    window.addEventListener('pointerdown', press, true);
    window.addEventListener('resize', resize);
    return () => {
      window.removeEventListener('keydown', key, true);
      window.removeEventListener('pointerdown', press, true);
      window.removeEventListener('resize', resize);
    };
  }, [ref]);
}

/** A menu the mouse opened closes when the mouse has left it, its button and its card. */
function useMouseLeave(p: FamilyMenuProps, ref: RefObject<HTMLElement | null>) {
  const latest = useRef(p);
  latest.current = p;
  const { kept } = p;
  useEffect(() => {
    if (kept) return;
    const leave = new PointerLeave(timeout, () => {
      // A card kept meanwhile holds the menu: the next move decides again.
      if (latest.current.cardHeld) return;
      latest.current.card?.close();
      latest.current.onClose();
    });
    const move = (e: PointerEvent) => {
      if (latest.current.cardHeld || inside(e.target, ref.current, latest.current.from))
        leave.over('menu');
      else {
        const palette = e.target instanceof Element && e.target.closest('.palette') !== null;
        leave.over(palette ? 'palette' : 'outside');
      }
    };
    window.addEventListener('pointermove', move, true);
    return () => {
      leave.stop();
      window.removeEventListener('pointermove', move, true);
    };
  }, [kept, ref]);
}

/**
 * The tools of a palette button (ADR-0315): beside the palette, or above the strip of a phone.
 * Each row has the tool's icon, name and key, and the tool card on hover, focus, a right click
 * or a held touch. It closes before the next pick, so it hides no point.
 */
export function FamilyMenu(p: FamilyMenuProps) {
  const { family, from, horizontal, card } = p;
  const ref = useRef<HTMLDivElement>(null);
  const [place, setPlace] = useState<{ left: number; top: number } | null>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (el === null) return;
    const view = { width: window.innerWidth, height: window.innerHeight };
    setPlace(placeCard(boxOf(from), { width: el.offsetWidth, height: el.offsetHeight }, view));
  }, [from]);
  const focused = place !== null && p.kept;
  useEffect(() => {
    // A hidden element takes no focus: wait for the place. The mouse alone moves no focus.
    if (!focused) return;
    const rows = ref.current;
    const row = rows?.querySelector<HTMLElement>('[aria-checked="true"]');
    (row ?? rows?.querySelector<HTMLElement>('button'))?.focus({ preventScroll: true });
  }, [focused]);
  useDismissal(p, ref);
  useMouseLeave(p, ref);
  const back = horizontal ? 'ArrowDown' : 'ArrowLeft';
  return (
    <div
      ref={ref}
      className="family-menu"
      role="menu"
      aria-label={family.label}
      style={place ?? { visibility: 'hidden', left: 0, top: 0 }}
      onKeyDown={(e) => {
        if (e.key === back) {
          e.preventDefault();
          p.onClose();
          from.focus({ preventScroll: true });
        } else roveFocus(e, horizontal, 'button[data-variant]');
      }}
      onBlur={(e) => {
        if (e.relatedTarget !== null && !inside(e.relatedTarget, ref.current, from)) p.onClose();
      }}
    >
      <div className="family-title" aria-hidden="true">
        {family.label}
      </div>
      <div className="family-rows" role="presentation">
        {family.tools.map((t) => (
          <MenuRow
            key={t.id}
            tool={t}
            checked={t.id === p.current}
            card={card}
            onChoose={() => {
              if (card?.takeClick() === true) return;
              // The focus goes back first: a tool that opens a field takes it from there.
              from.focus({ preventScroll: true });
              card?.close();
              p.onChoose(t.id);
            }}
          />
        ))}
      </div>
    </div>
  );
}

function MenuRow({
  tool: t,
  checked,
  card,
  onChoose,
}: {
  readonly tool: ToolUI;
  readonly checked: boolean;
  readonly card: ToolCardControl | undefined;
  readonly onChoose: () => void;
}) {
  return (
    <button
      type="button"
      role="menuitemradio"
      className="tool family-row"
      data-variant={t.id}
      tabIndex={-1}
      aria-checked={checked}
      aria-description={toolDescription(t)}
      {...card?.bind(t.id)}
      onClick={onChoose}
    >
      <ToolIcon tool={t.id} />
      <span className="name">{t.label}</span>
      <kbd className="kbd" aria-hidden="true">
        {keyCap(t.key)}
      </kbd>
    </button>
  );
}
