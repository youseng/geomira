import type { Statement } from './ast';
import { atEnd, fail, next, since, type Cursor } from './cursor';
import type { Token } from './token';
import type { Span } from './diagnostic';

/** @stroke "#rrggbb" width x y [x y ...]. Geometry and portable files share this grammar. */
export function parseStroke(
  c: Cursor,
  start: Span,
  number: (c: Cursor) => number | undefined,
): Statement | undefined {
  const color: Token | undefined = next(c);
  const width = number(c);
  const points = [];
  if (color?.kind !== 'string' || width === undefined) {
    fail(c, 'Expected a pen colour and width', 'write @stroke "#334455" 3 0 0 1 1');
    return undefined;
  }
  while (!atEnd(c)) {
    const x = number(c),
      y = number(c);
    if (x === undefined || y === undefined) {
      fail(c, 'Expected a coordinate pair', 'write x y for each sample');
      return undefined;
    }
    points.push({ x, y });
  }
  return { kind: 'stroke', stroke: { color: color.value, width, points }, span: since(c, start) };
}
