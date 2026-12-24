/**
 * The form of a tool (ADR-0280): its name, what it asks for, its steps and which of them it gives,
 * with the picture of what it makes beside it, redrawn at every change. The same tool can be
 * written as text. Reading, checking and every change of meaning are packages/editor's.
 */
import { useMemo, useState } from 'react';
import type { EditorEnv } from '@geomira/editor/state';
import type { Library } from '@geomira/editor/tool-library';
import { ownUI } from '@geomira/editor/own-tool';
import {
  draftFromText,
  draftText,
  readDraft,
  type DraftReading,
  type ToolDraft,
} from '@geomira/editor/tool-maker';
import { toolForm } from '@geomira/editor/tool-form';
import type { CommandDef } from '@geomira/kernel/document';
import { MakerInputs, MakerNumbers } from './MakerInputs';
import type { MakerPart } from './maker-part';
import { MakerSteps } from './MakerSteps';
import { ToolPicture } from './ToolPicture';

export interface ToolMakerProps {
  readonly start: ToolDraft;
  /** The tool being changed, by the name it has now; undefined for a new one. */
  readonly was: string | undefined;
  readonly known: Library;
  readonly env: EditorEnv;
  /** Saves it; the reason when it cannot be. */
  readonly onSave: (def: CommandDef) => string | undefined;
  readonly onBack: () => void;
}

function Heading({ draft, set }: MakerPart) {
  return (
    <div className="maker-head">
      <label>
        Name
        <input
          type="text"
          value={draft.name}
          autoFocus
          spellCheck={false}
          onFocus={(e) => {
            e.target.select();
          }}
          onChange={(e) => {
            set({ ...draft, name: e.target.value.replace(/\s+/gu, '_') });
          }}
        />
      </label>
      <label>
        What it makes (optional)
        <input
          type="text"
          value={draft.about}
          placeholder="Points X with XA = k·XB"
          onChange={(e) => {
            set({ ...draft, about: e.target.value });
          }}
        />
      </label>
    </div>
  );
}

/** The problems that belong to no step. */
function Problems({ reading }: { reading: DraftReading }) {
  const list = reading.problems.filter((x) => x.step === undefined);
  return list.map((x) => (
    <p key={x.message} className="maker-problem">
      {x.message}: {x.hint}
    </p>
  ));
}

function Preview({ reading, known, env }: MakerPart) {
  const [last, setLast] = useState(reading.def);
  if (reading.def !== undefined && reading.def !== last) setLast(reading.def);
  const def = reading.def ?? last;
  const commands = useMemo(
    () => (def === undefined ? [] : [...known.filter((c) => c.name !== def.name), def]),
    [def, known],
  );
  return (
    <aside className="maker-preview" aria-label="Preview">
      {def === undefined ? (
        <p className="maker-empty">The picture appears when the first step is complete.</p>
      ) : (
        <>
          <div className={reading.def === undefined ? 'stale' : ''}>
            <ToolPicture def={def} commands={commands} env={env} />
          </div>
          <code>{toolForm(ownUI(def))}</code>
        </>
      )}
      <ul className="maker-key">
        <li className="key-input">asked for</li>
        <li className="key-made">made</li>
        <li className="key-helper">helper, not shown</li>
      </ul>
    </aside>
  );
}

function AsText(p: MakerPart & { text: string; setText: (t: string) => void }) {
  const read = (text: string) => {
    p.setText(text);
    const d = draftFromText(
      text,
      p.known.filter((c) => c.name !== p.was),
      p.env.registry,
    );
    if (typeof d !== 'string') p.set(d);
  };
  const why = draftFromText(
    p.text,
    p.known.filter((c) => c.name !== p.was),
    p.env.registry,
  );
  return (
    <div className="maker-text">
      <textarea
        aria-label="The tool as text"
        rows={14}
        spellCheck={false}
        value={p.text}
        onChange={(e) => {
          read(e.target.value);
        }}
      />
      {typeof why === 'string' && <p className="maker-problem">{why}</p>}
    </div>
  );
}

const VIEWS = ['Form', 'Text'] as const;

/** The dialog's title, and the choice of the form or the text. */
function MakerTitle(p: {
  was: string | undefined;
  view: 'Form' | 'Text';
  onView: (v: string) => void;
}) {
  return (
    <div className="maker-title">
      <h2>{p.was === undefined ? 'New tool' : `Change ${p.was}`}</h2>
      <div className="segmented" role="group" aria-label="Edit as">
        {VIEWS.map((v) => (
          <button
            key={v}
            type="button"
            aria-pressed={v === p.view}
            onClick={() => {
              p.onView(v);
            }}
          >
            {v}
          </button>
        ))}
      </div>
    </div>
  );
}

function SaveRow(p: { ready: boolean; onBack: () => void; onSave: () => void }) {
  return (
    <div className="actions actions-end">
      <button type="button" onClick={p.onBack}>
        Cancel
      </button>
      <button type="button" className="btn-primary" disabled={!p.ready} onClick={p.onSave}>
        Save tool
      </button>
    </div>
  );
}

export function ToolMaker(p: ToolMakerProps) {
  const [draft, set] = useState(p.start);
  const [text, setText] = useState<string | null>(null);
  const [refused, setRefused] = useState<string | undefined>(undefined);
  const { known, env, was } = p;
  const others = useMemo(() => known.filter((c) => c.name !== was), [known, was]);
  const reading = useMemo(
    () => readDraft(draft, known, env.registry, was),
    [draft, known, env.registry, was],
  );
  const part: MakerPart = {
    ...{ draft, reading, known, env, was },
    set: (d) => {
      setRefused(undefined);
      set(d);
    },
  };
  // A text that does not read as it stands is not what the form would save.
  const unread = text !== null && typeof draftFromText(text, others, env.registry) === 'string';
  const { def } = reading;
  return (
    <>
      <MakerTitle
        was={was}
        view={text === null ? 'Form' : 'Text'}
        onView={(v) => {
          setText(v === 'Form' ? null : (text ?? draftText(draft)));
        }}
      />
      <div className="maker">
        <div className="maker-form">
          {text === null ? (
            <>
              <Heading {...part} />
              <MakerInputs {...part} />
              <MakerSteps {...part} />
              <MakerNumbers {...part} />
            </>
          ) : (
            <AsText {...part} text={text} setText={setText} />
          )}
          {!unread && <Problems reading={reading} />}
          {refused !== undefined && (
            <p className="maker-problem" role="alert">
              {refused}
            </p>
          )}
        </div>
        <Preview {...part} />
      </div>
      <SaveRow
        ready={def !== undefined && !unread}
        onBack={p.onBack}
        onSave={() => {
          if (def !== undefined) setRefused(p.onSave(def));
        }}
      />
    </>
  );
}
