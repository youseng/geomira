import { useCallback, useEffect, useState } from 'react';
import type { CSSProperties, Dispatch, SetStateAction } from 'react';
import type { ToolId } from '@geomira/editor/tool-state';
import { toolFamily } from '@geomira/editor/tool-families';
import type { Tab } from './panel-types';
import {
  MAX_PINNED,
  MAX_RECENT,
  panelWidth,
  readWorkspace,
  toggled,
  writeWorkspace,
  type WorkspacePrefs,
} from './workspace-prefs';

/** The phone layout's widest screen, and the tablet's (ADR-0275). */
export const PHONE_MAX = 760;
export const TABLET_MAX = 1023;

function windowSize() {
  if (typeof window === 'undefined') return { width: 1440, height: 800 };
  return {
    width: window.innerWidth,
    height: window.visualViewport?.height ?? window.innerHeight,
  };
}

export function useViewport() {
  const [view, setView] = useState(windowSize);
  useEffect(() => {
    const update = () => {
      setView(windowSize());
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
/** Pins a tool to the quick bar or unpins it (ADR-0089); shows or hides the tools' names. */
function useToggles(setPrefs: Dispatch<SetStateAction<WorkspacePrefs>>) {
  const togglePin = useCallback(
    (id: string) => {
      setPrefs((old) => {
        const next = { ...old, pinned: toggled(old.pinned, id, MAX_PINNED) };
        writeWorkspace(next);
        return next;
      });
    },
    [setPrefs],
  );
  const toggleNames = useCallback(() => {
    setPrefs((old) => {
      const next = { ...old, toolNames: !old.toolNames };
      writeWorkspace(next);
      return next;
    });
  }, [setPrefs]);
  return { togglePin, toggleNames };
}
/** The table with `id` as its family's last tool; the same table when it already is. */
export function withUsed(
  used: WorkspacePrefs['used'],
  id: ToolId,
): Readonly<Record<string, string>> {
  const family = toolFamily(id);
  return family === undefined || used[family] === id ? used : { ...used, [family]: id };
}
function panelLayout(prefs: WorkspacePrefs, view: ReturnType<typeof windowSize>) {
  // Match workspace.css: the open palette and a 300 px minimum drawing column.
  const paletteWidth = prefs.toolNames ? 196 : 124;
  const fitPanel = (width: number) => panelWidth(width, view.width, paletteWidth + 300);
  const style: CSSProperties & Record<string, string> = {
    '--sidebar-width': `${String(fitPanel(prefs.width))}px`,
    '--palette-width': `${String(paletteWidth)}px`,
    '--workspace-height': `${String(view.height)}px`,
  };
  return { style, fitPanel };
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
  /** The tool its palette button shows from now on (ADR-0315), however it was chosen. */
  const rememberUsed = useCallback((id: ToolId) => {
    setPrefs((old) => {
      const used = withUsed(old.used, id);
      if (used === old.used) return old;
      const next = { ...old, used };
      writeWorkspace(next);
      return next;
    });
  }, []);
  const { togglePin, toggleNames } = useToggles(setPrefs);
  return {
    prefs,
    update,
    view,
    ...panelLayout(prefs, view),
    pan,
    setPan,
    guide,
    setGuide,
    dismissGuide,
    remember,
    togglePin,
    rememberUsed,
    toggleNames,
    toolsExpanded,
    setToolsExpanded,
  };
}
export type Workspace = ReturnType<typeof useWorkspace>;

/**
 * Keep the text component mounted when panels collapse or the phone sheet closes. On a phone
 * or a tablet every visit starts with the panels closed, so the drawing has the screen
 * (ADR-0275); on a wider screen the last choice is kept.
 */
export function usePanels(workspace: Workspace) {
  const [tab, setTab] = useState<Tab>('Text');
  const [open, setOpen] = useState(false);
  const showTab = useCallback(
    (t: Tab) => {
      setTab(t);
      setOpen(true);
      if (window.innerWidth > TABLET_MAX) workspace.update({ collapsed: false });
    },
    [workspace.update],
  );
  const toggleHelp = useCallback(() => {
    setTab((t) => (t === 'Help' ? 'Text' : 'Help'));
    setOpen(true);
    if (window.innerWidth > TABLET_MAX) workspace.update({ collapsed: false });
  }, [workspace.update]);
  const close = useCallback(() => {
    setOpen(false);
    if (window.innerWidth > TABLET_MAX) workspace.update({ collapsed: true });
  }, [workspace.update]);
  const expanded = workspace.view.width <= TABLET_MAX ? open : !workspace.prefs.collapsed;
  function showProblem() {
    // Keep the full drawing area on phones and tablets. The panels are one tap away.
    setTab('Write-up');
    if (window.innerWidth <= TABLET_MAX) setOpen(false);
    else workspace.update({ collapsed: false });
  }
  return { tab, open, expanded, showTab, showProblem, toggleHelp, close };
}
