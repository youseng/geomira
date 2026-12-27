/**
 * Writing commands out (ADR-0279): the same figure with every call of a command replaced by the
 * ordinary objects its steps are. Object ids are kept, helpers get new ones, and every object has
 * the value it had (law, test/laws/commands). Claims are tested and figures exported on this
 * form, so they see only built-in tools.
 */
import { commandStyle, neededSteps, stepId } from './command';
import { MAIN_LAYER_ID, type DocObject, type Document, type Style } from './document';
import { call, mapExpr, mapSelector, ref, selectorExprs, type CallExpr, type Expr } from './expr';
import { exprDepth, MAX_EXPR_DEPTH } from './limits';
import { isPointName } from './names';
import type { Registry } from './registry-type';
import { formatExpr } from './selector';

/** A name not in `taken`: the step's own, else with a number (`P_1`, `helper_2`). */
export function freshName(name: string, taken: ReadonlySet<string>): string {
  return availableName(name, taken);
}

/** A document expansion only adds names. After using an index, the next
 * search for its stem can skip the occupied prefix, even when the requested
 * spelling changes from e.g. A_1 to A_7 (ADR-0319).
 */
function availableName(
  name: string,
  taken: ReadonlySet<string>,
  starts?: Map<string, number>,
): string {
  if (!taken.has(name)) return name;
  const stem = isPointName(name) ? name.slice(0, 1) : name.replace(/'+$/u, '');
  for (let n = starts?.get(stem) ?? 1; ; n += 1) {
    const next = `${stem}_${String(n)}`;
    if (!taken.has(next)) {
      starts?.set(stem, n + 1);
      return next;
    }
  }
}

/** Makes a helper object and returns the reference to it. */
type Add = (name: string, def: Expr, style: Style) => Expr;

/** An argument as something a step can refer to: a reference or a number stays as it is. */
function bound(name: string, a: Expr, add: Add): Expr {
  return a.kind === 'call' ? add(name, a, {}) : a;
}

function commandCall(e: CallExpr, registry: Registry, add: Add): Expr {
  const c = registry.get(e.tool)?.command;
  const fits = registry
    .get(e.tool)
    ?.signatures.some((s) => s.params.length === e.args.length && e.selectors.length === 0);
  if (c === undefined || fits !== true) return e;
  const inputs = c.def.inputs.map((input, i) => {
    const a = e.args[i] ?? input.value;
    return a === undefined ? undefined : bound(input.name, a, add);
  });
  const made = new Map<number, Expr>();
  const local = (id: number): Expr => made.get(id) ?? inputs[id - 1] ?? ref(-1);
  for (const j of neededSteps(c.def, c.step)) {
    const step = c.def.steps[j];
    if (step === undefined) continue;
    const def = expandExpr(mapExpr(step.def, local), registry, add);
    if (j === c.step) return def;
    made.set(stepId(c.def, j), def.kind === 'ref' ? def : add(step.name, def, step.style));
  }
  return e;
}

function expandExpr(e: Expr, registry: Registry, add: Add): Expr {
  if (e.kind !== 'call') return e;
  const m = (x: Expr): Expr => expandExpr(x, registry, add);
  const inner = call(
    e.tool,
    e.args.map(m),
    e.selectors.map((s) => mapSelector(s, m)),
  );
  return commandCall(inner, registry, add);
}

/** Whether an expression calls a command of the registry. */
export function usesCommand(e: Expr, registry: Registry): boolean {
  let found = false;
  mapExpr(e, ref, (name) => {
    found ||= registry.get(name)?.command !== undefined;
    return name;
  });
  return found;
}

/** Same text over ids ⇒ same definition; a number is not reused (one may be under test). */
function keyOf(def: Expr): string | undefined {
  return def.kind === 'call' ? formatExpr(def, (id) => `#${String(id)}`) : undefined;
}

export interface Expansion {
  readonly doc: Document;
  /** Helper id → the object it was made for (absent for the arguments of a claim). */
  readonly helpers: ReadonlyMap<number, number | undefined>;
}

/**
 * The document with the commands in the objects `only` (default: everywhere, the claims and
 * assumptions included) written out. A helper equal to an earlier object is that object.
 */
export function expandDocument(
  doc: Document,
  registry: Registry,
  options: { readonly only?: number; readonly style?: (own: Style) => Style } = {},
): Expansion {
  const helpers = new Map<number, number | undefined>();
  const own = registry.forDocument(doc);
  if (doc.commands === undefined || doc.commands.length === 0) return { doc, helpers };
  const styled = options.style ?? ((s: Style): Style => ({ ...s, hidden: true, noimage: true }));
  const taken = new Set(doc.objects.map((o) => o.name));
  const starts = new Map<string, number>();
  const byDef = new Map<string, number>();
  const objects: DocObject[] = [];
  let nextId = doc.nextId;
  const adder =
    (owner: DocObject | undefined): Add =>
    (name, def, style) => {
      const key = keyOf(def);
      const same = key === undefined ? undefined : byDef.get(key);
      if (same !== undefined) return ref(same);
      const id = nextId;
      nextId += 1;
      const free = availableName(name, taken, starts);
      taken.add(free);
      if (key !== undefined) byDef.set(key, id);
      helpers.set(id, owner?.id);
      const layers = owner?.layers ?? [MAIN_LAYER_ID];
      objects.push({ id, name: free, def, style: styled(style), layers });
      return ref(id);
    };
  for (const o of doc.objects) {
    const here = options.only === undefined || options.only === o.id;
    const def = here && usesCommand(o.def, own) ? expandExpr(o.def, own, adder(o)) : o.def;
    objects.push(
      def === o.def
        ? o
        : { ...o, def, style: { ...commandStyle(doc.commands, o.def), ...o.style } },
    );
    const key = keyOf(def);
    if (key !== undefined && o.managedBy === undefined && !byDef.has(key)) byDef.set(key, o.id);
  }
  const all = options.only === undefined;
  const args = (xs: readonly Expr[]): readonly Expr[] =>
    all && xs.some((x) => usesCommand(x, own))
      ? xs.map((x) => expandExpr(x, own, adder(undefined)))
      : xs;
  const claims = doc.claims.map((c) => ({ ...c, args: args(c.args) }));
  const assumptions = doc.assumptions.map((a) => ({ ...a, args: args(a.args) }));
  return { doc: { ...doc, nextId, objects, claims, assumptions }, helpers };
}

/** The most built-in calls one object is written with by inlineCommands. */
const MAX_INLINE_CALLS = 200;

/** The number of calls `e` has once its commands are written into it. */
function inlineSize(e: Expr, registry: Registry, sizeOf: (id: number) => number): number {
  if (e.kind === 'ref') return sizeOf(e.id);
  if (e.kind !== 'call') return 0;
  const size = (x: Expr): number => inlineSize(x, registry, sizeOf);
  const args = e.args.map(size);
  const selected = e.selectors.flatMap(selectorExprs).reduce((n, x) => n + size(x), 0);
  const c = registry.get(e.tool)?.command;
  if (c === undefined) return args.reduce((n, x) => n + x, 1 + selected);
  const made = new Map<number, number>();
  const local = (id: number): number => made.get(id) ?? args[id - 1] ?? 0;
  for (const j of neededSteps(c.def, c.step)) {
    const step = c.def.steps[j];
    if (step !== undefined) made.set(stepId(c.def, j), inlineSize(step.def, registry, local));
  }
  return made.get(stepId(c.def, c.step)) ?? 0;
}

/**
 * The document with each command written INTO the objects that use it, as nested calls: no object
 * is added, so whoever lists the figure's objects (packages/discovery) sees the ones it has. An
 * object that would become longer than MAX_INLINE_CALLS, or nested too deeply, keeps its command.
 */
export function inlineCommands(doc: Document, registry: Registry): Document {
  if (doc.commands === undefined || doc.commands.length === 0) return doc;
  const own = registry.forDocument(doc);
  const inline = (e: Expr): Expr => {
    if (!usesCommand(e, own) || inlineSize(e, own, () => 0) > MAX_INLINE_CALLS) return e;
    const written = expandExpr(e, own, (_, def) => def);
    return exprDepth(written) > MAX_EXPR_DEPTH ? e : written;
  };
  const inside = <T extends { readonly args: readonly Expr[] }>(c: T): T => ({
    ...c,
    args: c.args.map(inline),
  });
  return {
    ...doc,
    objects: doc.objects.map((o) => ({ ...o, def: inline(o.def) })),
    claims: doc.claims.map(inside),
    assumptions: doc.assumptions.map(inside),
  };
}
