import { HeaderIcon } from './HeaderIcon';

/** The one way to close a card, a panel or a dialog from its corner (ADR-0278). */
export function CloseButton(p: {
  /** The button's name: what it closes. */
  readonly label: string;
  readonly title?: string;
  readonly className?: string;
  readonly onClick: () => void;
}) {
  return (
    <button
      type="button"
      className={`btn-ghost btn-icon${p.className === undefined ? '' : ` ${p.className}`}`}
      aria-label={p.label}
      {...(p.title === undefined ? {} : { title: p.title })}
      onClick={p.onClick}
    >
      <HeaderIcon name="close" />
    </button>
  );
}
