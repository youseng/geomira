import { toolValue, typedKey } from '@geomira/editor/claim-tool';
import type { ToolState } from '@geomira/editor/tool-state';
import type { ToolUI } from '@geomira/editor/tools';
import type { EditorStore } from './store';

/** Use the current field value at the last pick. The internal Claim tool
 * can ask for a scale and a degree offset independently (ADR-0301). */
export function ToolValueFields({
  store,
  tool,
  ts,
}: {
  readonly store: EditorStore;
  readonly tool: ToolUI;
  readonly ts: ToolState;
}) {
  return ([0, 1] as const).map((slot) => {
    const spec = toolValue(tool, ts, slot);
    if (!spec) return null;
    const key = typedKey(tool, ts, slot);
    const value = slot === 0 ? ts.value : (ts.typed[key] ?? spec.initial);
    return (
      <label key={key} className="tool-value">
        {spec.label}
        <input
          type={spec.integerRange ? 'number' : 'text'}
          inputMode={spec.integerRange ? 'numeric' : 'decimal'}
          min={spec.integerRange?.[0]}
          max={spec.integerRange?.[1]}
          step={spec.integerRange ? 1 : undefined}
          size={6}
          value={value}
          onChange={(e) => {
            store.apply({ kind: 'toolValue', value: e.target.value, slot });
          }}
        />
      </label>
    );
  });
}
