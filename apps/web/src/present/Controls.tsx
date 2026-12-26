import type { MouseEventHandler, ReactNode } from 'react';
import {
  canReset,
  stepCount,
  type PresentAction,
  type PresentSession,
} from '@geomira/editor/present';
import { HeaderIcon } from '../HeaderIcon';
import { ToolIcon, ZoomIcon } from '../icons';
import { TEXT_SIZES } from './camera';
import { BOARD_KEYS, shortcut } from './keymap';
import { useFullScreen, type Preferences } from './preferences';

interface Actions {
  readonly session: PresentSession;
  readonly act: (action: PresentAction) => void;
  readonly fit: () => void;
}

interface Props extends Actions {
  readonly projector: ReactNode;
  readonly options: Preferences;
  readonly needsFit: boolean;
  readonly menu: boolean;
  readonly toggle: MouseEventHandler<HTMLButtonElement>;
  readonly phone: boolean;
  readonly idle: boolean;
}

function Tools({ session, act }: Actions) {
  return (
    <div className="present-tools" role="group" aria-label="Tools">
      <button
        type="button"
        aria-pressed={session.tool === 'move'}
        aria-label="Move"
        title="Move (V)"
        onClick={() => {
          act({ kind: 'tool', tool: 'move' });
        }}
      >
        <ToolIcon tool="move" />
      </button>
    </div>
  );
}

function Help() {
  return (
    <details className="present-help">
      <summary>Keyboard shortcuts</summary>
      <dl>
        {BOARD_KEYS.map((b) => (
          <div key={shortcut(b)}>
            <dt>{b.help}</dt>
            <dd>{shortcut(b)}</dd>
          </div>
        ))}
      </dl>
    </details>
  );
}

function Settings({ options }: { options: Preferences }) {
  return (
    <>
      <label>
        Theme
        <select
          value={options.scheme}
          onChange={(e) => {
            options.choose(e.target.value);
          }}
        >
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </select>
      </label>
      <label>
        Text size
        <select
          value={options.text}
          onChange={(e) => {
            const size = TEXT_SIZES.find((k) => k === Number(e.target.value));
            if (size) options.setText(size);
          }}
        >
          {TEXT_SIZES.map((k) => (
            <option key={k} value={k}>
              {k * 100}%
            </option>
          ))}
        </select>
      </label>
    </>
  );
}

function Menu(p: Props) {
  const screen = useFullScreen();
  return (
    <div className="present-menu" role="group" aria-label="Board options">
      {p.phone && <Tools {...p} />}
      <Settings options={p.options} />
      <label>
        Show saved drawing
        <input
          type="checkbox"
          checked={p.session.showSaved}
          onChange={(e) => {
            p.act({ kind: 'showSaved', value: e.target.checked });
          }}
        />
      </label>
      <button type="button" onClick={p.fit}>
        <ZoomIcon kind="fit" />
        Fit
      </button>
      {document.fullscreenEnabled && (
        <button type="button" aria-pressed={screen.active} onClick={screen.toggle}>
          Full screen
        </button>
      )}
      {screen.refused && <p role="status">Full screen is unavailable in this window.</p>}
      {p.projector}
      <Help />
      <button
        type="button"
        onClick={() => {
          p.act({ kind: 'blank' });
        }}
      >
        Exit
      </button>
    </div>
  );
}

/** No view names here, including in browser-native popups or accessible names. */
function Navigation({ session, act }: Actions) {
  const count = stepCount(session.baseline.doc);
  return (
    <>
      <button
        type="button"
        aria-label="Back"
        title="Back (←)"
        disabled={!session.step}
        onClick={() => {
          act({ kind: 'back' });
        }}
      >
        <HeaderIcon name="left" />
      </button>
      <select
        aria-label="View"
        title="Choose a view"
        value={session.step}
        onChange={(e) => {
          act({ kind: 'step', step: Number(e.target.value) });
        }}
      >
        {Array.from({ length: count }, (_, i) => (
          <option value={i} key={i}>
            {i + 1} / {count}
          </option>
        ))}
      </select>
      <button
        type="button"
        aria-label="Next"
        title="Next (→)"
        className="btn-primary"
        disabled={session.step === count - 1}
        onClick={() => {
          act({ kind: 'next' });
        }}
      >
        <HeaderIcon name="right" />
      </button>
    </>
  );
}

export function Controls(p: Props) {
  const reset = canReset(p.session);
  return (
    <div className="present-controls" data-dim={p.idle && !p.menu && !reset && !p.needsFit}>
      {!p.phone && <Tools {...p} />}
      {p.needsFit && !p.menu && (
        <button type="button" className="present-fit" onClick={p.fit}>
          <ZoomIcon kind="fit" />
          Fit
        </button>
      )}
      <div className="present-navigation" role="group" aria-label="Presentation controls">
        <button
          type="button"
          className="present-reset"
          title="Reset (R)"
          disabled={!reset}
          onClick={() => {
            p.act({ kind: 'reset' });
          }}
        >
          <HeaderIcon name="reset" />
          Reset
        </button>
        <Navigation {...p} />
        <button
          type="button"
          aria-label="Board menu"
          title="Board menu"
          aria-expanded={p.menu}
          onClick={p.toggle}
        >
          <HeaderIcon name="more" />
        </button>
      </div>
      {p.menu && <Menu {...p} />}
    </div>
  );
}

export function Blank({ resume, exit }: { resume: () => void; exit: () => void }) {
  return (
    <div className="present-blank">
      <button type="button" onClick={resume}>
        Back to the board
      </button>
      <button type="button" onClick={exit}>
        Return to editor
      </button>
    </div>
  );
}
