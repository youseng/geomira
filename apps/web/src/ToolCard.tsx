import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from 'react';
import { keyCap } from '@geomira/editor/tool-groups';
import { toolForm } from '@geomira/editor/tool-form';
import type { ToolId } from '@geomira/editor/tool-state';
import { toolUI, type ToolUI } from '@geomira/editor/tools';
import { CloseButton } from './CloseButton';
import { placeCard } from './card-place';
import { ToolIcon } from './icons';
import { ToolDemo } from './ToolDemo';
import { toolSteps, type CardState } from './tool-card';
import { familyOf } from './available-tools';

/** The text a tool button is described by (its card's first lines, for screen readers). */
export function toolDescription(t: ToolUI): string {
  return `${t.label}: ${t.help} (key ${keyCap(t.key)})`;
}

/** A kept card closes on Escape (the focus goes back to its tool) and on a press elsewhere. */
function useDismiss(card: CardState, onClose: () => void, ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!card.sticky) return;
    ref.current?.querySelector<HTMLButtonElement>('button')?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      e.preventDefault();
      e.stopPropagation();
      onClose();
      card.from.focus();
    };
    const press = (e: PointerEvent) => {
      const t = e.target;
      if (t instanceof Node && (ref.current?.contains(t) === true || card.from.contains(t))) return;
      onClose();
    };
    window.addEventListener('keydown', key, true);
    window.addEventListener('pointerdown', press, true);
    return () => {
      window.removeEventListener('keydown', key, true);
      window.removeEventListener('pointerdown', press, true);
    };
  }, [card, onClose, ref]);
}

/** Where the tool sits; on a family's button, also how many more tools its menu has (ADR-0315). */
function CardFamily({ tool, button }: { tool: ToolUI; button: boolean }) {
  const family = familyOf(tool.id);
  if (family === undefined || family.tools.length < 2) return null;
  const more = family.tools.length - 1;
  return (
    <div className="tc-group">
      {family.label}
      {button && (
        <span className="tc-more">
          {` · ${String(more)} more ${more === 1 ? 'tool' : 'tools'} in the menu`}
        </span>
      )}
    </div>
  );
}

function CardBody({ tool, button }: { tool: ToolUI; button: boolean }) {
  const form = toolForm(tool);
  return (
    <>
      <div className="tc-head">
        <span className="tc-icon" aria-hidden="true">
          <ToolIcon tool={tool.id} />
        </span>
        <strong>{tool.label}</strong>
        <kbd aria-label={`key ${keyCap(tool.key)}`}>{keyCap(tool.key)}</kbd>
      </div>
      <CardFamily tool={tool} button={button} />
      <p className="tc-help">{tool.help}</p>
      <ToolDemo tool={tool.id} />
      {tool.steps.length + (tool.rest === undefined ? 0 : 1) > 0 && (
        <ol className="tc-steps" aria-label="Picks">
          {toolSteps(tool).map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ol>
      )}
      {form !== undefined && (
        <div className="tc-form">
          As text: <code>{form}</code>
        </div>
      )}
    </>
  );
}

export interface ToolCardProps {
  readonly card: CardState | null;
  readonly pinned: readonly string[];
  readonly hasQuick: boolean;
  readonly onUse: (id: ToolId) => void;
  readonly onPin: (id: ToolId) => void;
  readonly onClose: () => void;
}

/** A palette pick keeps its position. A jump to Quick is an explicit action (ADR-0101). */
function showQuick(card: CardState, close: () => void) {
  const palette = card.from.closest('.palette');
  if (palette === null) return;
  const items = [...palette.querySelectorAll<HTMLButtonElement>('button[data-quick]')];
  const button = items.find((item) => item.dataset['quick'] === card.tool) ?? items[0];
  if (button === undefined) return;
  close();
  palette.scrollTo(0, 0);
  button.focus();
}

/** The tool card (ADR-0089, tool-card.ts): next to its tool, inside the viewport. */
export function ToolCard(props: ToolCardProps) {
  const { card, pinned, hasQuick, onClose } = props;
  const ref = useRef<HTMLDivElement>(null);
  const [place, setPlace] = useState<{ left: number; top: number } | null>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (card === null || el === null) return;
    const view = { width: window.innerWidth, height: window.innerHeight };
    setPlace(placeCard(card.anchor, { width: el.offsetWidth, height: el.offsetHeight }, view));
  }, [card, hasQuick, pinned]);
  const tool = card === null ? undefined : toolUI(card.tool);
  if (card === null || tool === undefined) return null;
  return (
    <Card card={card} cardRef={ref} onClose={onClose}>
      <div
        ref={ref}
        className={`tool-card${card.sticky ? ' sticky' : ''}`}
        id="tool-card"
        role={card.sticky ? 'dialog' : 'tooltip'}
        aria-label={card.sticky ? `${tool.label} tool` : undefined}
        style={place === null ? { visibility: 'hidden', left: 0, top: 0 } : place}
      >
        <CardBody tool={tool} button={card.from.hasAttribute('data-family')} />
        {card.sticky && <CardActions {...props} card={card} />}
      </div>
    </Card>
  );
}

function CardActions({
  card,
  pinned,
  hasQuick,
  onUse,
  onPin,
  onClose,
}: ToolCardProps & { card: CardState }) {
  return (
    <div className="tc-actions">
      <button
        type="button"
        className="tb small-tb btn-primary"
        onClick={() => {
          onClose();
          onUse(card.tool);
        }}
      >
        Use tool
      </button>
      <button
        type="button"
        className="tb small-tb"
        onClick={() => {
          onPin(card.tool);
        }}
      >
        {pinned.includes(card.tool) ? 'Unpin from quick bar' : 'Pin to quick bar'}
      </button>
      <CloseButton label="Close" onClick={onClose} />
      {hasQuick && card.from.hasAttribute('data-tool') && (
        <button
          type="button"
          className="tb small-tb tc-quick"
          onClick={() => {
            showQuick(card, onClose);
          }}
        >
          Show quick bar
        </button>
      )}
    </div>
  );
}

function Card(p: {
  card: CardState;
  cardRef: RefObject<HTMLElement | null>;
  onClose: () => void;
  children: ReactNode;
}) {
  useDismiss(p.card, p.onClose, p.cardRef);
  return p.children;
}
