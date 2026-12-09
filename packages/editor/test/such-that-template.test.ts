/**
 * ADR-0087: the "Point with condition" button's text. The stem's numbered names are free,
 * a selected line or circle becomes the object, and the finished text runs in the command bar.
 */
import { describe, expect, it } from 'vitest';
import { runCommand } from '../src/command';
import { conditionStem, conditionTemplate } from '../src/such-that-template';
import { docOf, editorOf, env, idOf } from './helpers/editor';

const BASE = ['A = (0, 0)', 'B = (2, 0)', 'C = (6, 0)', 'E = (4, 0)'].join('\n');

describe('the condition template', () => {
  it('takes P, or the next stem whose numbered names are free', () => {
    expect(conditionStem(docOf(BASE))).toBe('P');
    expect(conditionStem(docOf(`${BASE}\nP = (1, 1)`))).toBe('Q');
    expect(conditionStem(docOf(`${BASE}\nP_2 = (1, 1)`))).toBe('Q');
  });

  it('leaves the cursor after "on" when nothing is selected', () => {
    const t = conditionTemplate(editorOf(BASE));
    expect(t.text).toBe('P on  such that ');
    expect(t.cursor).toBe('P on '.length);
  });

  it('uses the selected line or circle, and the completed text runs', () => {
    const s0 = editorOf(`${BASE}\nl = line(A, C)`);
    const s = { ...s0, selection: [idOf(s0, 'l')] };
    const t = conditionTemplate(s);
    expect(t.text).toBe('P on l such that ');
    expect(t.cursor).toBe(t.text.length);
    const r = runCommand(s, `${t.text}PA = PE`, env);
    if (r.kind !== 'edit') throw new Error(r.reason);
    expect(r.result.notice).toBe('Built P.');
  });

  it('ignores a selected point', () => {
    const s0 = editorOf(BASE);
    const t = conditionTemplate({ ...s0, selection: [idOf(s0, 'A')] });
    expect(t.text).toBe('P on  such that ');
  });
});
