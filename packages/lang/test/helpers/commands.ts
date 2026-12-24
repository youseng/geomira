/** Figures with commands for the tests of ADR-0279. */
import { commandProblem } from '@geomira/kernel/command';
import {
  INPUT_KINDS,
  type CommandDef,
  type CommandStep,
  type Document,
  type InputKind,
} from '@geomira/kernel/document';
import { objectKinds } from '@geomira/kernel/derived';
import { call, mapExpr, ref, refsOf, type Expr } from '@geomira/kernel/expr';
import type { Registry } from '@geomira/kernel/registry';
import type { ValueKind } from '@geomira/kernel/value';

export const APOLLONIUS = `command apollonius(A: point, B: point, k: number = 2) "Points X with XA = k·XB"
  P = divide(A, B, k / (1 + k))
  Q = divide(A, B, k / (k - 1))
  result c = diameter_circle(P, Q)
end
`;

export const MEDIAL = `command medial(A: point, B: point, C: point)
  result D = midpoint(B, C)
  result E = midpoint(C, A)
  result F = midpoint(A, B)
end
`;

/** A 3-4-5-ish triangle with rational coordinates. */
export const TRIANGLE = `A = (0, 0)
B = (3, 0)
C = (1, 4)
`;

export const text = (...parts: string[]): string => `@version 1\n${parts.join('')}`;

/** The input kind that takes every value of these kinds, when one does. */
function inputKindOf(kinds: readonly ValueKind[] | undefined): InputKind | undefined {
  const [only, other] = kinds ?? [];
  return other === undefined ? INPUT_KINDS.find((k) => k === only) : undefined;
}

const usesInputTool = (e: Expr, registry: Registry): boolean => {
  let found = false;
  mapExpr(e, ref, (n) => {
    found ||= registry.get(n)?.input === true;
    return n;
  });
  return found;
};

/**
 * The same figure with object `id` made by a command of its own: the objects it is built from
 * become steps down to `depth` levels, what they are built from becomes the inputs. Undefined
 * when the object cannot be a command's step (a free point, or an input of another kind).
 */
export function asCommand(
  doc: Document,
  id: number,
  depth: number,
  registry: Registry,
): Document | undefined {
  const kinds = objectKinds(doc, registry);
  const byId = new Map(doc.objects.map((o) => [o.id, o]));
  const steps = new Set<number>();
  const inputs = new Set<number>();
  const visit = (x: number, left: number): void => {
    const o = byId.get(x);
    if (o === undefined || steps.has(x)) return;
    if (left <= 0 || usesInputTool(o.def, registry) || refsOf(o.def).length === 0) {
      inputs.add(x);
      return;
    }
    steps.add(x);
    inputs.delete(x);
    for (const r of refsOf(o.def)) visit(r, left - 1);
  };
  visit(id, depth);
  const [ins, body] = [[...inputs], doc.objects.filter((o) => steps.has(o.id))];
  if (!steps.has(id) || ins.length === 0 || ins.length > 12) return undefined;
  const local = new Map([...ins, ...body.map((o) => o.id)].map((x, i) => [x, i + 1]));
  const inputKinds = ins.map((x) => inputKindOf(kinds.get(x)));
  if (inputKinds.includes(undefined)) return undefined;
  const def: CommandDef = {
    name: 'mine',
    inputs: ins.map((x, i) => ({
      name: byId.get(x)?.name ?? '',
      kind: inputKinds[i] ?? 'point',
    })),
    steps: body.map((o): CommandStep => ({
      name: o.name,
      def: mapExpr(o.def, (r) => ref(local.get(r) ?? 0)),
      result: o.id === id,
      style: {},
    })),
  };
  if (commandProblem(def, (n) => registry.get(n)) !== undefined) return undefined;
  const use = call('mine', ins.map(ref));
  return {
    ...doc,
    commands: [def],
    objects: doc.objects.map((o) => (o.id === id ? { ...o, def: use } : o)),
  };
}
