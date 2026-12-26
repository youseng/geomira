import { useState } from 'react';
import { downloadText } from './backup';

/** A damaged revision may contain the only copy of a private note. Preserve the original text. */
export function OriginalDownload({ text }: { text: string }) {
  const [error, setError] = useState<string | null>(null);
  return (
    <div className="original-download">
      <button
        type="button"
        onClick={() => {
          try {
            downloadText(text, 'geomira-original.txt');
            setError(null);
          } catch (e) {
            setError(String(e));
          }
        }}
      >
        Download original text
      </button>{' '}
      This file may include private notes.
      {error !== null && <p role="alert">Download failed. {error}</p>}
    </div>
  );
}
