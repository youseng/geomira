/**
 * The tool registry (SPEC §2, §6.1): a VALUE from createRegistry(), passed as a parameter,
 * never a singleton. Overloads are resolved by capability (SPEC §4); a call no signature
 * accepts gets a message listing the available signatures.
 */
import { commandTools } from './command-tools';
import type { CommandDef } from './document';
import type { Registry, Resolution } from './registry-type';
import { formatSignature, type Signature, type ToolSpec } from './tool';
import { BUILTIN_TOOLS } from './tools/index';
import { hasCapability } from './value';

export type { Registry, Resolution } from './registry-type';

function accepts(s: Signature, args: readonly { readonly kind: string }[]): boolean {
  if (args.length < s.params.length) return false;
  if (args.length > s.params.length && s.rest === undefined) return false;
  return args.every((a, i) => {
    const cap = s.params[i] ?? s.rest;
    return cap !== undefined && hasCapability(a, cap);
  });
}

/** "midpoint does not accept (point, line); signatures: midpoint(point, point)". */
export function rejection(tool: ToolSpec, args: readonly { readonly kind: string }[]): string {
  const got = args.map((a) => a.kind).join(', ');
  const sigs = tool.signatures.map((s) => formatSignature(tool.name, s)).join(' · ');
  return `${tool.name} does not accept (${got}); signatures: ${sigs}`;
}

/** A registry over tools already checked; `mine` finds the one of a document's commands. */
function registryOf(
  tools: readonly ToolSpec[],
  byName: ReadonlyMap<string, ToolSpec>,
  mine: Registry['forDocument'],
): Registry {
  return Object.freeze({
    tools,
    get: (name: string) => byName.get(name),
    resolve: (name: string, args: readonly { readonly kind: string }[]): Resolution => {
      const tool = byName.get(name);
      if (tool === undefined) return { ok: false, reason: `unknown tool "${name}"` };
      const signature = tool.signatures.find((s) => accepts(s, args));
      return signature === undefined
        ? { ok: false, reason: rejection(tool, args) }
        : { ok: true, tool, signature };
    },
    forDocument: mine,
  });
}

/**
 * The v1 tools plus `extra` (tests build extended registries). Degenerate: two tools
 * with the same name → TypeError (a programming error, at construction).
 */
export function createRegistry(extra: readonly ToolSpec[] = []): Registry {
  const tools = Object.freeze([...BUILTIN_TOOLS, ...extra]);
  const byName = new Map<string, ToolSpec>();
  for (const t of tools) {
    if (byName.has(t.name)) throw new TypeError(`two tools are named ${t.name}`);
    byName.set(t.name, t);
  }
  // Documents are immutable, so one list of commands keeps one registry (evaluateFrom compares
  // registries to see that no command changed).
  const known = new WeakMap<readonly CommandDef[], Registry>();
  const mine: Registry['forDocument'] = ({ commands }) => {
    if (commands === undefined || commands.length === 0) return base;
    const hit = known.get(commands);
    if (hit !== undefined) return hit;
    const made = commandTools(commands, base, (main, all) =>
      registryOf(Object.freeze([...main]), new Map(all), mine),
    );
    known.set(commands, made);
    return made;
  };
  const base = registryOf(tools, byName, mine);
  return base;
}
