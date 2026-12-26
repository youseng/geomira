import { discoveryCommand, type Discover } from './discovery-commands';
import { completionAvailable } from './available-tools';
import type { Size } from '@geomira/scene/viewport';
import { useMemo, useState, type RefObject } from 'react';
import { acceptCompletion, completions, type Completion } from '@geomira/editor/command';
import type { Diagnostic } from '@geomira/lang/diagnostic';
import { DiagnosticList } from './panels/TextPanel';
import type { EditorStore } from './store';
import { insertCompletion } from './native-completion';
import { useCompletionCaret } from './completion-caret';

export interface CommandBarProps {
  readonly store: EditorStore;
  readonly size?: Size | null;
  readonly onApplied?: () => void;
  readonly onDiscover: Discover | undefined;
  readonly inputRef: RefObject<HTMLInputElement | null>;
}

interface Feedback {
  readonly reason: string;
  readonly diagnostics: readonly Diagnostic[];
}

const BETA_OFF: Feedback = {
  reason: 'Turn on More actions (⋯) → Discovery (beta) to use this command.',
  diagnostics: [],
};

function runCommand(text: string, { store, size, onApplied, onDiscover }: CommandBarProps) {
  const search = discoveryCommand(text);
  if (search !== undefined) {
    if (!onDiscover) return BETA_OFF;
    onDiscover(search);
  } else {
    const r = store.command(text, size ?? undefined);
    if (r === undefined) return;
    if (r.kind !== 'edit') return { reason: r.reason, diagnostics: r.diagnostics };
    onApplied?.();
  }
  return null;
}

/** The command bar's state: the line, its cursor, the completions and the last error. */
function useCommandBar(props: CommandBarProps) {
  const { store, inputRef } = props;
  const [text, setText] = useState('');
  const restoreCaret = useCompletionCaret(text, inputRef);
  const [cursor, setCursor] = useState(0);
  const [active, setActive] = useState(0);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  // The completions show only while the bar has the focus (they stayed drawn after it left).
  const [focused, setFocused] = useState(false);
  const state = store.current();
  const list = useMemo(
    () =>
      text === '' ? [] : completions(state, text, cursor, store.env).filter(completionAvailable),
    [state, text, cursor, store],
  );
  const accept = (c: Completion) => {
    const r = acceptCompletion(text, cursor, c);
    insertCompletion(inputRef.current, r.cursor - c.insert.length, cursor, c.insert);
    restoreCaret(r.text, r.cursor);
    setText(r.text);
    setCursor(r.cursor);
  };
  const run = () => {
    const error = runCommand(text, props);
    if (error === undefined) return;
    setFeedback(error);
    if (error !== null) return;
    setText('');
    setCursor(0);
  };
  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.nativeEvent.isComposing) return;
    const chosen = list[active];
    if (e.key === 'Enter') run();
    else if (e.key === 'Tab' && chosen !== undefined) accept(chosen);
    else if (e.key === 'ArrowDown') setActive((a) => Math.min(a + 1, list.length - 1));
    else if (e.key === 'ArrowUp') setActive((a) => Math.max(a - 1, 0));
    else if (e.key === 'Escape') setText('');
    else return;
    e.preventDefault();
  };
  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value);
    setCursor(e.target.selectionStart ?? e.target.value.length);
    setActive(0);
    setFeedback(null);
  };
  // The cursor also moves without a change (arrows, Home, a click): completions follow it.
  const onSelect = (e: React.SyntheticEvent<HTMLInputElement>) => {
    const at = e.currentTarget.selectionStart ?? e.currentTarget.value.length;
    if (at !== cursor) {
      setCursor(at);
      setActive(0);
    }
  };
  const shown = focused ? list : [];
  return { text, list: shown, active, feedback, accept, onKey, onChange, onSelect, setFocused };
}

/**
 * The command bar (SPEC §15): type one statement of the language ("O = circumcenter(A, B,
 * C)", "claim …") or a tool's name; Enter runs it (packages/editor's runCommand: the same
 * parser as the text, one edit). Completions come from the registry, the objects, the
 * keywords and the tools: Tab or a click accepts, the arrows choose.
 */
export function CommandBar(props: CommandBarProps) {
  const c = useCommandBar(props);
  const { inputRef } = props;
  return (
    <div className="cmdbar">
      <span className="pr" aria-hidden="true">
        ›
      </span>
      <input
        ref={inputRef}
        type="text"
        aria-label="Command"
        placeholder="Command or construction — e.g.  points A B C  ·  M = midpoint(BC)   (press /)"
        spellCheck={false}
        autoComplete="off"
        value={c.text}
        onChange={c.onChange}
        onKeyDown={c.onKey}
        onSelect={c.onSelect}
        onKeyUp={c.onSelect}
        onFocus={() => {
          c.setFocused(true);
        }}
        onBlur={() => {
          c.setFocused(false);
        }}
      />
      {c.list.length > 0 && (
        <ul className="completions" role="listbox" aria-label="Completions">
          {c.list.map((x, i) => (
            <li
              key={`${x.kind}:${x.label}`}
              role="option"
              aria-selected={i === c.active}
              onMouseDown={(e) => {
                e.preventDefault();
                c.accept(x);
              }}
            >
              <span className="completion-label">{x.label}</span>{' '}
              <span className="muted">{x.detail}</span>
            </li>
          ))}
        </ul>
      )}
      {c.feedback !== null && !(c.feedback === BETA_OFF && props.onDiscover) && (
        <div className="command-error" role="alert">
          {c.feedback.diagnostics.length === 0 ? (
            <p>{c.feedback.reason}</p>
          ) : (
            <DiagnosticList items={c.feedback.diagnostics} />
          )}
        </div>
      )}
    </div>
  );
}
