import { useLayoutEffect, useRef } from 'react';
import { MenuItem } from './Menu';
import { schemeOf, useSchemeChoice } from './scheme';
import type { Workspace } from './workspace';

export function usePanelCeiling() {
  const ref = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const header = ref.current;
    const app = header?.closest<HTMLElement>('.app');
    if (!header || !app) return;
    const measure = () => {
      const box = header.getBoundingClientRect();
      app.style.setProperty('--top-controls-height', `${String(box.height)}px`);
      app.style.setProperty('--panel-ceiling', `${String(Math.max(0, box.bottom) + 4)}px`);
    };
    const observer = new ResizeObserver(measure);
    // The menus follow the outside edge. Padding can change at phone breakpoints
    // without moving that edge, even during WebKit's resize delivery.
    observer.observe(header, { box: 'border-box' });
    // At a breakpoint WebKit reports sizes with the old media rules first, then with the new
    // ones. A second report reaches only elements deeper than the first one's, so the page's
    // root, which resizes with every window, keeps the header and the canvas within reach
    // (else: "ResizeObserver loop completed with undelivered notifications").
    observer.observe(app, { box: 'border-box' });
    measure();
    app.addEventListener('scroll', measure, { passive: true });
    window.addEventListener('scroll', measure, { passive: true });
    return () => {
      observer.disconnect();
      app.removeEventListener('scroll', measure);
      window.removeEventListener('scroll', measure);
    };
  }, []);
  return ref;
}

/** Light, dark or as the device (ADR-0277). The menu stays open, so the choices can be compared. */
function ThemeChoice() {
  const { scheme, choose } = useSchemeChoice();
  return (
    <label>
      Theme
      <select
        value={scheme}
        onChange={(e) => {
          choose(schemeOf(e.target.value));
        }}
      >
        <option value="system">System</option>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>
    </label>
  );
}

function WorkspaceSettings({ workspace }: { workspace: Workspace }) {
  return (
    <fieldset className="workspace-settings">
      <legend>Settings</legend>
      <ThemeChoice />
      <label>
        <input
          type="checkbox"
          checked={workspace.prefs.wrapScript}
          onChange={(e) => {
            workspace.update({ wrapScript: e.target.checked });
          }}
        />
        Wrap script lines
      </label>
    </fieldset>
  );
}

/** Both searches share one local opt-in in More actions (ADR-0306). */
export function DiscoverySetting({ workspace }: { workspace: Workspace }) {
  return (
    <>
      <label>
        <input
          type="checkbox"
          checked={workspace.prefs.discoveryBeta}
          onChange={(e) => {
            workspace.update({ discoveryBeta: e.target.checked });
          }}
          aria-describedby="discovery-beta-help"
        />
        Discovery (beta)
      </label>
      <p id="discovery-beta-help" className="muted">
        What is special? · Special positions
      </p>
    </>
  );
}

export function WorkspaceActions({
  workspace,
  showPanels,
  hidePanels,
  close,
}: {
  workspace: Workspace;
  showPanels: () => void;
  hidePanels: () => void;
  close: () => void;
}) {
  return (
    <>
      <button
        type="button"
        aria-pressed={workspace.pan}
        onClick={() => {
          close();
          workspace.setPan(!workspace.pan);
          workspace.dismissGuide();
          if (workspace.view.width <= 760) hidePanels();
        }}
      >
        Pan canvas
      </button>
      <MenuItem close={close} onClick={showPanels}>
        Show panels
      </MenuItem>
      {workspace.view.height < 450 && (
        <button
          type="button"
          aria-expanded={workspace.toolsExpanded}
          onClick={() => {
            close();
            workspace.setToolsExpanded(!workspace.toolsExpanded);
          }}
        >
          Show all tools
        </button>
      )}
      <MenuItem
        close={close}
        onClick={() => {
          workspace.setGuide(!workspace.guide);
          if (workspace.view.width <= 760) hidePanels();
        }}
      >
        Getting started
      </MenuItem>
      <WorkspaceSettings workspace={workspace} />
    </>
  );
}
