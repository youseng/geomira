import { expect, it } from 'vitest';
import { startPresent } from '../src/present';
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
