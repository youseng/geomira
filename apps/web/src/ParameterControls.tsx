import { useId, useRef, useState } from 'react';
import {
  sliderText,
  SLIDER_STEPS,
  type LiveParameter,
  type ParameterRow,
} from '@geomira/editor/parameters';
import { HeaderIcon } from './HeaderIcon';
import './parameters.css';

type Adjust = (change: LiveParameter) => string | undefined;
type Props = { row: ParameterRow; adjust: Adjust };

function useInput({ row, adjust }: Props) {
  const [draft, setDraft] = useState<string>();
  const [error, setError] = useState<string>();
  const live = useRef(false);
  const restore = () => {
    setDraft(undefined);
    setError(undefined);
  };
  const submit = (value: string, continuing = false) => {
    const reason = adjust({
      kind: 'liveParameter',
      id: row.id,
      value,
      session: continuing ? 'continue' : 'start',
    });
    if (reason) {
      setError(reason);
      return false;
    }
    restore();
    return true;
  };
  const write = (value: string) => {
    setError(undefined);
    setDraft(value);
  };
  const finish = () => {
    if (draft !== undefined && draft !== row.value) submit(draft);
    else restore();
  };
  const move = (tick: number) => {
    const value = sliderText(row, tick);
    if (value !== row.value && submit(value, live.current)) live.current = true;
  };
  const end = () => {
    live.current = false;
  };
  const key = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.nativeEvent.isComposing) return;
    if (e.key === 'Enter' || e.key === 'Escape') {
      e.preventDefault();
      if (e.key === 'Enter') finish();
      else restore();
    }
  };
  return {
    draft,
    error,
    write,
    key,
    finish,
    move,
    end,
    reset: () => {
      submit(row.initial);
    },
  };
}

function Slider({ row, input }: { row: ParameterRow; input: ReturnType<typeof useInput> }) {
  const { name, position, value } = row;
  return (
    <input
      type="range"
      aria-label={'Parameter ' + name}
      aria-valuetext={value}
      min={0}
      max={SLIDER_STEPS}
      step={1}
      value={position}
      onPointerDown={input.end}
      onPointerUp={input.end}
      onPointerCancel={input.end}
      onLostPointerCapture={input.end}
      onKeyUp={input.end}
      onBlur={input.end}
      onChange={(e) => {
        input.move(e.currentTarget.valueAsNumber);
      }}
    />
  );
}

function Parameter(p: Props) {
  const { row } = p;
  const { name, value, low, high, initial } = row;
  const input = useInput(p);
  const id = useId();
  return (
    <div className="parameter-row">
      <label htmlFor={id}>
        <strong>{name}</strong>
        <span>
          {low.text} to {high.text}
        </span>
      </label>
      <input
        type="text"
        id={id}
        aria-label={'Value of ' + name}
        aria-invalid={Boolean(input.error)}
        aria-describedby={input.error ? id + '-error' : undefined}
        value={input.draft ?? value}
        onChange={(e) => {
          input.write(e.currentTarget.value);
        }}
        onBlur={input.finish}
        onKeyDown={input.key}
        spellCheck={false}
      />
      <button
        type="button"
        aria-label={'Reset ' + name}
        title={'Reset ' + name + ' to ' + initial}
        disabled={value === initial && input.draft === undefined}
        onClick={input.reset}
      >
        <HeaderIcon name="reset" />
      </button>
      <Slider row={row} input={input} />
      {input.error && (
        <span role="alert" id={id + '-error'}>
          {input.error}
        </span>
      )}
    </div>
  );
}

export function ParameterControls({ rows, adjust }: { rows: ParameterRow[]; adjust: Adjust }) {
  if (!rows.length) return null;
  return (
    <section
      className="parameter-controls"
      aria-label="Parameters"
      onKeyDown={(e) => {
        e.stopPropagation();
      }}
    >
      <h3>Parameters</h3>
      {rows.map((row) => (
        <Parameter key={row.id} row={row} adjust={adjust} />
      ))}
    </section>
  );
}
