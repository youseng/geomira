import { useMemo } from 'react';
import type { CommandDef } from '@geomira/kernel/document';
import type { EditorEnv } from '@geomira/editor/state';
import { sameDefinition } from '@geomira/editor/own-tool';
import { toolExamples } from '@geomira/editor/tool-examples';
import type { Library } from '@geomira/editor/tool-library';
import { ToolPicture } from './ToolPicture';

/** Ready-made tools with a picture each, to add to one's own (ADR-0281). */
export function ToolExamples(p: {
  readonly env: EditorEnv;
  readonly library: Library;
  readonly onAdd: (def: CommandDef, all: Library) => void;
}) {
  const { env, library } = p;
  const examples = useMemo(() => toolExamples(env.registry), [env]);
  const all = useMemo(() => examples.map((e) => e.def), [examples]);
  return (
    <section aria-label="Examples">
      <h3>Examples</h3>
      <p className="maker-hint">Add one and use it, or change it to see how it is made.</p>
      <ul className="tool-examples">
        {examples.map(({ title, def }) => {
          const have = library.some((c) => c.name === def.name && sameDefinition(c, def));
          return (
            <li key={def.name}>
              <ToolPicture def={def} commands={all} env={env} />
              <strong>{title}</strong>
              <span>{def.about}</span>
              <button
                type="button"
                disabled={have}
                aria-label={have ? `${title} is in your tools` : `Add ${title}`}
                onClick={() => {
                  p.onAdd(def, all);
                }}
              >
                {have ? 'Added' : 'Add'}
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
