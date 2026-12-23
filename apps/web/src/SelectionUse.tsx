import type { ToolId } from '@geomira/editor/tool-state';
import { AVAILABLE_GROUPS } from './available-tools';

/**
 * "Use in…" (ADR-0275): the tools that take the selection as their first picks and then ask for
 * the rest, by palette group. Choosing one starts it with the selection picked (ADR-0064).
 */
export function SelectionUse({
  starts,
  onUse,
}: {
  readonly starts: readonly ToolId[];
  readonly onUse: (id: ToolId) => void;
}) {
  if (starts.length === 0) return null;
  const groups = AVAILABLE_GROUPS.map((g) => ({
    ...{ id: g.id, label: g.label },
    tools: g.tools.filter((t) => starts.includes(t.id)),
  })).filter((g) => g.tools.length > 0);
  return (
    <select
      className="sel-use"
      aria-label="Use the selection in a tool"
      title="Start a tool with the selection as its first picks"
      value=""
      onChange={(e) => {
        const id = starts.find((t) => t === e.target.value);
        if (id !== undefined) onUse(id);
      }}
    >
      <option value="">Use in…</option>
      {groups.map((g) => (
        <optgroup key={g.id} label={g.label}>
          {g.tools.map((t) => (
            <option key={t.id} value={t.id}>
              {t.label}
            </option>
          ))}
        </optgroup>
      ))}
    </select>
  );
}
