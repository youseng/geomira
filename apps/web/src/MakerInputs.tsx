import { INPUT_KINDS, type InputKind } from '@geomira/kernel/document';
import { emptyDocument } from '@geomira/kernel/document';
import { commandRows } from '@geomira/kernel/command-loop';
import { askForNumber, fixedNumbers } from '@geomira/kernel/command-make';
import { freshName } from '@geomira/editor/names';
import { draftOf, type DraftInput, type ToolDraft } from '@geomira/editor/tool-maker';
import { litText } from '@geomira/lang/print-expr';
import { CloseButton } from './CloseButton';
import type { MakerPart } from './maker-part';

const taken = (d: ToolDraft) => [...d.inputs, ...d.steps].map((x) => x.name);

/** The form with one more input of a kind: numbers go last, since only they can have a default. */
function withInput(d: ToolDraft, kind: InputKind): ToolDraft {
  const input: DraftInput = {
    name: freshName(emptyDocument(), kind, taken(d)),
    kind,
    value: kind === 'number' ? '2' : '',
  };
  const first = d.inputs.findIndex((i) => i.value !== '');
  const at = kind === 'number' || first < 0 ? d.inputs.length : first;
  return { ...d, inputs: [...d.inputs.slice(0, at), input, ...d.inputs.slice(at)] };
}

/** The usual value of a number the tool asks for. */
function Usually(p: { name: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="maker-default">
      usually
      <input
        type="text"
        aria-label={`Usual value of ${p.name}`}
        size={5}
        value={p.value}
        onChange={(e) => {
          p.onChange(e.target.value);
        }}
      />
    </label>
  );
}

function InputRow({ draft, set, input: x, at }: MakerPart & { input: DraftInput; at: number }) {
  const change = (next: Partial<DraftInput>) => {
    set({ ...draft, inputs: draft.inputs.map((y, i) => (i === at ? { ...y, ...next } : y)) });
  };
  return (
    <div className="maker-row">
      <input
        type="text"
        className="maker-name"
        aria-label={`Name of input ${String(at + 1)}`}
        spellCheck={false}
        value={x.name}
        onChange={(e) => {
          change({ name: e.target.value });
        }}
      />
      <select
        aria-label={`Kind of ${x.name}`}
        value={x.kind}
        onChange={(e) => {
          const kind = INPUT_KINDS.find((k) => k === e.target.value);
          if (kind !== undefined) change({ kind, value: kind === 'number' ? '2' : '' });
        }}
      >
        {INPUT_KINDS.map((k) => (
          <option key={k} value={k}>
            {k}
          </option>
        ))}
      </select>
      {x.kind === 'number' && (
        <Usually
          name={x.name}
          value={x.value}
          onChange={(value) => {
            change({ value });
          }}
        />
      )}
      <CloseButton
        label={`Remove ${x.name}`}
        onClick={() => {
          set({ ...draft, inputs: draft.inputs.filter((_, j) => j !== at) });
        }}
      />
    </div>
  );
}

/** What the tool asks for, in the order it asks. */
export function MakerInputs(p: MakerPart) {
  const { draft, set } = p;
  return (
    <fieldset className="maker-inputs">
      <legend>It asks for</legend>
      {draft.inputs.map((x, i) => (
        <InputRow key={i} {...p} input={x} at={i} />
      ))}
      <div className="actions maker-add">
        {INPUT_KINDS.map((k) => (
          <button
            key={k}
            type="button"
            className="btn-ghost"
            aria-label={`Ask for a ${k}`}
            onClick={() => {
              set(withInput(draft, k));
            }}
          >
            + {k}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

/** The numbers fixed in the steps: each can be asked for instead. */
export function MakerNumbers({ draft, reading, set }: MakerPart) {
  const { def } = reading;
  const numbers = def === undefined ? [] : fixedNumbers(def);
  if (def === undefined || numbers.length === 0) return null;
  return (
    <div className="maker-numbers">
      <span>Ask for a number instead of fixing it:</span>
      {numbers.slice(0, 12).map((x) => {
        const step = commandRows(def).find((r) => r.at === x.step)?.name ?? '';
        return (
          <button
            key={`${String(x.step)}.${String(x.at)}`}
            type="button"
            className="btn-ghost"
            onClick={() => {
              set(
                draftOf(askForNumber(def, x, freshName(emptyDocument(), 'number', taken(draft)))),
              );
            }}
          >
            {litText(x.value)} in {step}
          </button>
        );
      })}
    </div>
  );
}
