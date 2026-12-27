import type { GgbCommand } from './types';

/** GeoGebra can save an anonymous path directly in a command argument, e.g.
 * Point[Circle[A, 2.5]]. Only allow constructors with a single unambiguous
 * result. A branch chosen from saved coordinates needs its own XML element. */
const types = new Map([
  ['Circle', 'conic'],
  ['Incircle', 'conic'],
  ['Line', 'line'],
  ['Ray', 'ray'],
  ['Segment', 'segment'],
  ['OrthogonalLine', 'line'],
  ['PerpendicularLine', 'line'],
  ['LineBisector', 'line'],
  ['PerpendicularBisector', 'line'],
  ['AngleBisector', 'line'],
  ['AngularBisector', 'line'],
  ['Midpoint', 'point'],
  ['TriangleCenter', 'point'],
  ['Distance', 'numeric'],
  ['Radius', 'numeric'],
]);

/** Keep coordinate pairs and nested arguments intact. Both GeoGebra
 * delimiters occur in saved files. No trailing tokens or implicit arguments. */
function argumentsOf(raw: string, start: number): string[] | undefined {
  const closing: string[] = [];
  const inputs: string[] = [];
  let from = start + 1;
  for (let i = start; i < raw.length; i++) {
    const c = raw[i];
    if (c === '(' || c === '[') {
      if (closing.length >= 12) return;
      closing.push(c === '(' ? ')' : ']');
      continue;
    } else if (c === ')' || c === ']') {
      if (closing.pop() !== c) return;
      if (closing.length) continue;
      if (i !== raw.length - 1) return;
    } else if (c !== ',' || closing.length !== 1) continue;
    const input = raw.slice(from, i).trim();
    if (!input || inputs.length >= 4) return;
    inputs.push(input);
    if (!closing.length) return inputs;
    from = i + 1;
  }
  return undefined;
}

export function inlineCommand(raw: string): (GgbCommand & { type: string }) | undefined {
  if (raw.length > 2048) return;
  const match = /^([a-zA-Z]+)\s*(?:\(|\[)/u.exec(raw);
  const name = match?.[1];
  if (!match || !name) return;
  const type = types.get(name);
  if (!type) return;
  const inputs = argumentsOf(raw, match[0].length - 1);
  if (!inputs) return;
  if ((name === 'AngularBisector' || name === 'AngleBisector') && inputs.length !== 3) return;
  if (name === 'Midpoint' && inputs.length !== 2) return;
  return { name, inputs, outputs: [raw], type };
}
