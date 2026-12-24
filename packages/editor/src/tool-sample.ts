/**
 * What a command makes, on a small sample figure (ADR-0280): the live picture beside the form, and
 * the check that a definition gives something. The inputs are objects in general position named as
 * the command names them; every step is a call of the command itself, so the picture is what a use
 * would be.
 *
 * Degenerate: a result that is undefined on the sample → `undefined_` says which and why; a step
 * with nothing to draw (a number, a map) is left out.
 */
import { stepTool } from '@geomira/kernel/command';
import {
  emptyDocument,
  MAIN_LAYER_ID,
  type CommandDef,
  type DocObject,
  type InputKind,
} from '@geomira/kernel/document';
import { call, lit, ref, type Expr } from '@geomira/kernel/expr';
import { fromInteger } from '@geomira/num/rational';
import { parse } from '@geomira/lang/parse';
import { buildScene } from '@geomira/scene/build';
import type { Scene } from '@geomira/scene/types';
import { envFor, evaluationOf, type EditorEnv } from './state';

const SAMPLE = `@version 1
A = (0, 0)
B = (5, 0)
C = (1.4, 3.6)
D = (5.6, 3)
E = (2.8, -1.4)
F = (-1.2, 2)
G = (3.3, 4.4)
H = (6.8, 1.2)
I = (0.3, 5)
J = (4.4, -2.6)
K = (-1.6, -1.2)
L = (7.1, 4.6)
l = line((-1, -1.1), (5, 1.7))
m = line((0, 4), (6, 1.4))
n = line((-1, 2.6), (5, -1.6))
u = line((3.4, -1.6), (4.3, 4.4))
v = line((0.2, -1.5), (1.3, 5))
w = line((-1, 4.6), (7, 3.3))
c = circle((0.6, 1), (2, 1))
d = circle((4.6, 1.6), (5.5, 1.6))
f = circle((2.6, 3.4), (3.3, 3.4))
h = circle((1.8, -0.9), (2.9, -0.7))
e = conic((5.5, 1.5), (-0.5, 1.5), (2.5, 3), (2.5, 0), (4.3, 2.7))
g = conic((6, 3.5), (2, 3.5), (4, 4.5), (4, 2.5), (5.2, 4.3))
p = polygon((0, 0), (5, 0.4), (1.4, 3.6))
q = polygon((4, 3), (6, 3.5), (5, 5))
`;

/** Which names of the sample stand for each kind. */
const OF_KIND: Readonly<Record<Exclude<InputKind, 'number'>, string>> = Object.freeze({
  point: 'ABCDEFGHIJKL',
  line: 'lmnuvw',
  circle: 'cdfh',
  conic: 'eg',
  polygon: 'pq',
});

export interface ToolSample {
  /** What the tool asks for. */
  readonly inputs: Scene;
  /** The steps it does not give. */
  readonly helpers: Scene;
  /** What it gives. */
  readonly made: Scene;
  /** The results that are undefined on the sample, with the reason. */
  readonly missing: readonly string[];
}

/** The definitions of the sample's inputs, in the command's order. */
function inputDefs(def: CommandDef, env: EditorEnv): Expr[] {
  const { doc } = parse(SAMPLE, env.registry);
  const used = new Map<InputKind, number>();
  return def.inputs.map((i): Expr => {
    if (i.kind === 'number') return i.value ?? lit(fromInteger(2));
    const names = OF_KIND[i.kind];
    const at = used.get(i.kind) ?? 0;
    used.set(i.kind, at + 1);
    const name = names[at % names.length];
    return doc.objects.find((o) => o.name === name)?.def ?? lit(fromInteger(0));
  });
}

/** Draws a command on the sample. `commands`: it and the ones it is built from. */
export function toolSample(
  def: CommandDef,
  commands: readonly CommandDef[],
  given: EditorEnv,
): ToolSample {
  const inputs = inputDefs(def, given);
  const args = def.inputs.map((_, i) => ref(i + 1));
  const names = [...def.inputs.map((i) => i.name), ...def.steps.map((s) => s.name)];
  const defs = [...inputs, ...def.steps.map((_, j) => call(stepTool(def, j), args))];
  const objects = defs.map((d, i): DocObject => {
    const id = i + 1;
    return { id, name: names[i] ?? '', def: d, style: {}, layers: [MAIN_LAYER_ID] };
  });
  const doc = { ...emptyDocument(), commands, objects, nextId: objects.length + 1 };
  const values = evaluationOf(doc, envFor(doc, given)).values;
  const scene = (keep: (index: number) => boolean) =>
    buildScene({ ...doc, objects: objects.filter((_, i) => keep(i)) }, values);
  const step = (i: number) => def.steps[i - inputs.length];
  return {
    inputs: scene((i) => i < inputs.length),
    helpers: scene((i) => step(i)?.result === false),
    made: scene((i) => step(i)?.result === true),
    missing: objects.flatMap((o, i) => {
      const v = values.get(o.id);
      return step(i)?.result === true && v?.kind === 'undefined' ? [`${o.name}: ${v.reason}`] : [];
    }),
  };
}
