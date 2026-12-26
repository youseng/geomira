/**
 * What a GUI tool writes in the text language (ADR-0089), with placeholder names for its picks:
 * `circumcircle(A, B, C)`, `foot(A, l)`, `rotate(X, A, angle)`, `P, Q = intersect(a, b)`. Shown in tool search and the
 * tool card so the palette teaches the command bar. A test resolves every form's call in the
 * kernel registry with values of the picks' kinds.
 *
 * Degenerate cases: a tool that writes no call of its own (Move, Point, Point on object, Draw,
 * Add Text, Claim, Layer from transform, a point satisfying a condition) → undefined.
 */
import { assertNever } from '@geomira/num/assert';
import type { PickKind, ToolStep, ToolUI } from './tool-ui';

/** The placeholder names of each kind of pick, used in turn. */
const NAMES: Readonly<Record<PickKind, readonly string[]>> = Object.freeze({
  point: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
  ppoint: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
  line: ['l', 'm', 'n', 'k'],
  pline: ['l', 'm', 'n', 'k'],
  line_or_points: ['l', 'm', 'n', 'k'],
  circle: ['c', 'd', 'e'],
  oval: ['c', 'd', 'e'],
  curve: ['a', 'b'],
  figure: ['X'],
  mapped_figure: ['X'],
  mirror: ['s'],
  transform: ['T'],
  conic: ['e'],
  polygon: ['p'],
});

/** One name per step; kinds that share names (point and ppoint) share the turn. */
function placeholders(steps: readonly ToolStep[]): string[] {
  const used = new Map<string, number>();
  return steps.map((s) => {
    const names = NAMES[s.pick];
    const key = names.join();
    const i = used.get(key) ?? 0;
    used.set(key, i + 1);
    return names[i] ?? `${names[0] ?? 'x'}${String(i + 1)}`;
  });
}

/** The tool's number as an argument ("angle", "radius", "n"). */
function valueName(tool: ToolUI): string[] {
  if (tool.value === undefined) return [];
  if (tool.value.integerRange !== undefined) return ['n'];
  return [(tool.value.label.split(/[ (]/u)[0] ?? 'value').toLowerCase()];
}

/** The tool's text form (see the module comment). */
export function toolForm(tool: ToolUI): string | undefined {
  const args = placeholders(tool.steps);
  const more = tool.rest === undefined ? '' : ', …';
  const b = tool.build;
  switch (b.kind) {
    case 'call':
      return `${b.tool}(${[...args, ...valueName(tool)].join(', ')}${more})`;
    case 'intersection':
      // Two curves may meet twice: the two-name form reads both (ADR-0025).
      return `P, Q = intersect(${args.join(', ')})`;
    case 'focus':
      return 'foci(c)';
    case 'tangent':
      return `tangent(${args.join(', ')})`;
    case 'text':
      return `text(${args.join(', ')}, "…")`;
    case 'own':
      return b.form;
    case 'none':
    case 'textBox':
    case 'claim':
    case 'derivedLayer':
      return undefined;
    default:
      return assertNever(b, 'build');
  }
}
