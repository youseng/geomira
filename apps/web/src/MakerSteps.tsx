import { Fragment, useMemo } from 'react';
import { emptyDocument } from '@geomira/kernel/document';
import { askForStep } from '@geomira/kernel/command-make';
import { TOOL_GROUPS } from '@geomira/editor/tool-groups';
import { setTimes, toggleRepeat } from '@geomira/editor/tool-loops';
import {
  draftOf,
  newStep,
  stepTools,
  type DraftLoop,
  type DraftStep,
} from '@geomira/editor/tool-maker';
import { CloseButton } from './CloseButton';
import { SWATCHES } from './StyleRows';
import type { MakerPart } from './maker-part';

const COLOUR = /(^|,\s*)color=([^,\s]+)/u;

/** The step's style with another colour ('' for none). */
function withColour(style: string, colour: string): string {
  const rest = style.replace(COLOUR, '').replace(/^,\s*/u, '');
  if (colour === '') return rest;
  return rest === '' ? `color=${colour}` : `color=${colour}, ${rest}`;
}

type StepPart = MakerPart & { readonly step: DraftStep; readonly at: number };

/** The form with one step changed. */
function changed({ draft, at }: StepPart, next: Partial<DraftStep>) {
  return { ...draft, steps: draft.steps.map((x, i) => (i === at ? { ...x, ...next } : x)) };
}

/** Making the step several times, and saying what to make when it does not exist (ADR-0281). */
function StepExtras(p: StepPart) {
  const { set, step: s, at } = p;
  return (
    <>
      <label title="Make this step, and those repeated beside it, several times">
        <input
          type="checkbox"
          checked={s.loop !== undefined}
          onChange={() => {
            set(toggleRepeat(p.draft, at));
          }}
        />
        Repeat
      </label>
      {!s.text.includes('otherwise(') && s.text.trim() !== '' && (
        <button
          type="button"
          className="btn-ghost"
          title="Say what to make when this does not exist"
          onClick={() => {
            set(changed(p, { text: `otherwise(${s.text.trim()}, )` }));
          }}
        >
          If it does not exist…
        </button>
      )}
    </>
  );
}

/** Whether the step is a result, its colour, and asking for it instead of making it. */
function StepChoices(p: StepPart) {
  const { reading, set, step: s, at } = p;
  const { def } = reading;
  const asked = useMemo(
    () =>
      def === undefined || s.result
        ? undefined
        : askForStep(def, at, p.env.registry, { ...emptyDocument(), commands: p.known }),
    [def, at, s.result, p.env.registry, p.known],
  );
  const colour = COLOUR.exec(s.style)?.[2] ?? '';
  return (
    <div className="maker-more">
      <label>
        <input
          type="checkbox"
          checked={s.result}
          onChange={(e) => {
            set(changed(p, { result: e.target.checked }));
          }}
        />
        Result
      </label>
      {s.result && (
        <select
          aria-label={`Colour of ${s.name}`}
          value={colour}
          onChange={(e) => {
            set(changed(p, { style: withColour(s.style, e.target.value) }));
          }}
        >
          <option value="">usual colour</option>
          {[...new Set([...SWATCHES, ...(colour === '' ? [] : [colour])])].map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      )}
      <StepExtras {...p} />
      {asked?.ok === true && (
        <button
          type="button"
          className="btn-ghost"
          onClick={() => {
            set(draftOf(asked.def));
          }}
        >
          Ask for {s.name} instead
        </button>
      )}
    </div>
  );
}

/** How many times the steps of a loop are made; above its first step. */
function Times({ draft, set, loop }: MakerPart & { loop: DraftLoop }) {
  return (
    <li className="maker-times">
      <label>
        Repeat
        <input
          type="text"
          inputMode="numeric"
          size={4}
          value={loop.times}
          aria-label="How many times"
          onChange={(e) => {
            set(setTimes(draft, loop.key, e.target.value));
          }}
        />
        times
      </label>
      <span>A name used again means the new one from then on: P = midpoint(P, B).</span>
    </li>
  );
}

function StepRow(p: StepPart) {
  const { draft, reading, set, step: s, at } = p;
  const problems = reading.problems.filter((x) => x.step === at);
  return (
    <li className={s.loop === undefined ? undefined : 'maker-looped'}>
      <div className="maker-row">
        <input
          type="text"
          className="maker-name"
          aria-label={`Name of step ${String(at + 1)}`}
          spellCheck={false}
          value={s.name}
          onChange={(e) => {
            set(changed(p, { name: e.target.value }));
          }}
        />
        <span aria-hidden="true">=</span>
        <input
          type="text"
          className="maker-def"
          aria-label={`Construction of ${s.name}`}
          aria-invalid={problems.length > 0}
          placeholder="midpoint(A, B)"
          spellCheck={false}
          value={s.text}
          onChange={(e) => {
            set(changed(p, { text: e.target.value }));
          }}
        />
        <CloseButton
          label={`Remove step ${s.name}`}
          onClick={() => {
            set({ ...draft, steps: draft.steps.filter((_, i) => i !== at) });
          }}
        />
      </div>
      <StepChoices {...p} />
      {problems.map((x) => (
        <p key={x.message} className="maker-problem">
          {x.message}: {x.hint}
        </p>
      ))}
    </li>
  );
}

/** Adds a step: a construction of the palette, or one of the user's other tools. */
function AddStep({ draft, known, env, was, set }: MakerPart) {
  const tools = useMemo(stepTools, []);
  const groups = TOOL_GROUPS.map((g) => ({
    ...g,
    tools: g.tools.filter((t) => tools.includes(t)),
  }));
  const own = known.filter((c) => c.name !== was);
  const add = (id: string) => {
    const tool = tools.find((t) => t.id === id);
    const mine = own.find((c) => `own:${c.name}` === id);
    const blank: DraftStep = { name: '', text: '', result: false, style: '' };
    const step =
      tool !== undefined
        ? newStep(draft, tool, known, env.registry, was)
        : mine !== undefined
          ? {
              ...blank,
              name: mine.name.slice(0, 1),
              text: `${mine.name}(${mine.inputs.map((i) => i.name).join(', ')})`,
            }
          : blank;
    if (step !== undefined) set({ ...draft, steps: [...draft.steps, step] });
  };
  return (
    <select
      className="maker-add-step"
      aria-label="Add a step"
      value=""
      onChange={(e) => {
        if (e.target.value !== '') add(e.target.value);
      }}
    >
      <option value="">+ Add a step…</option>
      <option value="blank">Write it myself</option>
      {own.length > 0 && (
        <optgroup label="My tools">
          {own.map((c) => (
            <option key={c.name} value={`own:${c.name}`}>
              {c.name}
            </option>
          ))}
        </optgroup>
      )}
      {groups
        .filter((g) => g.tools.length > 0)
        .map((g) => (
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

/** How the tool makes it: its steps in order, the results marked. */
export function MakerSteps(p: MakerPart) {
  return (
    <fieldset className="maker-steps">
      <legend>It makes</legend>
      <ol>
        {p.draft.steps.map((s, i) => {
          const starts = s.loop !== undefined && p.draft.steps[i - 1]?.loop?.key !== s.loop.key;
          return (
            <Fragment key={i}>
              {starts && <Times {...p} loop={s.loop} />}
              <StepRow {...p} step={s} at={i} />
            </Fragment>
          );
        })}
      </ol>
      <AddStep {...p} />
    </fieldset>
  );
}
