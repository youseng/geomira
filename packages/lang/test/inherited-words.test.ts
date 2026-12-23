import { describe, expect, it } from 'vitest';
import { createRegistry } from '@geomira/kernel/registry';
import { parsePortable } from '../src/portable';

const registry = createRegistry();
const messages = (line: string) =>
  parsePortable(`@version 1\n${line}\n`, registry).diagnostics.map((d) => d.message);

describe('words inherited from Object.prototype get ordinary diagnostics (ADR-0273)', () => {
  it('a style word', () => {
    for (const w of ['constructor', 'valueOf', 'hasOwnProperty'])
      expect(messages(`A = (0, 0) @${w}`).length).toBeGreaterThan(0);
  });

  it('an escape, never the source of a JavaScript function', () => {
    for (const w of ['constructor', 'toString', 'valueOf'])
      for (const line of [`A = \\${w}`, `\\${w} = line((0, 0), (1, 1))`]) {
        const m = messages(line);
        expect(m.length).toBeGreaterThan(0);
        expect(m.join('\n')).not.toContain('native code');
      }
  });
});
