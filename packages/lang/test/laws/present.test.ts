import fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import { checkInvariants } from '@geomira/kernel/invariants';
import { emptyDocument, MAIN_LAYER_ID, type View } from '@geomira/kernel/document';
import { sameUpToIds } from '../../src/canonical';
import { parse } from '../../src/parse';
import { print } from '../../src/print';
import { parseOk, registry, runs } from '../helpers/lang';

const prose = fc
  .array(
    fc.constantFrom(
      '"',
      '\\',
      '\n',
      '\t',
      'বাংলা',
      '∠',
      '👋',
      '∥',
      '中',
      '$$x^2$$',
      '#',
      ']',
      ',',
      ' ',
    ),
    { maxLength: 32 },
  )
  .map((a) => a.join(''));
const dim = fc.double({ min: Number.MIN_VALUE, max: Number.MAX_VALUE, noNaN: true });

describe('S5 • views in the file and the Text panel', () => {
  it('retains exact prose, empty questions and positive finite frame sizes at the same version', () => {
    fc.assert(
      fc.property(prose, prose, dim, dim, (ask, note, width, height) => {
        const view: View = {
          name: 'first',
          layerVisibility: { [MAIN_LAYER_ID]: true },
          viewport: { cx: 0, cy: 2, zoom: 4 },
          frame: { width, height },
          ask,
          note,
        };
        const doc = { ...emptyDocument(), views: [view] };
        const text = print(doc);
        const read = parseOk(text);
        expect(text.startsWith('@version 1\n')).toBe(true);
        expect(read.views).toEqual(doc.views);
        expect(checkInvariants(read)).toEqual([]);
        expect(sameUpToIds(read, doc)).toBe(true);
        expect(print(read)).toBe(text);
      }),
      { seed: 282, numRuns: runs(250) },
    );
  });

  it('preserves legacy bytes and distinguishes absence, clear and inherit', () => {
    const old = '@version 1\n@view before [layers=main] [viewport=0,3,28]\n';
    expect(print(parseOk(old))).toBe(old);
    const next = old + '@view change [ask="Why?"] [note="Wait."]\n@view hold\n@view end [ask=""]\n';
    expect(print(parseOk(next))).toBe(next);
    expect(parseOk(next).views.map((v) => v.ask)).toEqual([undefined, 'Why?', undefined, '']);
  });

  it.each([
    'frame=2,3',
    'frame=1',
    'ask=123',
    'note=wait',
    'ask',
    'ask="one",ask="two"',
    'ask="' + 'a'.repeat(401) + '"',
    'note="' + 'n'.repeat(4001) + '"',
  ])('omits only a malformed view at index %#', (bad) => {
    const r = parse('@version 1\n@view start\n@view bad [' + bad + ']\n@view finish\n', registry);
    expect(r.doc.views.map((v) => v.name)).toEqual(['start', 'finish']);
    expect(r.diagnostics.some((d) => d.severity === 'error')).toBe(true);
  });

  it.each(['0,2', '-1,3', '2,3,4', '1,1e999', 'x,4', '3,0', '1'])(
    'refuses invalid framing %s',
    (pair) => {
      const r = parse('@version 1\n@view bad [viewport=0,0,1] [frame=' + pair + ']\n', registry);
      expect(r.doc.views).toHaveLength(0);
      expect(r.diagnostics.some((d) => d.severity === 'error')).toBe(true);
    },
  );
});
