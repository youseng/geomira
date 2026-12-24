import { exprKinds, objectKinds } from '@geomira/kernel/derived';
import type { Document } from '@geomira/kernel/document';
import type { Expr } from '@geomira/kernel/expr';
import type { Registry } from '@geomira/kernel/registry';
import type { ValueKind } from '@geomira/kernel/value';
import { commandExpression } from '@geomira/lang/command-expression';
import { descriptiveName, type Description } from './descriptive-names';
import { freshName, type NameKind } from './names';
import { TOOLS } from './tools';

/** Only bare calls (or point coordinates) and the common space-separated geometry notation. */
export function unnamedRhs(text: string): string | undefined {
  if (/^(?:claim|assume)\b/u.test(text)) return undefined;
  if (/^(?:[\p{L}_][\p{L}\p{N}_]*\s*)?\(/u.test(text)) return text;
  const simple = /^(line|segment|ray|circle|angle)\s+([^\s[#]+)(.*)$/u.exec(text);
  if (!simple || !/^[A-Z]/u.test(simple[2] ?? '')) return undefined;
  return `${simple[1]}(${simple[2]})${simple[3]}`;
}

function resultNameKind(kinds: readonly ValueKind[], tool: string): NameKind {
  if (tool === 'trace') return 'trace';
  if (tool === 'point') return 'point';
  if (kinds.length && kinds.every((k) => k === 'point' || k === 'ideal_point')) return 'point';
  if (kinds.includes('transform')) return 'transform';
  if (kinds.includes('circle') && kinds.includes('line')) return 'curve';
  if (kinds.includes('conic')) return 'conic';
  if (kinds.includes('line') || kinds.includes('ideal_line')) return 'line';
  if (kinds.includes('circle')) return 'circle';
  if (kinds.includes('polygon')) return 'polygon';
  if (kinds.includes('text')) return 'text';
  if (kinds.includes('angle_mark') || kinds.includes('segment_mark')) return 'mark';
  if (tool === 'angle' || tool === 'dangle') return 'angle';
  return tool === 'dist' ? 'distance' : 'number';
}

const MARKS: Readonly<Record<string, Description['prefix']>> = {
  mark_angle: 'angle',
  mark_right: 'right',
  mark_segment: 'tick',
  dist: 'd',
  angle: 'angle',
  polygon: 'poly',
};

export function commandName(doc: Document, rhs: string, given: Registry): string {
  const registry = given.forDocument(doc);
  const expr = commandExpression(doc, rhs, registry);
  if (!expr) return freshName(doc, 'number');
  const tool = expr.kind === 'call' ? expr.tool : '';
  const kinds = exprKinds(expr, objectKinds(doc, registry), registry) ?? [];
  const kind = resultNameKind(kinds, tool);
  if (kind === 'point' || expr.kind !== 'call') return freshName(doc, kind);
  const namesOf = (arg: Expr) =>
    arg.kind === 'ref' ? doc.objects.find((obj) => obj.id === arg.id)?.name : undefined;
  const names = expr.args.map(namesOf);
  const prefix = MARKS[tool];
  if (prefix) {
    const count = tool === 'mark_segment' ? 2 : tool.startsWith('mark_') ? 3 : names.length;
    return (
      descriptiveName(doc, { prefix, picks: 'all' }, names.slice(0, count)) ?? freshName(doc, kind)
    );
  }
  for (const entry of TOOLS) {
    const b = entry.build;
    if (
      b.kind === 'call' &&
      b.tool === tool &&
      b.describe &&
      b.name === kind &&
      entry.steps.length === names.length
    ) {
      return descriptiveName(doc, b.describe, names) ?? freshName(doc, kind);
    }
  }
  return freshName(doc, kind);
}
