/**
 * What a tool's picks look like (ADR-0275): a small sample figure, the objects of it the tool
 * picks in order, and what it then builds, for the tool card's short animation. The tool itself
 * is run on the sample through the same feed as "select first, then the tool"
 * (selection-feed.ts), so the picture cannot differ from what the tool does.
 *
 * The sample has points, lines, circles, a triangle and a map in general position. The
 * picks are the first objects of each step's kind that give something new, defined and drawn,
 * within TRIES attempts.
 *
 * Degenerate cases: a tool that takes no picks, types text, or works through its own panel →
 * undefined; a tool whose result is not drawn (a map, a number) or that no try of the sample
 * satisfies → undefined, and the card shows its words alone.
 */
import type { Value } from '@geomira/kernel/value';
import { parsePortable } from '@geomira/lang/portable';
import { buildScene } from '@geomira/scene/build';
import type { Scene } from '@geomira/scene/types';
import { applyEdit } from './edit';
import { tryTool } from './selection-feed';
import { createEditor, type EditorEnv, type EditorState } from './state';
import type { ToolId } from './tool-state';
import type { PickKind, ToolStep, ToolUI } from './tool-ui';
import { toolUI } from './tools';

/** Points in general position, then one object or more of every other kind. */
const SAMPLE = `@version 1
A = (0, 0)
B = (5, 0)
C = (1.4, 3.6)
D = (5.6, 3)
E = (2.8, -1.4)
F = (-1.2, 2)
l = line((-1, -1.1), (5, 1.7))
m = line((0, 4), (6, 1.4))
n = line((-1, 2.6), (5, -1.6))
c = circle((0.6, 1), (2, 1))
d = circle((4.6, 1.6), (5.5, 1.6))
f = circle((2.6, 3.4), (3.3, 3.4))
t = polygon((0.4, 0.4), (2, 0.6), (1, 2))
T = reflect(l)
k = ellipse((0.6, 1.4), (4.4, 1.4), (2.5, 3))
s = circle(A, B, C)
`;

const PICKS: Readonly<Record<PickKind, readonly string[]>> = Object.freeze({
  point: ['A', 'B', 'C', 'D', 'E', 'F'],
  ppoint: ['A', 'B', 'C', 'D', 'E', 'F'],
  line: ['l', 'm', 'n'],
  pline: ['l', 'm', 'n'],
  line_or_points: ['l', 'm', 'n'],
  circle: ['c', 'd', 'f'],
  oval: ['c', 'd', 'f'],
  curve: ['l', 'c', 'd'],
  figure: ['t', 'C', 'A'],
  mapped_figure: ['t', 'C', 'A'],
  mirror: ['l', 'A', 'B'],
  transform: ['T'],
  conic: [],
  polygon: ['t'],
});

/** Tools with a panel, a text field or a stroke of their own: their card has words only. */
const WORDS_ONLY: readonly ToolId[] = Object.freeze([
  'text',
  'text_box',
  'draw',
  'claim',
  'trace',
  'move_such_that',
  'condition_point',
  'derived_layer',
  'own',
]);

/** The most choices of picks tried for one tool. */
const TRIES = 60;

export interface ToolDemo {
  /** The picked objects, in the order of the picks. */
  readonly picks: readonly number[];
  /** The picked objects, drawn. */
  readonly sample: Scene;
  /** What the tool builds from them, drawn. */
  readonly made: Scene;
}

/** The steps the demo fills: a repeated step is picked until the tool has three picks. */
function demoSteps(tool: ToolUI): readonly ToolStep[] {
  const { steps, rest } = tool;
  if (rest === undefined) return steps;
  const more = Math.max(1, 3 - steps.length);
  return [...steps, ...Array.from({ length: more }, () => rest)];
}

/** Every choice of distinct sample objects for the steps, in reading order. */
function* choices(steps: readonly ToolStep[], used: readonly string[] = []): Generator<string[]> {
  const [step, ...rest] = steps;
  if (step === undefined) {
    yield [...used];
    return;
  }
  for (const name of PICKS[step.pick])
    if (!used.includes(name)) yield* choices(rest, [...used, name]);
}

function only(state: EditorState, env: EditorEnv, keep: (id: number) => boolean): Scene {
  const scene = buildScene(state.doc, state.values.values, env.registry);
  return { ...scene, primitives: scene.primitives.filter((p) => keep(p.id)), unavailable: [] };
}

const defined = (v: Value<number> | undefined) => v !== undefined && v.kind !== 'undefined';

/** The demo with these picks, or undefined when the tool builds nothing drawn from them. */
function attempt(
  state: EditorState,
  tool: ToolUI,
  names: readonly string[],
  env: EditorEnv,
): ToolDemo | undefined {
  const picks = names.flatMap((n) => state.doc.objects.find((o) => o.name === n)?.id ?? []);
  if (picks.length !== names.length) return undefined;
  const chosen = applyEdit(state, { kind: 'select', ids: picks, mode: 'replace' }, env);
  if (!chosen.ok) return undefined;
  const r = tryTool(chosen.state, tool.id, 'exact', env);
  if (typeof r !== 'object' || !r.ok) return undefined;
  const old = new Set(state.doc.objects.map((o) => o.id));
  const added = r.state.doc.objects.filter((o) => !old.has(o.id));
  if (!added.every((o) => defined(r.state.values.values.get(o.id)))) return undefined;
  const made = only(r.state, env, (id) => !old.has(id));
  if (made.primitives.length === 0) return undefined;
  return { picks, sample: only(state, env, (id) => picks.includes(id)), made };
}

/** The tool's demo (see the module comment), or undefined: its card has words only. */
export function toolDemo(id: ToolId, env: EditorEnv): ToolDemo | undefined {
  const tool = toolUI(id);
  if (tool === undefined || tool.steps.length === 0 || WORDS_ONLY.includes(id)) return undefined;
  if (tool.build.kind === 'none') return undefined;
  const state = createEditor(parsePortable(SAMPLE, env.registry).doc, env);
  if (id === 'arc_midpoint') return attempt(state, tool, ['s', 'A', 'B'], env);
  if (id === 'foci') return attempt(state, tool, ['k'], env);
  let tries = 0;
  for (const names of choices(demoSteps(tool))) {
    if (tries++ >= TRIES) return undefined;
    const demo = attempt(state, tool, names, env);
    if (demo !== undefined) return demo;
  }
  return undefined;
}
