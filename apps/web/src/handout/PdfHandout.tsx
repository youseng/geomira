import { useCallback, useState } from 'react';
import { DEFAULT_SIZE } from '@geomira/export/frame';
import type { Size } from '@geomira/scene/viewport';
import type { EditorStore } from '../store';
import { Modal } from '../Modal';
import { HandoutPreview } from './HandoutPreview';
import { useHandout } from './use-handout';
import { handoutSnapshot } from './views';
import { PageControls } from './PageControls';
import { SectionControls } from './SectionControls';
import './handout.css';

export interface PdfProps {
  store: EditorStore;
  size: Size | null;
  problem: string | undefined;
  onClose: () => void;
}
export function PdfHandout({ store, size, problem, onClose }: PdfProps) {
  const [snap] = useState(() => handoutSnapshot(store.getSnapshot()));
  const model = useHandout(store, snap, size ?? DEFAULT_SIZE);
  const { sections, page, size: originalSize } = model.draft;
  const [status, setStatus] = useState<{ count: number; error: string; warnings: string[] }>({
    count: 0,
    error: 'Preparing preview…',
    warnings: [],
  });
  const report = useCallback((count: number, error: string, warnings: string[]) => {
    setStatus({ count, error, warnings });
  }, []);
  return (
    <Modal title="PDF handout" className="pdf-dialog" onClose={onClose}>
      <PrintBar count={status.count} disabled={!!status.error || !!problem} onClose={onClose} />
      {problem ? (
        <p role="alert">{problem}</p>
      ) : (
        <div className="pdf-workspace">
          <aside className="pdf-settings" aria-label="Handout settings">
            <p className="pdf-hint">
              Click a section on the page to edit its export copy. Changes stay in this tab while
              the source document is the same.
            </p>
            <PageControls value={page} change={model.pageChange} />
            <SectionControls
              sections={sections}
              {...model}
              state={snap.state}
              size={originalSize}
            />
            <Warnings warnings={status.warnings} />
          </aside>
          <HandoutPreview
            sections={sections}
            page={page}
            size={originalSize}
            state={snap.state}
            select={model.select}
            pan={model.pan}
            resize={model.resize}
            report={report}
          />
          {status.error && (
            <p className="pdf-error" role="alert">
              {status.error}
            </p>
          )}
        </div>
      )}
    </Modal>
  );
}

function PrintBar({
  count,
  disabled,
  onClose,
}: {
  count: number;
  disabled: boolean;
  onClose: () => void;
}) {
  return (
    <div className="pdf-bar">
      <div>
        <h2>PDF handout</h2>
        <span>
          {count} {count === 1 ? 'page' : 'pages'}
        </span>
      </div>
      <div className="actions">
        <button
          disabled={disabled}
          className="btn-primary pdf-print-button"
          onClick={() => {
            window.print();
          }}
        >
          Print / Save PDF…
        </button>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

function Warnings({ warnings }: { warnings: string[] }) {
  return (
    warnings.length > 0 && (
      <details>
        <summary>Diagram warnings</summary>
        {warnings.map((w, i) => (
          <p key={i}>{w}</p>
        ))}
      </details>
    )
  );
}
