/**
 * The palette's "Point with condition" button (ADR-0087). It is not a picking tool: it writes
 * the start of a `such that` statement into the command bar (`P on  such that `, or with the
 * selected line or circle filled in) and puts the cursor where the user types next; Enter
 * runs it through the command bar, the same code path as typing it, with its notice.
 */
import type { RefObject } from 'react';
import { conditionTemplate } from '@geomira/editor/such-that-template';
import type { EditorState } from '@geomira/editor/state';
import { insertCompletion } from './native-completion';
import { SrOnly } from './icons';

const HELP =
  'Point with condition: a point on a segment, line, ray or circle such that a condition holds (e.g. P on BC such that ∠APB = 45°). Fills the command bar.';

/** A point on a segment with an angle mark at it: the drawing of the button. */
function ConditionIcon() {
  return (
    <svg
      className="icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <line x1="3" y1="19" x2="21" y2="19" />
      <line x1="6" y1="6" x2="13" y2="19" />
      <line x1="18" y1="6" x2="13" y2="19" />
      <path d="M10.8 15 A4.4 4.4 0 0 1 15.2 15" />
      <circle cx="13" cy="19" r="2.2" className="icon-accent" stroke="none" />
    </svg>
  );
}

export function ConditionTool({
  state,
  command,
}: {
  readonly state: EditorState;
  readonly command: RefObject<HTMLInputElement | null>;
}) {
  const fill = () => {
    const field = command.current;
    if (field === null) return;
    const t = conditionTemplate(state);
    insertCompletion(field, 0, field.value.length, t.text);
    field.setSelectionRange(t.cursor, t.cursor);
  };
  return (
    <div className="pgroup" role="group" aria-label="Condition">
      <h4 aria-hidden="true">Condition</h4>
      <div className="pgrid">
        <button
          type="button"
          className="tool"
          data-tool="such_that"
          tabIndex={-1}
          title={HELP}
          onClick={fill}
        >
          <ConditionIcon />
          <SrOnly>Point with condition</SrOnly>
        </button>
      </div>
    </div>
  );
}
