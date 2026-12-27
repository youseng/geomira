import type { Value } from '@geomira/kernel/value';
import { EPS, EXPORT_TOL } from '@geomira/num/tolerance';
import { coordinates, displayedNumber, numberOf } from './objects';
import type { Item } from './worksheet';

function near(a: number, b: number, scale = 1): boolean {
  if (!Number.isFinite(a) || !Number.isFinite(b) || !Number.isFinite(scale)) return false;
  return Math.abs(a - b) <= EXPORT_TOL * scale + EPS * Math.max(Math.abs(a), Math.abs(b));
}

function sameLine(item: Item, value: Value<number>, scale: number): boolean {
  if (value.kind !== 'line') return false;
  const coords = item.fields.get('coords');
  if (!coords) return true;
  const a = numberOf(coords['x']),
    b = numberOf(coords['y']),
    c = numberOf(coords['z']);
  if (a === undefined || b === undefined || c === undefined) return false;
  const length = Math.hypot(a, b);
  const { p, d } = value;
  return (
    length > 0 &&
    near((a * p.x + b * p.y) / length, -c / length, scale) &&
    near((a * d.x + b * d.y) / (length * Math.hypot(d.x, d.y)), 0)
  );
}

/** GeoGebra stores the six independent entries of a symmetric matrix. Multiplying
 * all entries by any nonzero number gives exactly the same equation. */
function sameConic(item: Item, value: Value<number>, scale: number): boolean {
  if (value.kind !== 'circle' && value.kind !== 'conic') return false;
  const matrix = item.fields.get('matrix');
  if (!matrix) return true;
  const entries = Array.from({ length: 6 }, (_, i) => numberOf(matrix['A' + String(i)]));
  const [aa, bb, cc, ab, ac, bc] = entries;
  if (
    aa === undefined ||
    bb === undefined ||
    cc === undefined ||
    ab === undefined ||
    ac === undefined ||
    bc === undefined
  )
    return false;

  if (value.kind === 'circle') {
    if (!aa || !near(bb / aa, 1) || !near(ab / aa, 0)) return false;
    const x = -ac / aa,
      y = -bc / aa;
    return (
      near(x, value.c.x, scale) &&
      near(y, value.c.y, scale) &&
      near(Math.sqrt(x * x + y * y - cc / aa), Math.sqrt(value.r2), scale)
    );
  }
  const coeffs = [value.a, value.c, value.f, value.b, value.d, value.e];
  const factor = Math.hypot(aa, bb, ab);
  const ratio = Math.hypot(value.a, value.c, value.b);
  return (
    factor > 0 &&
    ratio > 0 &&
    [1, -1].some((sign) =>
      coeffs.every((v, i) => near((sign * v) / ratio, (entries[i] ?? 0) / factor)),
    )
  );
}

function sameNumber(item: Item, value: Value<number>): boolean {
  if (value.kind !== 'number') return false;
  const raw = item.fields.get('value')?.['val'];
  if (raw === undefined) return true;
  const n = numberOf(raw);
  return n !== undefined && near(value.v, displayedNumber(item, n));
}

/** Match each saved value independently. A valid construction on the other branch
 * is still a failed import of this object, so its dependants must not be built. */
export function matches(item: Item, value: Value<number>, scale: number): boolean {
  switch (item.type) {
    case 'point':
    case 'vector': {
      if (value.kind !== 'point') return false;
      if (!item.fields.has('coords')) return true;
      const point = coordinates(item);
      return !!point && near(value.x, point.x, scale) && near(value.y, point.y, scale);
    }
    case 'line':
    case 'ray':
    case 'segment':
      return sameLine(item, value, scale);
    case 'conic':
    case 'conicpart':
      return sameConic(item, value, scale);
    case 'angle':
    case 'numeric':
      return sameNumber(item, value);
    case 'polygon':
      return value.kind === 'polygon';
    case 'text':
      return value.kind === 'text';
    default:
      return false;
  }
}
