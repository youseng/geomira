import { memo, useState } from 'react';
import { HeaderIcon } from '../HeaderIcon';
import { downloadText } from '../backup';
import { documentFileName } from '../document-file';
import { problemForWriteUp } from '../examples';
import type { EditorStore } from '../store';
import { useWriteUpEditor } from '../use-writeup-editor';
import '../writeup.css';

interface WriteUpProps {
  readonly store: EditorStore;
  readonly source: string;
  readonly active: boolean;
}

function MarkdownDownload({ store }: { store: EditorStore }) {
  const [error, setError] = useState('');
  function download() {
    try {
      downloadText(
        store.getSnapshot().writeUp,
        documentFileName(store.current().doc).replace(/\.geo$/u, '.md'),
      );
      setError('');
    } catch {
      setError('Markdown could not be downloaded. You can still copy the source.');
    }
  }
  return (
    <div>
      <button type="button" onClick={download}>
        <HeaderIcon name="download" />
        Download .md
      </button>
      {error && <p role="alert">{error}</p>}
    </div>
  );
}

function ProblemSource({ store, source }: Pick<WriteUpProps, 'store' | 'source'>) {
  const problem = problemForWriteUp(source);
  if (!problem) return null;
  const browsing = store.autosave.origin() === 'example';
  const moved = browsing ? problem.moved : undefined;
  const guide = browsing && problem.guide;
  return (
    <>
      {guide && <p className="writeup-message">{guide}</p>}
      {moved && (
        <p className="writeup-message">
          {problem.multiple
            ? moved + ' were placed numerically.'
            : moved + ' was placed numerically.'}{' '}
          Dragging can change the given conditions. See Text for the Move{' '}
          {problem.multiple ? 'commands.' : 'command.'}
        </p>
      )}
      <a className="writeup-paper" href={problem.paper} target="_blank" rel="noopener noreferrer">
        {problem.id.startsWith('isl-')
          ? 'Official IMO shortlist (includes solutions)'
          : 'Official IMO paper'}{' '}
        <span aria-hidden="true">↗</span>
      </a>
    </>
  );
}

export const WriteUpPanel = memo(function WriteUpPanel({ store, source, active }: WriteUpProps) {
  const editor = useWriteUpEditor(store, source, active);
  return (
    <div aria-hidden={!active} className="writeup">
      <div className="writeup-heading">
        <div className="segmented" role="group" aria-label="Writing mode">
          {(['Live', 'Source'] as const).map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={editor.mode === option}
              onClick={() => {
                editor.choose(option);
              }}
            >
              {option}
            </button>
          ))}
        </div>
        <MarkdownDownload store={store} />
      </div>
      <div ref={editor.host} className="writeup-surface" />
      {!editor.ready && (
        <textarea
          ref={editor.fallback}
          aria-label="Write-up source"
          spellCheck={false}
          placeholder="Write your solution…"
          value={source}
          onChange={(e) => {
            store.setWriteUp(e.currentTarget.value);
          }}
          onCompositionStart={() => {
            store.writeUpComposing = true;
          }}
          onCompositionEnd={(e) => {
            store.writeUpComposing = false;
            store.setWriteUp(e.currentTarget.value);
          }}
        />
      )}
      <ProblemSource store={store} source={source} />
      {editor.message && (
        <p className="writeup-message" role="status">
          {editor.message}
        </p>
      )}
    </div>
  );
});
