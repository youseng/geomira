import { expect, test } from '@playwright/test';
import { boardButton, closeBoard, showBoard } from './present-helpers';
import { openProjector } from './projector-helpers';

test('browser print from a private screen omits the notes and restores them on screen', async ({
  page,
}) => {
  const errors = await showBoard(
    page,
    `@view first [layers=main] [ask="Where?"] [note="PRIVATE_FIRST"]
@view second [layers=main] [ask="Why?"] [note="PRIVATE_SECOND"]
A=(0,0)`,
  );
  const audience = await openProjector(page);
  await boardButton(page, 'Freeze').click();
  await page.keyboard.press('ArrowRight');
  const note = page.getByText('PRIVATE_SECOND');
  await expect(note).toBeVisible();
  await expect(audience.getByText('Where?')).toBeVisible();
  await page.emulateMedia({ media: 'print' });
  await expect(note).toBeHidden();
  await page.emulateMedia({ media: 'screen' });
  await expect(note).toBeVisible();
  await expect(audience.getByText('Where?')).toBeVisible();
  await closeBoard(page);
  expect(errors).toEqual([]);
});
