import { expect, it } from 'vitest';
import { privateWarning, presentScene } from '../src/present';
import { viewPreviews } from '../src/views';
import { edit, editorOf, idOf, valueOf } from './helpers/editor';

const lesson = [
  '@layer image=image(f,main)',
  '@layer checks',
  '@view reveal [layers=main,image,checks]',
  'O=(0,0)',
  'B=(1,0)',
  'w=circle(O,3)',
  'f=inversion(w)',
].join('\n');

it('ignores the automatic inverse of the pole while reporting a missing intersection', () => {
  const state = editorOf(
    lesson + '\nt=param(0,2,1/2)\nQ=intersect(segment(O,B),line((t,1),(t,-1))) [layers=checks]',
  );
  expect(valueOf(state, 'O*').kind).toBe('undefined');
  expect(viewPreviews(state)[0]?.warnings).toEqual([]);
  expect(privateWarning(state, 0)).toBe('');
  const moved = edit(state, {
    kind: 'liveParameter',
    id: idOf(state, 't'),
    value: '3/2',
    session: 'start',
  });
  const warning = privateWarning(moved, 0);
  expect(warning).toMatch(/^1 unavailable \(Q\).*outside the segment/u);
  expect(viewPreviews(moved)[0]?.warnings).toEqual([warning]);
  expect(presentScene(moved, 0).unavailable).toEqual([]);
});

it('still warns about an explicitly requested image at the pole', () => {
  const state = editorOf(lesson + '\nP=apply(f,O) [layers=checks]');
  expect(privateWarning(state, 0)).toMatch(/^1 unavailable \(P\).*center of inversion/u);
});
