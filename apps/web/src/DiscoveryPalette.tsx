import { assertNever } from '@geomira/num/assert';
import { DISCOVERY_ACTIONS, type Discover, type SearchJob } from './discovery-commands';
import { dot, guide, resultDot, resultPath } from './icon-parts';

function symbol(job: SearchJob) {
  switch (job) {
    case 'find':
      return (
        <>
          <circle cx="10" cy="10" r="7.5" />
          <path d="M15.4 15.4L21 21" strokeWidth="2.4" />
          {resultPath('M5 12.5L15 7.5')}
          {dot(6, 12, 1.5)}
          {dot(14, 8, 1.5)}
          {resultDot(10, 10, 1.9)}
        </>
      );
    case 'hunt':
      return (
        <>
          {guide('M4 18L7 4L20 18')}
          <path d="M4 18H20" />
          {dot(4, 18)}
          {dot(20, 18)}
          {dot(7, 4, 1.5)}
          {resultPath('M4 18L12 5L20 18M6.5 10.5L9.5 12.5M14.5 12.5L17.5 10.5')}
          {resultDot(12, 5)}
        </>
      );
    default:
      return assertNever(job, 'search');
  }
}

export function DiscoveryIcon({ job }: { job: SearchJob }) {
  return (
    <svg
      className="icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.55"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {symbol(job)}
    </svg>
  );
}

/** These are one-shot actions. Their buttons have names rather than tool shortcuts. */
export function DiscoveryPalette({
  onDiscover,
  stop,
  setFocus,
}: {
  onDiscover: Discover;
  stop: string | undefined;
  setFocus: (id: string) => void;
}) {
  return (
    <div className="pgrid discovery-picks">
      {DISCOVERY_ACTIONS.map(({ id, short, label, help }) => (
        <button
          key={id}
          type="button"
          className="tool"
          data-discovery={id}
          tabIndex={stop === id ? 0 : -1}
          title={label}
          aria-description={`${label} ${help}`}
          onFocus={(event) => {
            // A partially exposed button can take keyboard focus without scrolling the strip.
            const button = event.currentTarget;
            if (button.matches(':focus-visible'))
              button.parentElement?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
            setFocus(id);
          }}
          onClick={() => {
            onDiscover(id);
          }}
        >
          <DiscoveryIcon job={id} />
          <span>{short}</span>
        </button>
      ))}
    </div>
  );
}
