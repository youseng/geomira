/** Read a paper, lesson or alternative after a real edit and portable round trip. */
import { expect } from 'vitest';
import { parsePortable } from '@geomira/lang/portable';
import { CONTEST_EXAMPLES, WALKTHROUGHS } from '../src/examples';
import { CONSTRUCTIONS } from '../src/construction-variants';
import { registry } from './helpers';
import { measurements } from './regional-geometry';

export function sourceOf(id: string) {
  const found = id.includes('--')
    ? CONSTRUCTIONS.find((v) => v.id === id)?.text
    : [...CONTEST_EXAMPLES, ...WALKTHROUGHS].find((e) => e.id === id)?.text;
  if (!found) throw new Error('Missing ' + id);
  return found;
}

/** Keep a slider's bounds or a glider's carrier intact when changing its final parameter. */
export function trial(id: string, inputs: Record<string, string | number> = {}) {
  const paper = id.replace(/^walk-/u, '').replace(/--.*$/u, '');
  return measurements(paper, () => {
    const lines = sourceOf(id).split('\n');
    for (const [name, input] of Object.entries(inputs)) {
      const prefix = name + ' = ';
      const row = lines.findIndex((line) => line.startsWith(prefix));
      const line = lines[row];
      const expr = line?.slice(prefix.length).split('[')[0]?.trim();
      if (!line || !expr) throw new Error('Missing ' + name + ' in ' + id);
      let next: string;
      if (typeof input === 'number') {
        expect(expr, id + ' ' + name).toMatch(/^(param|on)\(/u);
        next = expr.slice(0, expr.lastIndexOf(',') + 1) + ' ' + String(input) + ')';
      } else {
        expect(expr, id + ' ' + name).toMatch(/^\(/u);
        next = input;
      }
      lines[row] = prefix + next + line.slice(prefix.length + expr.length);
    }
    const text = lines.join('\n');
    expect(parsePortable(text, registry).diagnostics).toEqual([]);
    return text;
  });
}

export const copies = (id: string) => [id, 'walk-' + id];
