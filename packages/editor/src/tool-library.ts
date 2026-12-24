/**
 * The user's own tools (ADR-0280): a list of commands kept as text, the same text a figure holds,
 * so what is saved can be read, shared and typed. The figure's own version of a name wins over
 * the list's. Every change goes through the kernel's command edits, so a rename reaches the tools
 * built from the renamed one, and a tool another one needs is not deleted under it.
 */
import { removeCommand, setCommand } from '@geomira/kernel/command-edit';
import { commandClosure } from '@geomira/kernel/command-make';
import { emptyDocument, type CommandDef, type Document } from '@geomira/kernel/document';
import type { Registry } from '@geomira/kernel/registry';
import { parse } from '@geomira/lang/parse';
import { print } from '@geomira/lang/print';
import { applyEdit } from './edit';
import { sameDefinition } from './own-tool';
import type { EditResult } from './result';
import type { EditorEnv, EditorState } from './state';

/**
 * The figure with the user's own tools that `line` calls and it does not have, or undefined when
 * there is none: a tool typed by its name works as one of the figure's own.
 */
export function withTyped(doc: Document, line: string, library: Library): Document | undefined {
  if (/^\s*command\s/u.test(line)) return undefined;
  const have = new Set((doc.commands ?? []).map((c) => c.name));
  const wanted = new Set(
    mentioned(line, library)
      .map((c) => c.name)
      .filter((n) => !have.has(n)),
  );
  if (wanted.size === 0) return undefined;
  const joined = library.filter((c) => wanted.has(c.name));
  return { ...doc, commands: [...(doc.commands ?? []), ...joined] };
}

/** The tools of `known` that a text calls, with those they are built from, in order. */
export function mentioned(text: string, known: Library): Library {
  const called = known.filter((c) =>
    new RegExp(`(?<![\\p{L}\\p{N}_])${c.name}\\s*[.(]`, 'u').test(text),
  );
  const names = new Set(called.flatMap((c) => commandClosure(known, c.name)).map((c) => c.name));
  return known.filter((c) => names.has(c.name));
}

/** The user's tools, in order: one is built only from those before it. */
export type Library = readonly CommandDef[];

export type LibraryResult =
  | { readonly ok: true; readonly library: Library }
  | { readonly ok: false; readonly reason: string };

function shelf(library: Library): Document {
  return library.length === 0 ? emptyDocument() : { ...emptyDocument(), commands: library };
}

/** The commands in a text and how many problems it had (a broken one is left out). */
export function readLibrary(
  text: string,
  registry: Registry,
): { readonly library: Library; readonly problems: number } {
  const r = parse(text, registry);
  const problems = r.diagnostics.filter((d) => d.severity === 'error').length;
  return { library: r.doc.commands ?? [], problems };
}

/** The list as text: a figure with these commands and no objects. */
export function printLibrary(library: Library): string {
  return library.length === 0 ? '' : print(shelf(library));
}

/**
 * Adds a tool, or puts it in place of the one named `was`, with the ones of `from` it is built
 * from. Degenerate: a name that is taken, or a needed tool whose name means something else in the
 * list → the reason.
 */
export function saveTool(
  library: Library,
  from: Library,
  def: CommandDef,
  registry: Registry,
  was?: string,
): LibraryResult {
  let doc = shelf(library);
  for (const c of commandClosure([...from.filter((x) => x.name !== def.name), def], def.name)) {
    const mine = doc.commands?.find((x) => x.name === c.name);
    if (c.name !== def.name && mine !== undefined) {
      if (sameDefinition(mine, c)) continue;
      return { ok: false, reason: `your tools have another ${c.name}, which ${def.name} uses` };
    }
    const place = c.name === def.name ? was : undefined;
    const r = setCommand(doc, registry, c, place);
    if (!r.ok) return { ok: false, reason: r.error };
    doc = r.doc;
  }
  return { ok: true, library: doc.commands ?? [] };
}

/** The list without a tool. Degenerate: a tool that another one is built from → the reason. */
export function removeTool(library: Library, name: string): LibraryResult {
  const r = removeCommand(shelf(library), name);
  return r.ok ? { ok: true, library: r.doc.commands ?? [] } : { ok: false, reason: r.error };
}

export interface OwnedTool {
  readonly def: CommandDef;
  /** The definition and those it is built from, in order. */
  readonly commands: Library;
  readonly inFigure: boolean;
  readonly saved: boolean;
  /** The figure and the list have different tools of this name. */
  readonly differs: boolean;
}

/** Every tool there is to use: the list's, then those only the figure has. */
export function ownedTools(doc: Document, library: Library): readonly OwnedTool[] {
  const figure = doc.commands ?? [];
  const names = new Set([...library, ...figure].map((c) => c.name));
  return [...names].flatMap((name): OwnedTool[] => {
    const [here, mine] = [figure, library].map((l) => l.find((c) => c.name === name));
    const def = here ?? mine;
    if (def === undefined) return [];
    return [
      {
        def,
        commands: commandClosure(here === undefined ? library : figure, name),
        inFigure: here !== undefined,
        saved: mine !== undefined,
        differs: here !== undefined && mine !== undefined && !sameDefinition(here, mine),
      },
    ];
  });
}

/**
 * Puts a changed definition in the figure, when the figure has the tool `was`: every use follows,
 * as one edit. Nothing changes otherwise: a definition joins the figure with its first use.
 */
export function updateFigure(
  state: EditorState,
  def: CommandDef,
  was: string | undefined,
  env: EditorEnv,
): EditResult | undefined {
  const old = state.doc.commands?.find((c) => c.name === (was ?? def.name));
  if (old === undefined || sameDefinition(old, def)) return undefined;
  return applyEdit(state, { kind: 'setCommand', def, was: old.name }, env);
}
