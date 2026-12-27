import { type Field } from '@geomira/num/field';
import { FloatField } from '@geomira/num/float-field';
import type { EvalContext, ExampleArg, ToolSpec, Signature } from '../tool';
import { numbersOf, undef, type Value } from '../value';
import { exactMember, exactPath } from './exact';
import { badArgs } from '../tools/args';
import { knownKind, makeLocus } from './locus';
import { ratioSlot } from './ratio-slot';
import { member } from './member';
import { solve } from './solve';
import { componentAt, type Track } from './geometry';

/** FloatField and its instrumented wrappers all represent scalars as numbers. */
function floatArguments<T>(
  F: Field<T>,
  args: readonly Value<unknown>[],
): args is readonly Value<number>[] {
  return F.kind === 'float' && args.every((v) => numbersOf(v).every((x) => typeof x === 'number'));
}
function floatResult<T>(F: Field<T>, v: Value<unknown>): v is Value<T> {
  return (
    F.kind === 'float' && numbersOf(v).every((x) => typeof x === 'number' && Number.isFinite(x))
  );
}
function compute<T>(
  F: Field<T>,
  args: readonly Value<T>[],
  ctx: EvalContext,
  isPath: boolean,
): Value<T> {
  const [desc, a, b, k, h, slot, third, f, g, anchor] = args;
  const valid = isPath
    ? args.length === 10 &&
      desc?.kind === 'string' &&
      a?.kind === 'point' &&
      b?.kind === 'point' &&
      k?.kind === 'number' &&
      (h?.kind === 'line' || h?.kind === 'circle' || h?.kind === 'string') &&
      slot?.kind === 'number' &&
      [third, f, g, anchor].every((v) => v?.kind === 'point')
    : (desc?.kind === 'line' || desc?.kind === 'circle' || desc?.kind === 'point') &&
      (args.length === 2
        ? a?.kind === 'number' || (a?.kind === 'string' && a.s === 'choose')
        : args.length === 3 && a?.kind === 'number' && b?.kind === 'string');
  if (!valid) return badArgs(isPath ? 'condition_path' : 'condition_member');
  const placement = a?.kind === 'string' ? a : b;
  if (!isPath && placement?.kind === 'string' && placement.s === 'choose')
    return desc?.kind === 'point'
      ? desc
      : undef('Infinitely many solutions. Choose a position on the locus.');
  if (!floatArguments(F, args)) return isPath ? exactPath(F, args, ctx) : exactMember(F, args);
  const result = isPath ? path(args, ctx) : representative(args, ctx);
  return floatResult(F, result)
    ? result
    : undef('The locus is outside the supported numerical range.');
}
/** Canonical .geo representation. All geometry dependencies are real expressions, including
 * the reference angle, the optional distance comparison and the ranking point. */
function path(args: readonly Value<number>[], ctx: EvalContext): Value<number> {
  const [description, a, b, k, h, slot, third, f, g, anchor] = args;
  if (
    description?.kind !== 'string' ||
    a?.kind !== 'point' ||
    b?.kind !== 'point' ||
    k?.kind !== 'number' ||
    slot?.kind !== 'number' ||
    third?.kind !== 'point' ||
    !h
  )
    return undef('Invalid condition arguments.');
  const [kind = '', mode = '', filter = '', , role] = description.s.split('/');
  if (
    !knownKind(kind) ||
    !['region', 'locus', 'all', 'near', 'orient+', 'orient-', 'along+', 'along-'].includes(mode) ||
    !['all', 'less'].includes(filter) ||
    !Number.isInteger(slot.v)
  )
    return undef('Unknown condition or selector.');
  if (h.kind !== 'circle' && h.kind !== 'line' && !(h.kind === 'string' && h.s === 'plane'))
    return undef('Expected a segment, ray, line or circle.');
  if (f?.kind !== 'point' || g?.kind !== 'point' || anchor?.kind !== 'point')
    return undef('Invalid condition reference points.');
  const loc = makeLocus(kind, a, b, k, third, ctx, h.kind === 'string' ? undefined : h);
  const key =
    mode === 'all'
      ? ratioSlot(FloatField, slot.v, kind, role, h, loc.parts[0]?.kind === 'line', a, b)
      : slot.v;
  if (key === undefined) return undef('Inactive branch: no solution on this branch.');
  const res = solve(
    loc,
    h.kind === 'string' ? undefined : h,
    key,
    {
      mode,
      anchor,
      ...(role === 'primary' || role === 'secondary' ? { primary: role === 'primary' } : {}),
      ...(filter === 'less' ? { filter: { a: f, b: g } } : {}),
    },
    ctx,
  );
  return typeof res === 'string' ? undef(res) : res;
}
function representative(args: readonly Value<number>[], ctx: EvalContext): Value<number> {
  const [s, t, component] = args;
  if ((s?.kind !== 'point' && s?.kind !== 'line' && s?.kind !== 'circle') || t?.kind !== 'number')
    return undef('Invalid locus position.');
  const track: Track = s;
  const focal = component?.kind === 'string' && component.s === 'ratio';
  const selected =
    component?.kind === 'string' &&
    !focal &&
    (s.kind !== 'point' || track.componentKey !== undefined)
      ? componentAt(track.components ?? [track], Number(component.s))
      : s;
  if (!selected) return undef('The chosen component is unavailable.');
  const result = member(selected, t.v, ctx, focal);
  return typeof result === 'string' ? undef(result) : result;
}
const a: ExampleArg = ['0', '0'],
  b: ExampleArg = ['2', '0'];
const example: readonly ExampleArg[] = [
  { text: 'equal/locus/all' },
  a,
  b,
  '1',
  { text: 'plane' },
  '0',
  a,
  a,
  a,
  a,
];
const signatures: Signature[] = (['curve', 'string'] as const).map((h) => ({
  params: ['string', 'point', 'point', 'number', h, 'number', 'point', 'point', 'point', 'point'],
}));
export const CONDITION_TOOLS: readonly ToolSpec[] = [
  {
    id: 'condition_path',
    name: 'condition_path',
    family: 'points',
    signatures,
    outputKinds: ['point', 'line', 'circle'],
    compute: (F, args, ctx) => compute(F, args, ctx, true),
    degenerate: ['a disjoint carrier has no solutions'],
    doc: 'A stored conditional construction branch. Its geometric key survives clipping, dragging and file reloads.',
    export: 'numeric',
    examples: [{ args: example }],
  },
  {
    id: 'condition_member',
    name: 'condition_member',
    family: 'points',
    signatures: [
      { params: ['curve', 'string'] },
      { params: ['point', 'string'] },
      { params: ['curve', 'number'] },
      { params: ['point', 'number'] },
      { params: ['curve', 'number', 'string'] },
      { params: ['point', 'number', 'string'] },
    ],
    outputKinds: ['point'],
    compute: (F, args, ctx) => compute(F, args, ctx, false),
    degenerate: ['excluded endpoints give an undefined point'],
    doc: 'Use "choose" to show an isolated solution or await a click on a continuous locus. A draggable point saves its relative position and, when selected, its component.',
    export: 'numeric',
    examples: [{ args: [{ call: 'condition_path', args: example }, '1/3'] }],
  },
];
export function trackOf(s: Value<number> | undefined): Track | undefined {
  return s?.kind === 'point' || s?.kind === 'circle' || s?.kind === 'line' ? s : undefined;
}
