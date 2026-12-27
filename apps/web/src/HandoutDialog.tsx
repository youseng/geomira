import { useEffect, useState } from 'react';
import type { PdfProps, PdfHandout } from './handout/PdfHandout';
import { Modal } from './Modal';

/** Load the printable article and its typefaces only when first requested. */
export function HandoutDialog(props: PdfProps) {
  const [Composer, setComposer] = useState<typeof PdfHandout | null>(null);
  const [error, setError] = useState(false);
  useEffect(() => {
    let active = true;
    void import('./handout/PdfHandout').then(
      ({ PdfHandout }) => {
        if (active) setComposer(() => PdfHandout);
      },
      () => {
        if (active) setError(true);
      },
    );
    return () => {
      active = false;
    };
  }, []);
  if (Composer) return <Composer {...props} />;
  return (
    <Modal title="PDF handout" className="pdf-handout" onClose={props.onClose}>
      <p role="status">
        {error
          ? 'The handout preview could not load. Close and reopen it to retry.'
          : 'Preparing preview…'}
      </p>
      <div className="actions actions-end">
        <button onClick={props.onClose}>Close</button>
      </div>
    </Modal>
  );
}
