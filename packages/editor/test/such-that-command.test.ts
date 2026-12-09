/**
 * ADR-0087 in the command bar: a `such that` statement is one edit and one undo, every slot
 * is created (P_1, P_2 even when one has no solution now), and the notice says which
 * solutions exist, which have none in this figure, and when there are infinitely many.
 */
import { describe, expect, it } from 'vitest';
import { runCommand, type CommandResult } from '../src/command';
import { editorOf, env } from './helpers/editor';

const BASE = ['A = (0, 0)', 'B = (2, 0)', 'C = (6, 0)', 'E = (4, 0)', 'D = (0, 4)'].join('\n');

function ok(r: CommandResult) {
  if (r.kind !== 'edit') throw new Error(r.reason);
  return r.result;
}

describe('such that in the command bar', () => {
  it('builds every slot in one undo and names the ones with a solution', () => {
    const r = ok(runCommand(editorOf(BASE), 'P on AE such that PA = PE', env));
    expect(r.state.history.past).toHaveLength(1);
    expect(r.state.doc.objects.map((o) => o.name)).toContain('P');
    expect(r.notice).toBe('Built P.');
  });

  it('says when there is no solution in this figure', () => {
    const r = ok(runCommand(editorOf(BASE), 'P on BC such that PA = PD', env));
    expect(r.notice).toMatch(/^No solution in this figure\. P: no solution in this figure \(/u);
  });

  it('says when there are infinitely many, and offers a free point', () => {
    const text = `${BASE}\nG = (2, 5)`;
    const r = ok(runCommand(editorOf(text), 'P on BG such that PA = PE', env));
    expect(r.notice ?? '').toMatch(/infinitely many/u);
    expect(r.notice ?? '').toMatch(/Point on object/u);
  });

  it('lists a slot that is not there now beside the ones that are', () => {
    const text = `${BASE}\nF = (1, 3)`;
    const r = ok(runCommand(editorOf(text), 'P on BC such that ∠FPB = 45°', env));
    const names = r.state.doc.objects.map((o) => o.name);
    expect(names).toEqual(expect.arrayContaining(['P_1', 'P_2']));
    expect(r.notice ?? '').toMatch(/^Built P_\d\./u);
    expect(r.notice ?? '').toMatch(
      /P_\d: no solution in this figure \(.+\); it appears when the figure allows\./u,
    );
  });

  it('locus mode draws the locus and a point moving on it', () => {
    const r = ok(runCommand(editorOf(BASE), 'P such that PA = PE', env));
    expect(r.notice ?? '').toMatch(/^Drew the locus loc_P; P moves along it\./u);
  });

  it('other statements carry no such notice', () => {
    const r = ok(runCommand(editorOf(BASE), 'M = midpoint(A, E)', env));
    expect(r.notice).toBeUndefined();
  });
});
