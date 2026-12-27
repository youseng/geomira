/** Definitions without an XML command may still depend on a typed expression.
 * A saved position is a check, never a fallback for a failed expression. */
import { expression } from './expression';
import { coordinates, decimal, displayedNumber, numberOf } from './objects';
import type { Context, XY } from './types';
import type { Item } from './worksheet';

function missing(): never {
  throw new Error('Missing or non-finite saved coordinates.');
}
function point(p: XY): string {
  return 'point(' + decimal(p.x) + ', ' + decimal(p.y) + ')';
}

function equation(item: Item, source: string | undefined, ctx: Context): string {
  // Only independent Cartesian equations. Do not freeze coefficients driven by a slider.
  if (
    source !== undefined &&
    (!/^[xy0-9\s.+*×−·^²/()=-]+$/u.test(source) ||
      !source.includes('=') ||
      ['x', 'y'].some((v) => source.includes(v) && ctx.type(v)))
  )
    throw new Error('Unsupported dependent equation.');
  if (item.type === 'line') {
    const coords = item.fields.get('coords');
    const a = numberOf(coords?.['x']),
      b = numberOf(coords?.['y']),
      c = numberOf(coords?.['z']);
    if (a === undefined || b === undefined || c === undefined || (!a && !b)) missing();
    const norm = Math.hypot(a, b);
    const p = { x: -(a / norm) * (c / norm), y: -(b / norm) * (c / norm) };
    const q = { x: p.x + b / norm, y: p.y - a / norm };
    return 'line(' + point(p) + ', ' + point(q) + ')';
  }
  const m = item.fields.get('matrix');
  const a = numberOf(m?.['A0']),
    b = numberOf(m?.['A1']),
    c = numberOf(m?.['A2']);
  const d = numberOf(m?.['A3']),
    e = numberOf(m?.['A4']),
    f = numberOf(m?.['A5']);
  if (!a || a !== b || c === undefined || d !== 0 || e === undefined || f === undefined)
    throw new Error('Only independent circle equations are supported.');
  const x = -e / a,
    y = -f / a;
  return 'circle(' + point({ x, y }) + ', ' + decimal(Math.sqrt(x * x + y * y - c / a)) + ')';
}

function numeric(item: Item, source: string | undefined, ctx: Context): string {
  const angle = item.type === 'angle';
  const raw = numberOf(item.fields.get('value')?.['val']);
  const saved = raw === undefined ? undefined : decimal(displayedNumber(item, raw));
  const formula = source === undefined ? saved : expression(source, ctx, item.type);
  if (formula === undefined) throw new Error('Missing number.');
  const slider = item.fields.get('slider');
  if (!slider) return formula;
  if (source !== undefined && numberOf(source.replace(/°$/u, '')) === undefined)
    throw new Error('A dependent expression cannot be a free slider.');
  const min = numberOf(slider['min']),
    max = numberOf(slider['max']);
  if (min === undefined || max === undefined || max <= min || saved === undefined)
    throw new Error('Only constant, increasing slider bounds can be imported.');
  const scale = angle ? 180 / Math.PI : 1;
  return 'param(' + decimal(min * scale) + ', ' + decimal(max * scale) + ', ' + saved + ')';
}

export function independent(item: Item, source: string | undefined, ctx: Context): string {
  switch (item.type) {
    case 'point':
    case 'vector':
      if (source !== undefined) return expression(source, ctx, item.type);
      return point(coordinates(item) ?? missing());
    case 'numeric':
    case 'angle':
      return numeric(item, source, ctx);
    case 'line':
    case 'conic':
      return equation(item, source, ctx);
    default:
      throw new Error('Unsupported ' + item.type.slice(0, 128) + '.');
  }
}
