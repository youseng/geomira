import type { PlacementIssue } from './contest-placement';
import { snapBack } from './contest-snap';
import type { EditorStore } from './store';
import './placement.css';

interface Props {
  store: EditorStore;
  issue: PlacementIssue;
  dragging: boolean;
}

/** A persistent action on the canvas, even when Objects is closed. */
export function PlacementWarning({ issue, store, dragging }: Props) {
  function restore() {
    if (store.textDraft.unappliedText() !== null) {
      store.setNotice({
        tone: 'refusal',
        text: 'Apply or discard the Text draft before snapping back.',
      });
      return;
    }
    store.run(snapBack);
  }
  return (
    <section className="placement-warning" aria-label="Problem conditions">
      <div>
        <strong role="status">{issue.reason}</strong>
        <details>
          <summary title={issue.detail}>See conditions</summary>
          <div>{issue.detail}</div>
        </details>
      </div>
      {issue.dependencies.size > 0 && (
        <button
          type="button"
          className="btn-primary"
          disabled={dragging}
          onClick={restore}
          title="Restore the last valid positions. You can undo this."
        >
          Snap back
        </button>
      )}
    </section>
  );
}
