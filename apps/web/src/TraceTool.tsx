/** The geometry and all edits live in the editor. The compact panel can be folded to
 * access a point underneath, or switched to an existing path without rebuilding it. */
import { useState } from 'react';
import type { EditorState } from '@geomira/editor/state';
import type { TraceSetup, TraceView } from '@geomira/editor/tool-state';
import {
  addTraceFit,
  configureTrace,
  drawTraces,
  EMPTY_TRACE,
  traceHints,
  traceOptions,
} from '@geomira/editor/trace';
import { findObject, type DocObject } from '@geomira/kernel/document';
import { driverKind } from '@geomira/kernel/trace';
import type { Locus } from '@geomira/kernel/value';
import { CloseButton } from './CloseButton';
import { HeaderIcon } from './HeaderIcon';
import type { EditorStore } from './store';
import { ToolIcon } from './icons';
import { TracePlayback } from './TracePlayback';
import './trace.css';

interface Props {
  state: EditorState;
  store: EditorStore;
}
type Options = ReturnType<typeof traceOptions>;

function Picker({
  label,
  value,
  objects,
  placeholder,
  change,
  describe,
}: {
  label: string;
  value?: number | null;
  objects: readonly DocObject[];
  placeholder: string;
  change: (id: number) => void;
  describe?: (object: DocObject) => string;
}) {
  return (
    <label className="trace-field">
      <span>{label}</span>
      <select
        aria-label={label}
        value={value ?? ''}
        disabled={!objects.length}
        onChange={(e) => {
          change(Number(e.currentTarget.value));
        }}
      >
        <option disabled value="">
          {placeholder}
        </option>
        {objects.map((o) => (
          <option value={o.id} key={o.id}>
            {describe?.(o) ?? o.name}
          </option>
        ))}
      </select>
    </label>
  );
}

function setupHint(setup: TraceSetup, path: boolean) {
  if (setup.targets.length === 0 || setup.adding)
    return 'Pick a point for its locus or a line for its envelope.';
  if (setup.driver === null) return 'Pick the moving point. Shift-click to add more targets.';
  if (path && setup.path === null) return 'Choose a path independent of the moving point.';
  return 'Draw now or press Enter. The moving point stays where it is.';
}

function Targets({
  state,
  setup,
  update,
}: {
  state: EditorState;
  setup: TraceSetup;
  update: (patch: Partial<TraceSetup>) => void;
}) {
  const { targets, adding } = setup;
  return (
    <div className="trace-choices" role="group" aria-label="Trace targets">
      {targets.map((id) => {
        const name = findObject(state.doc, id)?.name ?? '';
        return (
          <button
            key={id}
            type="button"
            aria-label={'Remove target ' + name}
            onClick={() => {
              update({ targets: targets.filter((x) => x !== id) });
            }}
          >
            {name} <HeaderIcon name="close" />
          </button>
        );
      })}
      <button
        type="button"
        aria-pressed={adding}
        onClick={() => {
          update({ adding: !adding });
        }}
      >
        {adding ? 'Cancel pick' : '+ Target'}
      </button>
    </div>
  );
}

function Setup({ state, store, setup, options }: Props & { setup: TraceSetup; options: Options }) {
  const { targets, driver, path, adding } = setup;
  const free = driver !== null && driverKind(findObject(state.doc, driver)) === 'free';
  const update = (patch: Partial<TraceSetup>) =>
    store.run((s) => configureTrace(s, { ...setup, ...patch }));
  const available = options.targets.filter((o) => !targets.includes(o.id));
  const more = targets.length > 0;
  return (
    <div className="trace-body">
      <p>{setupHint(setup, free)}</p>
      {more && <Targets state={state} setup={setup} update={update} />}
      {(!more || adding) && (
        <Picker
          label="Target"
          placeholder={available.length ? 'Point or line' : 'No targets'}
          objects={available}
          describe={(o) =>
            o.name + (state.values.values.get(o.id)?.kind === 'line' ? ' · envelope' : '')
          }
          change={(id) => update({ targets: [...targets, id], adding: false })}
        />
      )}
      <Picker
        label="Moving point"
        value={driver}
        placeholder={options.drivers.length ? 'Choose point' : 'No movable points'}
        objects={options.drivers}
        describe={(o) => o.name + (driverKind(o) === 'free' ? ' · free' : ' · on path')}
        change={(id) => update({ driver: id, path: null, adding: false })}
      />
      {free && (
        <Picker
          label="Path"
          value={path}
          placeholder={options.paths.length ? 'Choose curve' : 'Draw a path first'}
          objects={options.paths}
          change={(id) => update({ path: id })}
        />
      )}
      <button
        type="button"
        className="btn-primary trace-primary"
        disabled={!more || driver === null || (free && path === null)}
        onClick={() => store.run(drawTraces)}
      >
        {targets.length > 1 ? 'Draw ' + String(targets.length) + ' traces' : 'Draw trace'}
      </button>
    </div>
  );
}

function Guesses({ state, store, id }: Props & { id: number }) {
  const hints = traceHints(state, id);
  if (!hints.length) return null;
  return (
    <div className="trace-clues">
      <span>On the fitted figure</span>
      {hints.map(({ label, claim, saved }, i) => (
        <div key={i}>
          <span>{label}</span>
          <button
            type="button"
            disabled={saved}
            aria-label={(saved ? 'Saved claim ' : 'Add claim ') + label}
            onClick={() => store.apply({ kind: 'addClaim', claim })}
          >
            {saved ? 'Saved' : '+ Claim'}
          </button>
        </div>
      ))}
    </div>
  );
}

function description(s: EditorState, o: DocObject) {
  const arg = o.def.kind === 'call' ? o.def.args[0] : undefined;
  const target = arg?.kind === 'ref' ? findObject(s.doc, arg.id)?.name : undefined;
  return target ? o.name + ' · ' + target : o.name;
}

function Fit({ value, id, store }: { value: Locus; id: number; store: EditorStore }) {
  const { fit, envelope } = value;
  const label =
    fit.kind === 'unclassified'
      ? 'No simple fit'
      : fit.kind === 'point'
        ? 'Likely fixed point'
        : 'Likely ' + fit.kind;
  return (
    <div className="trace-analysis">
      <div>
        <strong>{label}</strong>
        <span>
          {envelope ? 'Envelope of supporting lines' : 'Locus'} · {value.evaluations}{' '}
          {value.evaluations === 1 ? 'sample' : 'samples'}
        </span>
      </div>
      {fit.kind !== 'unclassified' && (
        <button
          type="button"
          title="Construct the full numerical fit"
          onClick={() => store.run((s, env) => addTraceFit(s, id, env))}
        >
          Draw {fit.kind}
        </button>
      )}
    </div>
  );
}

function Explore({ state, store, view }: Props & { view: TraceView }) {
  const v = state.values.values.get(view.id);
  if (v?.kind !== 'trace')
    return (
      <p className="trace-body">
        {v?.kind === 'undefined' || v?.kind === 'inexact' ? v.reason : 'This trace is unavailable.'}
      </p>
    );
  return (
    <div className="trace-body trace-explore">
      <TracePlayback state={state} store={store} view={view} key={view.id} />
      <div className="trace-details">
        <Fit value={v} id={view.id} store={store} />
        {v.fit.kind !== 'point' && <p>Click the trace to recover a position.</p>}
        <Guesses state={state} store={store} id={view.id} />
        <p className="trace-note">
          Numerical estimate only.
          {v.truncated ? ' Sampling limit reached. Small details may be missing.' : ''}
        </p>
      </div>
    </div>
  );
}

function Heading({
  folded,
  toggle,
  flip,
  store,
  current,
}: {
  folded: boolean;
  toggle: () => void;
  flip: () => void;
  store: EditorStore;
  current: TraceSetup | TraceView;
}) {
  return (
    <div className="trace-heading">
      <button
        type="button"
        className="btn-ghost trace-title"
        aria-expanded={!folded}
        aria-label={folded ? 'Expand Trace' : 'Collapse Trace'}
        onClick={toggle}
      >
        <ToolIcon tool="trace" /> Trace <HeaderIcon name={folded ? 'right' : 'down'} />
      </button>
      {!folded && (
        <button
          type="button"
          className="btn-ghost"
          onClick={() => store.run((s) => configureTrace(s, EMPTY_TRACE))}
        >
          {'id' in current ? 'New' : 'Reset'}
        </button>
      )}
      <button
        type="button"
        className="btn-ghost btn-icon trace-flip"
        aria-label="Move Trace panel"
        title="Move Trace to the other side"
        onClick={flip}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 9h16l-4-4M20 15H4l4 4" />
        </svg>
      </button>
      <CloseButton
        className="trace-close"
        label="Close Trace"
        onClick={() => store.apply({ kind: 'tool', tool: 'move' })}
      />
    </div>
  );
}

export function TraceTool({ state, store }: Props) {
  const [folded, fold] = useState(false);
  const [flipped, flip] = useState(false);
  const current = state.toolState.trace ?? EMPTY_TRACE;
  const options = traceOptions(state);
  const id = 'id' in current ? current.id : null;
  return (
    <section
      className="trace-tool"
      aria-label="Trace tool"
      data-folded={folded}
      data-flipped={flipped}
    >
      <Heading
        store={store}
        folded={folded}
        toggle={() => {
          fold(!folded);
        }}
        flip={() => {
          flip(!flipped);
        }}
        current={current}
      />
      {!folded && options.traces.length > 0 && (
        <Picker
          label="Explore"
          objects={options.traces}
          value={id}
          describe={(o) => description(state, o)}
          placeholder="Saved traces"
          change={(key) => store.run((s) => configureTrace(s, { id: key }))}
        />
      )}
      {'id' in current ? (
        <Explore state={state} store={store} view={current} />
      ) : (
        !folded && <Setup state={state} store={store} setup={current} options={options} />
      )}
    </section>
  );
}
