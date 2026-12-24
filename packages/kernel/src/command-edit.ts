/**
 * Edits of a figure's commands (ADR-0279). Changing a definition changes every use of it, since
 * a use is a call: the definition is replaced whole, renamed calls follow it, and an edit that
 * would leave a use or a later command without meaning is refused with its name.
 */
import { commandProblem, stepTool } from './command';
import { expandDocument, usesCommand } from './command-expand';
import type { CommandDef, Document } from './document';
import { findObject } from './document';
import { exprKinds, objectKinds } from './derived';
import { fail, type EditResult } from './edit';
import { mapExpr, ref, type Expr } from './expr';
import { MAX_COMMANDS } from './limits';
import type { Registry } from './registry-type';

/** The names of the tools a definition adds. */
function toolNames(def: CommandDef): readonly string[] {
  return [def.name, ...def.steps.map((_, j) => stepTool(def, j))];
}

/** Whether `e` calls one of the tools. */
function calls(e: Expr, names: ReadonlySet<string>): boolean {
  let found = false;
  mapExpr(e, ref, (n) => {
    found ||= names.has(n);
    return n;
  });
  return found;
}

/** What uses a command: the names of commands, objects and "a claim", in the document's order. */
export function commandUsers(doc: Document, name: string): readonly string[] {
  const def = doc.commands?.find((c) => c.name === name);
  if (def === undefined) return [];
  const names = new Set(toolNames(def));
  const inClaims = [...doc.claims, ...doc.assumptions].some((c) =>
    c.args.some((a) => calls(a, names)),
  );
  return [
    ...(doc.commands ?? []).flatMap((c) =>
      c.steps.some((s) => calls(s.def, names)) ? [c.name] : [],
    ),
    ...doc.objects.flatMap((o) => (calls(o.def, names) ? [o.name] : [])),
    ...(inClaims ? ['a claim'] : []),
  ];
}

function withCommands(doc: Document, commands: readonly CommandDef[]): Document {
  if (commands.length > 0) return { ...doc, commands };
  const { commands: none, ...rest } = doc;
  return none === undefined ? doc : rest;
}

/** The first command that is not valid after the ones before it. */
function invalid(commands: readonly CommandDef[], registry: Registry): string | undefined {
  for (const [i, def] of commands.entries()) {
    const before = registry.forDocument({ commands: commands.slice(0, i) });
    const why = commandProblem(def, (n) => before.get(n));
    if (why !== undefined) return why;
  }
  return undefined;
}

/** The first object that had a meaning before the edit and would not after it. */
function broken(before: Document, after: Document, registry: Registry): string | undefined {
  const [was, now] = [objectKinds(before, registry), objectKinds(after, registry)];
  const own = registry.forDocument(after);
  const lost = after.objects.find(
    (o) => was.get(o.id) !== undefined && now.get(o.id) === undefined,
  );
  if (lost !== undefined) return lost.name;
  const ok = (e: Expr): boolean => e.kind !== 'call' || exprKinds(e, now, own) !== undefined;
  return [...after.claims, ...after.assumptions].every((c) => c.args.every(ok))
    ? undefined
    : 'a claim';
}

/**
 * Adds a command at the end, or puts it in place of the one named `was` (its uses follow a new
 * name). Degenerate: a definition that is not valid, too many commands, no command `was`, or a
 * use the new definition no longer fits → an error.
 */
export function setCommand(
  doc: Document,
  registry: Registry,
  def: CommandDef,
  was?: string,
): EditResult {
  const old = doc.commands ?? [];
  if (was === undefined && old.length >= MAX_COMMANDS)
    return fail(`a figure holds at most ${String(MAX_COMMANDS)} commands`);
  const at = was === undefined ? old.length : old.findIndex((c) => c.name === was);
  if (at < 0) return fail(`there is no command ${was ?? ''}`);
  if (old.some((c, i) => i !== at && c.name === def.name))
    return fail(`there is already a command ${def.name}`);
  const to = (n: string): string =>
    was === undefined || was === def.name || (n !== was && !n.startsWith(`${was}.`))
      ? n
      : `${def.name}${n.slice(was.length)}`;
  const m = (e: Expr): Expr => mapExpr(e, ref, to);
  const renamed = old.map((c) =>
    to(was ?? '') === was || was === undefined
      ? c
      : { ...c, steps: c.steps.map((s) => ({ ...s, def: m(s.def) })) },
  );
  const commands = [...renamed.slice(0, at), def, ...renamed.slice(at + 1)];
  const why = invalid(commands, registry);
  if (why !== undefined) return fail(why);
  const moved = was !== undefined && was !== def.name;
  const next: Document = {
    ...withCommands(doc, commands),
    ...(moved
      ? {
          objects: doc.objects.map((o) => ({ ...o, def: m(o.def) })),
          claims: doc.claims.map((c) => ({ ...c, args: c.args.map(m) })),
          assumptions: doc.assumptions.map((a) => ({ ...a, args: a.args.map(m) })),
        }
      : {}),
  };
  const user = broken(doc, next, registry);
  return user === undefined
    ? { ok: true, doc: moved ? withAnchor(next, was, def.name) : next }
    : fail(`${user} uses ${was ?? def.name} in a way the new definition does not allow`);
}

/** The comments written before a renamed command stay with it. */
function withAnchor(doc: Document, was: string, name: string): Document {
  const comments = doc.meta.comments?.map((c) =>
    c.anchor.kind === 'command' && c.anchor.name === was
      ? { ...c, anchor: { kind: 'command' as const, name } }
      : c,
  );
  return comments === undefined ? doc : { ...doc, meta: { ...doc.meta, comments } };
}

/** Deletes a command nothing uses. Degenerate: no such command, or one in use → an error. */
export function removeCommand(doc: Document, name: string): EditResult {
  const old = doc.commands ?? [];
  if (!old.some((c) => c.name === name)) return fail(`there is no command ${name}`);
  const users = commandUsers(doc, name);
  if (users.length > 0)
    return fail(`${name} is used by ${users.slice(0, 4).join(', ')}: expand or delete them first`);
  const comments = doc.meta.comments?.filter(
    (c) => c.anchor.kind !== 'command' || c.anchor.name !== name,
  );
  const next = withCommands(
    doc,
    old.filter((c) => c.name !== name),
  );
  return {
    ok: true,
    doc: comments === undefined ? next : { ...next, meta: { ...next.meta, comments } },
  };
}

/**
 * Writes object `id` out as the ordinary objects its commands are made of: the helpers appear in
 * the figure before it, with the styles the command gives its steps. Degenerate: a missing object
 * or one that uses no command → an error.
 */
export function expandObject(
  doc: Document,
  registry: Registry,
  id: number,
): EditResult<{ readonly added: readonly number[] }> {
  const o = findObject(doc, id);
  if (o === undefined) return fail(`there is no object #${String(id)}`);
  if (!usesCommand(o.def, registry.forDocument(doc))) return fail(`${o.name} uses no command`);
  const r = expandDocument(doc, registry, { only: id, style: (own) => own });
  return { ok: true, doc: r.doc, added: [...r.helpers.keys()] };
}
