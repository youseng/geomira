/**
 * A figure's commands as tools (ADR-0279): `name` is the first result and `name.P` the step P,
 * each with one signature per number of arguments a call may give. Everything that reads the
 * registry (types, search, completions, messages) then works for them as for built-in tools.
 */
import { commandProblem, inputCapability, inputKinds, mainStep, stepId, stepTool } from './command';
import type { CommandDef } from './document';
import { evalExpr } from './eval-expr';
import { call, ref } from './expr';
import type { Registry } from './registry-type';
import { staticKinds } from './selector-check';
import type { Signature, ToolFamily, ToolSpec } from './tool';
import type { ValueKind } from './value';

/** The kinds each step can have (undefined: a call in it takes no such arguments). */
function stepKinds(def: CommandDef, registry: Registry): (readonly ValueKind[] | undefined)[] {
  const kinds = new Map<number, readonly ValueKind[] | undefined>(
    def.inputs.map((i, at) => [at + 1, inputKinds(i.kind)]),
  );
  return def.steps.map((s, j) => {
    const k = staticKinds(s.def, (id) => kinds.get(id), registry);
    kinds.set(stepId(def, j), k);
    return k;
  });
}

function familyOf(kinds: readonly ValueKind[]): ToolFamily {
  if (kinds.includes('circle') || kinds.includes('conic')) return 'circles';
  if (kinds.includes('line') || kinds.includes('polygon')) return 'lines';
  if (kinds.includes('number')) return 'measures';
  return kinds.includes('transform') ? 'transformations' : 'points';
}

/**
 * One signature per number of trailing defaults left out. `radical`: a use is never tested mod p
 * as it stands (packages/claims reads the written-out steps instead, command-expand.ts).
 */
function signatures(def: CommandDef, output: readonly ValueKind[]): Signature[] {
  const params = def.inputs.map((i) => inputCapability(i.kind));
  const least = def.inputs.filter((i) => i.value === undefined).length;
  return Array.from({ length: params.length - least + 1 }, (_, k) => ({
    params: params.slice(0, params.length - k),
    output,
    radical: true,
  }));
}

/**
 * The tools of `def`: its main tool first, then one per step. `registry` is read when a call is
 * evaluated, so it may be the registry these tools are being added to.
 */
function toolsOf(def: CommandDef, before: Registry, registry: () => Registry): ToolSpec[] {
  const kinds = stepKinds(def, before);
  const tool = (name: string, step: number): ToolSpec => {
    const output = kinds[step] ?? [];
    return {
      id: name,
      name,
      family: familyOf(output),
      signatures: signatures(def, output),
      outputKinds: output,
      command: { def, step },
      compute: (F, args, ctx) =>
        evalExpr(
          call(
            name,
            args.map((_, i) => ref(i + 1)),
          ),
          {
            F,
            ctx,
            registry: registry(),
            values: new Map(args.map((a, i) => [i + 1, a])),
            names: new Map(),
          },
        ),
      degenerate: [],
      export: 'numeric',
      doc: def.about ?? 'A command of this figure',
      examples: [],
    };
  };
  return [tool(def.name, mainStep(def)), ...def.steps.map((_, j) => tool(stepTool(def, j), j))];
}

/**
 * `base` with the commands added in order. A definition that is not valid adds nothing, so a use
 * of it is an unknown tool (the edits and the language refuse such definitions with the reason).
 */
export function commandTools(
  commands: readonly CommandDef[],
  base: Registry,
  build: (main: readonly ToolSpec[], all: ReadonlyMap<string, ToolSpec>) => Registry,
): Registry {
  const all = new Map<string, ToolSpec>(base.tools.map((t) => [t.name, t]));
  const main = [...base.tools];
  let current = base;
  for (const def of commands) {
    if (commandProblem(def, (n) => all.get(n)) !== undefined) continue;
    for (const [i, t] of toolsOf(def, current, () => current).entries()) {
      all.set(t.name, t);
      if (i === 0) main.push(t);
    }
    current = build(main, all);
  }
  return current;
}
