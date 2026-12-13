import { useCallback, useEffect, useState } from 'react';
import type { CSSProperties, Dispatch, SetStateAction } from 'react';
import type { Tab } from './panel-types';
import {
  MAX_FOLDED,
  MAX_PINNED,
  MAX_RECENT,
  panelWidth,
  readWorkspace,
  toggled,
  writeWorkspace,
  type WorkspacePrefs,
} from './workspace-prefs';

export function useViewport() {
  const [view, setView] = useState({ width: 1440, height: 800 });
  useEffect(() => {
    const update = () => {
      setView({
        width: window.innerWidth,
        height: window.visualViewport?.height ?? window.innerHeight,
      });
    };
    update();
    window.addEventListener('resize', update);
    window.visualViewport?.addEventListener('resize', update);
    return () => {
      window.removeEventListener('resize', update);
      window.visualViewport?.removeEventListener('resize', update);
    };
  }, []);
  return view;
}
/**
 * Pins a tool to the quick bar or unpins it (ADR-0089); folds a palette group to its heading or
 * opens it (ADR-0091).
 */
function useToggles(setPrefs: Dispatch<SetStateAction<WorkspacePrefs>>) {
  const toggle = useCallback(
    (key: 'pinned' | 'folded', id: string, max: number) => {
      setPrefs((old) => {
        const next = { ...old, [key]: toggled(old[key], id, max) };
        writeWorkspace(next);
        return next;
      });
    },
    [setPrefs],
  );
  const togglePin = useCallback(
    (id: string) => {
      toggle('pinned', id, MAX_PINNED);
    },
    [toggle],
  );
  const toggleFold = useCallback(
    (group: string) => {
      toggle('folded', group, MAX_FOLDED);
    },
    [toggle],
  );
  return { togglePin, toggleFold };
}
export function useWorkspace() {
  const [prefs, setPrefs] = useState(readWorkspace);
  const [pan, setPan] = useState(false);
  const [toolsExpanded, setToolsExpanded] = useState(false);
  const [guide, setGuide] = useState(false);
  const view = useViewport();
  const update = useCallback((patch: Partial<WorkspacePrefs>) => {
    setPrefs((old) => {
      const next = { ...old, ...patch };
      writeWorkspace(next);
      return next;
    });
  }, []);
  const dismissGuide = useCallback(() => {
    setGuide(false);
    update({ guideDismissed: true });
  }, [update]);
  const remember = useCallback((id: string) => {
    setPrefs((old) => {
      const recent = [id, ...old.recent.filter((x) => x !== id)].slice(0, MAX_RECENT);
      const next = { ...old, recent };
      writeWorkspace(next);
      return next;
    });
  }, []);
  const { togglePin, toggleFold } = useToggles(setPrefs);
  const style: CSSProperties & Record<string, string> = {
    '--sidebar-width': `${String(panelWidth(prefs.width, view.width))}px`,
    '--workspace-height': `${String(view.height)}px`,
  };
  return {
    prefs,
    update,
    view,
    style,
    pan,
    setPan,
    guide,
    setGuide,
    dismissGuide,
    remember,
    togglePin,
    toggleFold,
    toolsExpanded,
    setToolsExpanded,
  };
}
export type Workspace = ReturnType<typeof useWorkspace>;

/** Keep the text component mounted when panels collapse or the phone sheet closes. */
export function usePanels(workspace: Workspace) {
  const [tab, setTab] = useState<Tab>('Text');
  const [open, setOpen] = useState(false);
  const showTab = useCallback(
    (t: Tab) => {
      setTab(t);
      setOpen(true);
      workspace.update({ collapsed: false });
    },
    [workspace.update],
  );
  const toggleHelp = useCallback(() => {
    setTab((t) => (t === 'Help' ? 'Text' : 'Help'));
    setOpen(true);
    workspace.update({ collapsed: false });
  }, [workspace.update]);
  const close = useCallback(() => {
    setOpen(false);
    if (window.innerWidth > 760) workspace.update({ collapsed: true });
  }, [workspace.update]);
  const expanded = workspace.view.width <= 760 ? open : !workspace.prefs.collapsed;
  function showProblem() {
    // Keep the full drawing area on phones. The selected tab is one tap away.
    setTab('Write-up');
    if (window.innerWidth <= 760) setOpen(false);
    else workspace.update({ collapsed: false });
  }
  return { tab, open, expanded, showTab, showProblem, toggleHelp, close };
}
