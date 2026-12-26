import { expect, it } from 'vitest';
import { startPresent, presentScene } from '../src/present';
import { editorOf } from './helpers/editor';

const source = `@layer clue
@view predict [layers=main,-clue] [ask="Which line?"]
@view solution [layers=main] [ask="Use the perpendicular bisector."]
A=(0,0)
B=(2,2)
M=midpoint(A,B) [layers=clue]`;

it('starts with the matching drawing even when an earlier view omits a visible layer', () => {
  const state = editorOf(
    source + '\n@view task [layers=main,clue] [ask="What is special about M?"]',
  );
  expect(startPresent(state).step).toBe(2);
});

it('starts at the first question when no projected view matches the visible drawing', () => {
  expect(startPresent(editorOf(source)).step).toBe(0);
});

it('reserves space only where a masked point really appears, including a framed reveal', () => {
  const state = editorOf(`@layer mask [opacity=0]
@view first [layers=main,mask]
@view later [layers=main,-mask] [viewport=0,0,10]
A=(0,0)
B=(4,0) [layers=main,mask]
C=(99,0) [layers=mask]
D=(100,0) [opacity=0]`);
  const shown = (target: 'all' | 'unframed' | number) =>
    presentScene(state, target)
      .primitives.map((p) => p.name)
      .sort();
  expect(shown(0)).toEqual(['A']);
  expect(shown(1)).toEqual(['A', 'B']);
  expect(shown('unframed')).toEqual(['A']);
  expect(shown('all')).toEqual(['A', 'B']);
});
