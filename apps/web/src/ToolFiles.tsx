import { useRef } from 'react';
import { mergeTools, printLibrary, readLibrary } from '@geomira/editor/tool-library';
import { downloadText } from './backup';
import { LARGE_FILE_BYTES } from './document-file';
import { useShelf, type ToolShelf } from './my-tools';

const list = (names: readonly string[]): string => names.join(', ');

/** Adds the tools of a file to the shelf; what happened, in a sentence. */
async function addFrom(file: File, shelf: ToolShelf): Promise<string> {
  if (file.size > LARGE_FILE_BYTES) return `${file.name} is too large for a file of tools.`;
  const { library: found, problems } = readLibrary(await file.text(), shelf.registry);
  const some = problems === 0 ? '' : ' Some lines of the file could not be read.';
  if (found.length === 0) return `${file.name} has no tools.${some}`;
  const merged = mergeTools(shelf.get().library, found, shelf.registry);
  const kept = shelf.change(() => ({ ok: true, library: merged.library }));
  const added =
    merged.added.length > 0
      ? `Added ${list(merged.added)}.`
      : merged.refused.length === 0
        ? 'You have all of these tools already.'
        : 'Nothing was added.';
  const refused = merged.refused.map((r) => ` ${r.name}: ${r.reason}.`).join('');
  return `${added}${refused}${some}${kept.ok ? '' : ` ${kept.reason}.`}`;
}

/** Tools as a file: saving the list, and adding those of a file or of any saved figure (ADR-0281). */
export function ToolFiles(p: {
  readonly shelf: ToolShelf;
  readonly onSaid: (text: string) => void;
}) {
  const { shelf, onSaid } = p;
  const { library } = useShelf(shelf);
  const input = useRef<HTMLInputElement>(null);
  return (
    <div className="actions tool-files">
      <input
        ref={input}
        type="file"
        accept=".geo,text/plain"
        aria-label="Add tools from a file"
        hidden
        onChange={(e) => {
          const file = e.target.files?.[0];
          e.target.value = '';
          if (file === undefined) return;
          addFrom(file, shelf).then(onSaid, () => {
            onSaid(`${file.name} could not be read.`);
          });
        }}
      />
      <button type="button" onClick={() => input.current?.click()}>
        Add tools from a file…
      </button>
      {library.length > 0 && (
        <button
          type="button"
          onClick={() => {
            downloadText(printLibrary(library), 'my-tools.geo');
          }}
        >
          Save my tools to a file
        </button>
      )}
    </div>
  );
}
