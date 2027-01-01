import type { ReactNode } from 'react';
import { useExampleBrowser } from './ExampleBrowser';
import { CLAIM_TESTING } from './features';
import { FORMATS, type ExportFormat } from '@geomira/export/formats';
import { SINGLE_FILE, SITE_URL } from './build-info';
import { VERSION_LABEL } from './version';
import { draftPress } from './draft-press';
import { usePresent } from './present/Host';
import { HeaderIcon } from './HeaderIcon';
import { usePanelCeiling } from './WorkspaceActions';
import { SrOnly } from './icons';
import { ClaimBox, type ClaimBoxHost } from './ClaimBox';
import { Menu, MenuItem } from './Menu';
import { GuideLink } from './GuideLink';

export interface HeaderProps {
  /** The tool search. A phone has it beside the command bar instead (ADR-0275). */
  readonly search?: ReactNode;
  readonly panels?: { readonly expanded: boolean; readonly toggle: () => void };
  readonly discoverySetting?: ReactNode;
  readonly workspaceActions?: (close: () => void) => ReactNode;
  readonly persistence?: ReactNode;
  readonly documents?: ReactNode;
  readonly canUndo: boolean;
  readonly canRedo: boolean;
  readonly stats: boolean;
  readonly onExample: (id: string) => void;
  readonly onFit: () => void;
  readonly onUndo: () => void;
  readonly onRedo: () => void;
  readonly onHandout: () => void;
  /** Opens the user's own tools (ADR-0280). */
  readonly onTools: () => void;
  readonly onShare: () => void;
  readonly onReport: () => void;
  readonly onExport: (format: ExportFormat) => void;
  readonly onMeasure: () => void;
  /** The claim box: adds a claim and tests it, completes it, says what it could not read. */
  readonly claimBox: ClaimBoxHost;
  readonly onStats: (on: boolean) => void;
  readonly onHelp: () => void;
}

/** The brand: one heading "Geomira"; the logotype (upright "Geom", italic "ira") is CSS. */
function Brand() {
  return (
    <div className="brand" title={`Geomira ${VERSION_LABEL}`}>
      <h1>Geomira</h1>
      <HeaderIcon name="mark" />
    </div>
  );
}

function History(p: HeaderProps) {
  return (
    <>
      <button
        type="button"
        className="tb icon"
        disabled={!p.canUndo}
        onClick={p.onUndo}
        title="Undo (Ctrl+Z)"
      >
        <HeaderIcon name="undo" />
        <SrOnly>Undo</SrOnly>
      </button>
      <button
        type="button"
        className="tb icon"
        disabled={!p.canRedo}
        onClick={p.onRedo}
        title="Redo (Ctrl+Shift+Z)"
      >
        <HeaderIcon name="redo" />
        <SrOnly>Redo</SrOnly>
      </button>
    </>
  );
}

function PresentButton({ close }: { close?: () => void }) {
  const entry = usePresent();
  if (!entry || entry.phone !== (close !== undefined)) return null;
  return (
    <button
      type="button"
      className={close ? 'present-item' : 'tb present-trigger'}
      title="Present"
      aria-label="Present"
      disabled={entry.disabled}
      {...draftPress(entry.hold)}
      data-draft-anchor
      onMouseDown={(event) => {
        event.preventDefault();
      }}
      onClick={() => {
        close?.();
        entry.begin();
      }}
    >
      {!close && <HeaderIcon name="present" />}
      <span>Present</span>
    </button>
  );
}

function ViewMenu(p: HeaderProps) {
  const entry = usePresent();
  return (
    <Menu
      label="View"
      glyph="view"
      title="View and workspace"
      holdDraft={entry?.phone ? entry.hold : undefined}
    >
      {(close) => (
        <>
          <PresentButton close={close} />
          <MenuItem onClick={p.onFit} close={close} kbd="0">
            Fit the figure
          </MenuItem>
          <hr />
          {p.workspaceActions?.(close)}
        </>
      )}
    </Menu>
  );
}

function ExamplesButton({ browse }: { browse: () => void }) {
  const entry = usePresent();
  return (
    <button
      type="button"
      className="tb examples-trigger"
      {...draftPress(entry?.hold)}
      data-draft-anchor
      onMouseDown={(event) => {
        event.preventDefault();
      }}
      title="Browse contest problems, lessons and other examples"
      aria-haspopup="dialog"
      onClick={(event) => {
        // WebKit need not focus a clicked button. Give Escape a consistent return target.
        event.currentTarget.focus({ preventScroll: true });
        browse();
      }}
    >
      <HeaderIcon name="book" />
      Contest Problems
    </button>
  );
}

function ExportMenu(p: HeaderProps) {
  return (
    <Menu label="Export" glyph="export" title="Export and share">
      {(close) => (
        <>
          {FORMATS.map((f) => (
            <MenuItem
              key={f.format}
              onClick={() => {
                p.onExport(f.format);
              }}
              close={close}
            >
              {f.label}
            </MenuItem>
          ))}
          <hr />
          <MenuItem onClick={p.onHandout} close={close}>
            PDF handout…
          </MenuItem>
          <MenuItem onClick={p.onShare} close={close}>
            Share .geo file
          </MenuItem>
        </>
      )}
    </Menu>
  );
}

/** Sharing has its own button (ADR-0275). On a phone it is only in the Export menu. */
function ShareButton({ onShare }: { onShare: () => void }) {
  return (
    <button type="button" className="tb share-trigger" title="Share the figure" onClick={onShare}>
      <HeaderIcon name="share" />
      Share
    </button>
  );
}

function MoreMenu(p: HeaderProps) {
  return (
    <Menu label="More actions" glyph="more" title="More actions" iconOnly>
      {(close) => (
        <>
          {p.discoverySetting && (
            <>
              {p.discoverySetting}
              <hr />
            </>
          )}
          <MenuItem onClick={p.onTools} close={close}>
            My tools
          </MenuItem>
          <MenuItem onClick={p.onHelp} close={close} kbd="?">
            Shortcuts and tools
          </MenuItem>
          <GuideLink inMenu />
          <a className="menu-link" href={SINGLE_FILE ? `${SITE_URL}about.html` : 'about.html'}>
            About Geomira <small className="menu-version">{VERSION_LABEL}</small>
          </a>
          <a
            className="menu-link"
            href={SINGLE_FILE ? `${SITE_URL}docs/language.html` : 'docs/language.html'}
            target="_blank"
            rel="noreferrer"
          >
            Language reference
          </a>
          <hr />
          <label>
            <input
              type="checkbox"
              checked={p.stats}
              onChange={(e) => {
                p.onStats(e.target.checked);
              }}
            />
            Show object counts
          </label>
          <MenuItem onClick={p.onMeasure} close={close}>
            Measure frame time
          </MenuItem>
          <MenuItem onClick={p.onReport} close={close} title="For a bug report">
            Debug report
          </MenuItem>
        </>
      )}
    </Menu>
  );
}

function PanelToggle({ panels }: { panels: NonNullable<HeaderProps['panels']> }) {
  return (
    <button
      type="button"
      className="tb icon panel-toggle"
      aria-label="Figure panels"
      aria-controls="figure-panel-body"
      aria-expanded={panels.expanded}
      title={panels.expanded ? 'Close figure panels' : 'Open figure panels'}
      onClick={panels.toggle}
    >
      <HeaderIcon name="panels" />
    </button>
  );
}

/**
 * The top bar, in groups from left to right (ADR-0278): the figure and whether it is saved;
 * undo and redo; finding a tool; what to look at (examples, view, panels); sending it out.
 */
export function Header(p: HeaderProps) {
  const ref = usePanelCeiling();
  const { browse, dialog } = useExampleBrowser(p.onExample);
  return (
    <>
      <header className="topbar" ref={ref}>
        <div className="document-group">
          <Brand />
          {p.documents}
          {p.persistence}
        </div>
        <div className="history-group">
          <History {...p} />
        </div>
        {p.search}
        {CLAIM_TESTING && (
          <ClaimBox label="Claim to test" className="claim-form" host={p.claimBox} />
        )}
        <div className="header-actions">
          <ExamplesButton browse={browse} />
          <ViewMenu {...p} />
          <PresentButton />
          {p.panels && <PanelToggle panels={p.panels} />}
          <span className="bar-divider" />
          <ShareButton onShare={p.onShare} />
          <ExportMenu {...p} />
          <MoreMenu {...p} />
        </div>
      </header>
      {dialog}
    </>
  );
}
