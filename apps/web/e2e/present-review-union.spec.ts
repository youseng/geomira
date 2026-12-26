import { expect, test } from '@playwright/test';
import { canvas, closeBoard, showBoard } from './present-helpers';

test('the shared frame fits a masked point revealed later and ignores a permanently invisible helper', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const errors = await showBoard(
    page,
    `@layer mask [opacity=0]
@view before [layers=main,mask] [ask="Where is the next point?"]
@view after [layers=main,-mask]
A=(0,0)
B=(4,0)
s=segment(A,B)
C=(8,0) [layers=main,mask]
T=(10000,0) [layers=mask]`,
  );
  const centre = () => canvas(page).getAttribute('data-cx');
  const before = await centre();
  await page.keyboard.press('ArrowRight');
  const after = await centre();
  await closeBoard(page);
  expect(errors).toEqual([]);
  // C contributes because it is drawn by the second view. Neither view draws T.
  expect([before, after]).toEqual(['4', '4']);
});
