import type { MouseEventHandler, ReactNode } from 'react';
import {
  boardParameters,
  canReset,
  stepCount,
  type PresentAction,
  type PresentSession,
} from '@geomira/editor/present';
import { parameterChange } from '@geomira/editor/parameters';
import { ParameterControls } from '../ParameterControls';
import { HeaderIcon } from '../HeaderIcon';
import { ToolIcon, ZoomIcon } from '../icons';
import { screenColour } from '../theme';
import { TEXT_SIZES } from './camera';
import { BOARD_KEYS, BOARD_TOOLS, shortcut } from './keymap';
import { useFullScreen, type Preferences } from './preferences';
import { PENS, type TeachingTools } from './teaching';

interface Actions {
  readonly session: PresentSession;
  readonly act: (action: PresentAction) => void;
  readonly fit: () => void;
}

interface Props extends Actions {
  readonly projector: ReactNode;
  readonly options: Preferences;
  readonly tools: TeachingTools;
  readonly needsFit: boolean;
  readonly menu: boolean;
  readonly toggle: MouseEventHandler<HTMLButtonElement>;
  readonly phone: boolean;
  readonly idle: boolean;
}

function Pen({ tools, options, act, session }: Props) {
  return (
    <div className="present-pen" role="group" aria-label="Pen settings">
      {PENS.map(({ name, color }) => (
        <button
          type="button"
          key={color}
          title={name + ' pen'}
          aria-label={name + ' pen'}
          aria-pressed={tools.color === color}
          onClick={() => {
            tools.choose(color);
            act({ kind: 'tool', tool: 'pen' });
          }}
        >
          <span style={{ backgroundColor: screenColour(options.theme, color) }} />
        </button>
      ))}
      <button
        type="button"
        aria-label="Undo drawing"
        title="Undo drawing (Ctrl+Z)"
        disabled={!session.ink.length}
        onClick={() => {
          act({ kind: 'undoInk' });
        }}
      >
        <HeaderIcon name="undo" />
      </button>
    </div>
  );
}

const SYMBOLS = {
  move: <ToolIcon tool="move" />,
  pen: <ToolIcon tool="draw" />,
  laser: <HeaderIcon name="laser" />,
  focus: <HeaderIcon name="focus" />,
};

function Tools(p: Props) {
  const { session, act } = p;
  return (
    <div className="present-tools" role="group" aria-label="Tools">
      {BOARD_TOOLS.map((b) => (
        <button
          type="button"
          key={b.action}
          aria-pressed={session.tool === b.action}
          aria-label={b.help}
          title={b.help + ' (' + shortcut(b) + ')'}
          onClick={() => {
            act({ kind: 'tool', tool: b.action });
          }}
        >
          {SYMBOLS[b.action]}
        </button>
      ))}
      {session.tool === 'pen' && <Pen {...p} />}
      {session.tool === 'focus' && session.focus.length > 0 && (
        <button
          type="button"
          title="Clear focus"
          aria-label="Clear focus"
          onClick={() => {
            act({ kind: 'clearFocus' });
          }}
        >
          <HeaderIcon name="close" />
        </button>
      )}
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
      <ParameterControls
        rows={boardParameters(p.session)}
        adjust={(change) => {
          const checked = parameterChange(p.session.live, change);
          if (typeof checked === 'string') return checked;
          p.act({ kind: 'parameter', id: change.id, value: change.value });
          return undefined;
        }}
      />
      <Settings options={p.options} />
      <label title="Show the figure before the last drag">
        Ghost
        <input
          type="checkbox"
          checked={p.session.showGhost}
          onChange={(e) => {
            p.act({ kind: 'showGhost', value: e.target.checked });
          }}
        />
      </label>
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
      {p.tools.warning && (
        <p className="present-warning" role="status">
          {p.tools.warning}
        </p>
      )}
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
