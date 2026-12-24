import type { ownNumbers } from '@geomira/editor/own-tool';
import type { EditorStore } from './store';

/** A field for each number an own tool asks for (ADR-0280), beside its prompt. */
export function OwnNumbers(p: {
  readonly numbers: ReturnType<typeof ownNumbers>;
  readonly store: EditorStore;
}) {
  return p.numbers.map((n) => (
    <label key={n.name} className="tool-value">
      {n.name}
      <input
        type="text"
        size={6}
        value={n.text}
        onChange={(e) => {
          p.store.apply({ kind: 'toolValue', name: n.name, value: e.target.value });
        }}
      />
    </label>
  ));
}
