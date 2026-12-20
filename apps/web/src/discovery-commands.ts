/** Workspace actions, separate from tools that take picks or create constructions (ADR-0111). */
import { useCallback, useLayoutEffect, useState } from 'react';
import { searchWords } from '@geomira/editor/tool-search';
import type { DiscoveryRuns } from './discovery-runs';
import { DISCOVERY } from './features';
import { modalOwnsInteraction } from './Modal';
import type { EditorStore } from './store';

export type SearchJob = 'find' | 'hunt';
export type Discover = (job: SearchJob) => void;
export interface DiscoveryAction {
  readonly id: SearchJob;
  readonly label: string;
  readonly short: string;
  readonly help: string;
  readonly aliases: readonly string[];
}

export const DISCOVERY_ACTIONS: readonly DiscoveryAction[] = DISCOVERY
  ? [
      {
        id: 'find',
        label: 'What is special?',
        short: 'Find facts',
        help: 'Look for relationships that survive small changes to this figure.',
        aliases: ['discover', 'discovery', 'special', 'relations'],
      },
      {
        id: 'hunt',
        label: 'Special positions',
        short: 'Find positions',
        help: 'Move one input to make a new relationship hold. Preview the change.',
        aliases: ['discovery', 'positions'],
      },
    ]
  : [];

/** Only a complete, standalone command may start a search. Assignments still go to the parser. */
export function discoveryCommand(line: string): SearchJob | undefined {
  if (!DISCOVERY) return undefined;
  switch (line.trim().toLowerCase()) {
    case 'find':
    case 'discover':
      return 'find';
    case 'hunt':
      return 'hunt';
    default:
      return undefined;
  }
}

export function discoveryMatches(query: string): readonly DiscoveryAction[] {
  const q = searchWords(query).replace(/\?$/u, '');
  if (q.length < 2) return [];
  // Short prefixes like "po" and "dis" still lead to Point and Distance.
  return DISCOVERY_ACTIONS.filter(
    (a) =>
      a.id === q ||
      [a.label, a.short].some((name) => searchWords(name).startsWith(q)) ||
      (q.length >= 4 && a.aliases.some((name) => name.startsWith(q))),
  );
}

/** Search, palette and command bar open one panel. Focus survives the end of the job. */
export function useDiscover(
  store: EditorStore,
  searches: DiscoveryRuns,
  showTab: (tab: 'Objects') => void,
  dismissGuide: () => void,
  enabled: boolean,
): Discover | undefined {
  useLayoutEffect(() => {
    searches.setSearchEnabled(enabled);
  }, [enabled, searches]);
  const [focus, setFocus] = useState<{ job: SearchJob }>();
  useLayoutEffect(() => {
    if (focus === undefined || modalOwnsInteraction()) return;
    const target = document.querySelector<HTMLButtonElement>(
      `#figure-panel-body [data-discovery-start="${focus.job}"]`,
    );
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }, [focus]);
  const start = useCallback<Discover>(
    (job) => {
      if (!DISCOVERY || modalOwnsInteraction()) return;
      showTab('Objects');
      dismissGuide();
      if (searches.getSnapshot()[job]?.status !== 'running') searches[job](store.current().doc);
      setFocus({ job });
    },
    [dismissGuide, searches, showTab, store],
  );
  return enabled && DISCOVERY ? start : undefined;
}
