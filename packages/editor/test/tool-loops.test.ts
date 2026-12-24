/** ADR-0281: `repeat` in the form of a tool. */
import { describe, expect, it } from 'vitest';
import { readLibrary } from '../src/tool-library';
import { setTimes, toggleRepeat } from '../src/tool-loops';
import { draftOf, draftText, readDraft } from '../src/tool-maker';
import { env } from './helpers/editor';

describe('repeating steps in the form (ADR-0281)', () => {
  const text = [
    'command halves(A: point, B: point)',
    '  P = A',
    '  # nearer each time',
    '  repeat 4  # times',
    '    P = midpoint(P, B)',
    '  end  # done',
    '  result Q = P',
    'end',
    '',
  ].join('\n');
  const { registry } = env;
  const [def] = readLibrary(`@version 1\n${text}`, registry).library;
  if (def === undefined) throw new Error('no command');

  it('shows a loop as rows once, and reads back the same command with its comments', () => {
    const d = draftOf(def);
    expect(d.steps.map((s) => [s.name, s.loop?.times])).toEqual([
      ['P', undefined],
      ['P', '4'],
      ['Q', undefined],
    ]);
    expect(readDraft(d, [], registry)).toEqual({ def, problems: [] });
  });

  it('a row joins the loop beside it, and one taken from the middle leaves two', () => {
    const rows = ['P', 'Q', 'R'].map((name) => ({
      ...{ name, text: 'midpoint(A, B)', result: true, style: '' },
    }));
    const start = { ...draftOf(def), steps: rows };
    const all = [0, 1, 2].reduce(toggleRepeat, start);
    expect(new Set(all.steps.map((s) => s.loop?.key)).size).toBe(1);
    const six = setTimes(all, all.steps[0]?.loop?.key ?? -1, '6');
    expect(draftText(six).match(/repeat 6/gu)).toHaveLength(1);
    const two = toggleRepeat(six, 1);
    expect(draftText(two).match(/repeat 6/gu)).toHaveLength(2);
    expect(two.steps[1]?.loop).toBeUndefined();
    expect(readDraft(two, [], registry).problems).toEqual([]);
  });

  it('a problem in a loop is on its row, once', () => {
    const d = draftOf(def);
    const bad = { ...d, steps: d.steps.map((s, i) => (i === 1 ? { ...s, text: 'x(P)' } : s)) };
    expect(readDraft(bad, [], registry).problems.map((p) => p.step)).toContain(1);
    const times = readDraft(setTimes(d, 0, '0'), [], registry).problems;
    expect(times[0]).toMatchObject({ step: 1 });
  });
});
