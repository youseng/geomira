/**
 * My tools (ADR-0280): the list of the user's tools and the figure's, and the three ways to a new
 * one: from what is drawn, an empty form, or text. Saving changes the figure too when it has the
 * tool, as one undo.
 */
import { useMemo, useState, type ReactNode } from 'react';
import type { CommandDef, DocObject, Document } from '@geomira/kernel/document';
import { makeCommand } from '@geomira/kernel/command-make';
import { refsOf } from '@geomira/kernel/expr';
import { ownUI } from '@geomira/editor/own-tool';
import type { EditorEnv } from '@geomira/editor/state';
import { toolForm } from '@geomira/editor/tool-form';
import {
  ownedTools,
  removeTool,
  saveTool,
  updateFigure,
  type Library,
  type OwnedTool,
} from '@geomira/editor/tool-library';
import { draftOf, EMPTY_DRAFT, newToolName, type ToolDraft } from '@geomira/editor/tool-maker';
import { CloseButton } from './CloseButton';
import { Modal } from './Modal';
import { OwnIcon } from './MyTools';
import { useShelf, type ToolShelf } from './my-tools';
import type { EditorStore } from './store';
import { ToolExamples } from './ToolExamples';
import { ToolFiles } from './ToolFiles';
import { ToolMaker } from './ToolMaker';
import './my-tools.css';
import './tool-maker.css';

/** What the dialog opens on. */
export interface ToolsStart {
  /** The tool to change. */
  readonly name?: string;
  /** The objects to make a new tool from. */
  readonly results?: readonly number[];
}

interface Editing {
  readonly draft: ToolDraft;
  readonly was?: string;
}

/** A new tool from objects of the figure, or why not. */
function fromFigure(
  doc: Document,
  env: EditorEnv,
  name: string,
  results: readonly number[],
): ToolDraft | string {
  const made = makeCommand(doc, env.registry, name, results);
  return made.ok ? draftOf(made.def) : made.error;
}

/** The objects a tool can make, to choose from. */
function Chips(p: {
  objects: readonly DocObject[];
  chosen: readonly number[];
  onChange: (ids: readonly number[]) => void;
}) {
  const { chosen } = p;
  return (
    <div className="maker-chips" role="group" aria-label="What the tool makes">
      {p.objects.map((o) => (
        <button
          key={o.id}
          type="button"
          aria-pressed={chosen.includes(o.id)}
          onClick={() => {
            p.onChange(
              chosen.includes(o.id) ? chosen.filter((x) => x !== o.id) : [...chosen, o.id],
            );
          }}
        >
          {o.name}
        </button>
      ))}
    </div>
  );
}

function FromFigure(p: {
  doc: Document;
  env: EditorEnv;
  name: string;
  onMake: (draft: ToolDraft) => void;
  children: ReactNode;
}) {
  const { doc, env, name } = p;
  const [chosen, setChosen] = useState<readonly number[]>([]);
  const built = doc.objects.filter((o) => o.managedBy === undefined && refsOf(o.def).length > 0);
  const draft = useMemo(
    () => (chosen.length === 0 ? undefined : fromFigure(doc, env, name, chosen)),
    [doc, env, name, chosen],
  );
  if (built.length === 0)
    return (
      <>
        <p className="maker-hint">
          Draw the construction once, for example a circle through three points. Then come back: the
          tool is made from it.
        </p>
        <div className="actions">{p.children}</div>
      </>
    );
  return (
    <>
      <p className="maker-hint">
        What should the tool make? The rest is worked out from the figure.
      </p>
      <Chips objects={built} chosen={chosen} onChange={setChosen} />
      {typeof draft === 'string' && <p className="maker-problem">{draft}</p>}
      <div className="actions">
        <button
          type="button"
          className="btn-primary"
          disabled={draft === undefined || typeof draft === 'string'}
          onClick={() => {
            if (typeof draft === 'object') p.onMake(draft);
          }}
        >
          Make the tool
        </button>
        {p.children}
      </div>
    </>
  );
}

function ToolRow(p: {
  tool: OwnedTool;
  onUse: () => void;
  onChange: () => void;
  onKeep: () => void;
  onDelete: () => void;
}) {
  const { def, saved, inFigure, differs } = p.tool;
  const ui = ownUI(def);
  const [sure, setSure] = useState(false);
  const place = !saved ? 'In this figure only' : differs ? 'This figure has its own version' : null;
  return (
    <li>
      <OwnIcon name={def.name} />
      <div className="own-what">
        <strong>{def.name}</strong>
        <span>{ui.help}</span>
        <code>{toolForm(ui)}</code>
        {place !== null && <em>{place}</em>}
      </div>
      <div className="actions">
        <button type="button" className="btn-primary" onClick={p.onUse}>
          Use
        </button>
        <button type="button" onClick={p.onChange}>
          Change
        </button>
        {!saved && (
          <button type="button" onClick={p.onKeep}>
            Keep in my tools
          </button>
        )}
        {saved &&
          (sure ? (
            <button type="button" className="btn-danger" onClick={p.onDelete}>
              Delete {def.name}
            </button>
          ) : (
            <CloseButton
              label={`Delete ${def.name} from my tools`}
              onClick={() => {
                setSure(true);
              }}
            />
          ))}
      </div>
      {sure && inFigure && <p className="maker-hint">The figure keeps its copy.</p>}
    </li>
  );
}

export interface ToolsDialogProps {
  readonly store: EditorStore;
  readonly shelf: ToolShelf;
  readonly start: ToolsStart;
  readonly onUse: (tool: OwnedTool) => void;
  readonly onClose: () => void;
}

/** What the dialog starts with: a tool to change, a tool from objects, or the list. */
function firstView(p: ToolsDialogProps, tools: readonly OwnedTool[]): Editing | string | null {
  const { store, start } = p;
  const tool = tools.find((t) => t.def.name === start.name);
  if (tool !== undefined) return { draft: draftOf(tool.def), was: tool.def.name };
  if (start.results === undefined) return null;
  const name = newToolName(tools.map((t) => t.def));
  const draft = fromFigure(store.current().doc, store.env, name, start.results);
  return typeof draft === 'string' ? draft : { draft };
}

/** Saves a tool in the figure (when it has it) and in the list; the reason when refused. */
function save(p: ToolsDialogProps, def: CommandDef, was: string | undefined): string | undefined {
  const { store, shelf } = p;
  const from = store.current().doc.commands ?? [];
  const saved = shelf.get().library.some((c) => c.name === was);
  const trial = saveTool(
    shelf.get().library,
    from,
    def,
    store.env.registry,
    saved ? was : undefined,
  );
  if (!trial.ok) return trial.reason;
  const r = was === undefined ? undefined : updateFigure(store.current(), def, was, store.env);
  if (r?.ok === false) return r.reason;
  if (r !== undefined) store.run(() => r);
  const kept = shelf.change(() => trial);
  return kept.ok ? undefined : kept.reason;
}

/** The two ways to a new tool: what is drawn, or an empty form. */
function NewTool(p: { store: EditorStore; known: Library; open: (e: Editing) => void }) {
  const { store, open } = p;
  const name = newToolName(p.known);
  return (
    <section className="maker-new" aria-label="Make a new tool">
      <h3>Make a tool from your figure</h3>
      <FromFigure
        doc={store.current().doc}
        env={store.env}
        name={name}
        onMake={(draft) => {
          open({ draft });
        }}
      >
        <button
          type="button"
          className="btn-ghost"
          onClick={() => {
            open({ draft: { ...EMPTY_DRAFT, name } });
          }}
        >
          Start with an empty form
        </button>
      </FromFigure>
    </section>
  );
}

interface Note {
  readonly bad: boolean;
  readonly text: string;
}

type ListProps = ToolsDialogProps & {
  readonly tools: readonly OwnedTool[];
  readonly open: (e: Editing) => void;
  readonly note: string | null;
  readonly env: EditorEnv;
};

type Said = (r: { readonly ok: true } | { readonly ok: false; readonly reason: string }) => void;

/** The tools there are, each with what can be done to it. */
function Rows(p: ListProps & { readonly said: Said }) {
  const { store, shelf, tools, said } = p;
  if (tools.length === 0) return null;
  return (
    <ul className="own-list">
      {tools.map((t) => (
        <ToolRow
          key={t.def.name}
          tool={t}
          onUse={() => {
            p.onUse(t);
            p.onClose();
          }}
          onChange={() => {
            p.open({ draft: draftOf(t.def), was: t.def.name });
          }}
          onKeep={() => {
            said(shelf.change((l) => saveTool(l, t.commands, t.def, store.env.registry)));
          }}
          onDelete={() => {
            said(shelf.change((l) => removeTool(l, t.def.name)));
          }}
        />
      ))}
    </ul>
  );
}

function List(p: ListProps) {
  const { store, shelf, tools, open } = p;
  const { unread, library } = useShelf(shelf);
  const [note, setNote] = useState<Note | null>(
    p.note === null ? null : { bad: true, text: p.note },
  );
  const said: Said = (r) => {
    setNote(r.ok ? null : { bad: true, text: r.reason });
  };
  return (
    <>
      <div className="maker-title">
        <h2>My tools</h2>
        <CloseButton label="Close my tools" onClick={p.onClose} />
      </div>
      {unread > 0 && (
        <p className="maker-problem" role="status">
          Some saved tools could not be read by this version. A copy of them stays in this browser.
        </p>
      )}
      {note !== null && (
        <p className={note.bad ? 'maker-note maker-problem' : 'maker-note'} role="status">
          {note.text}
        </p>
      )}
      <Rows {...p} said={said} />
      <NewTool store={store} known={tools.map((t) => t.def)} open={open} />
      <ToolExamples
        env={p.env}
        library={library}
        onAdd={(def, all) => {
          said(shelf.change((l) => saveTool(l, all, def, store.registry)));
        }}
      />
      <ToolFiles
        shelf={shelf}
        onSaid={(text) => {
          setNote({ bad: false, text });
        }}
      />
    </>
  );
}

export function ToolsDialog(p: ToolsDialogProps) {
  const { store, shelf } = p;
  const { library } = useShelf(shelf);
  const { doc } = store.current();
  const tools = useMemo(() => ownedTools(doc, library), [doc, library]);
  const [first] = useState(() => firstView(p, tools));
  const [editing, setEditing] = useState<Editing | null>(typeof first === 'string' ? null : first);
  const direct = typeof first === 'object' && first !== null;
  const env = useMemo((): EditorEnv => ({ registry: store.registry }), [store]);
  const known = useMemo(() => tools.map((t) => t.def), [tools]);
  return (
    <Modal title="My tools" onClose={p.onClose} className="tools-dialog">
      {editing === null ? (
        <List
          {...p}
          tools={tools}
          env={env}
          open={setEditing}
          note={typeof first === 'string' ? first : null}
        />
      ) : (
        <ToolMaker
          start={editing.draft}
          was={editing.was}
          known={known}
          env={env}
          onBack={() => {
            if (direct) p.onClose();
            else setEditing(null);
          }}
          onSave={(def) => {
            const why = save(p, def, editing.was);
            if (why !== undefined) return why;
            const saved = ownedTools(store.current().doc, shelf.get().library);
            const tool = saved.find((t) => t.def.name === def.name);
            p.onClose();
            if (tool !== undefined) p.onUse(tool);
            return undefined;
          }}
        />
      )}
    </Modal>
  );
}
