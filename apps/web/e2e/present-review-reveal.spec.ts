import { expect, test, type Page } from '@playwright/test';
import { boardButton, closeBoard, prepareBoard, showBoard } from './present-helpers';
import { openProjector } from './projector-helpers';

// The drawing layer of a multi-layer object is its highest visible layer.
// At the first view that layer is transparent. At the next it is main.
const lesson = `@layer mask [opacity=0]
@view predict [layers=main,mask] [ask="Which line?"]
@view reveal [layers=main,-mask]
A=(0,0)
B=(2,2)
answer=text(A,"The perpendicular bisector.") [box,layers=main,mask]`;

async function canReadAnswer(page: Page) {
  const body = page.locator('body');
  const text = 'The perpendicular bisector.';
  return {
    dom: (await body.textContent())?.includes(text),
    accessible: (await body.ariaSnapshot()).includes(text),
  };
}

test('a transparent answer stays out of both boards until its visible layer takes over', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const errors = await showBoard(page, lesson);
  const board = await canReadAnswer(page);
  const audience = await openProjector(page);
  await expect(audience.getByText('Which line?')).toBeVisible();
  const projected = await canReadAnswer(audience);
  await page.keyboard.press('ArrowRight');
  await expect(audience.getByText('The perpendicular bisector.')).toHaveCSS('opacity', '1');
  expect(await canReadAnswer(audience)).toEqual({ dom: true, accessible: true });
  await closeBoard(page);
  expect(errors).toEqual([]);
  expect({ board, projected }).toEqual({
    board: { dom: false, accessible: false },
    projected: { dom: false, accessible: false },
  });
});

test('a handout omits a transparent answer until the reveal diagram', async ({ page }) => {
  const errors = await prepareBoard(page, lesson);
  await boardButton(page, 'Export').click();
  await boardButton(page, 'PDF handout…').click();
  const dialog = page.getByRole('dialog', { name: 'PDF handout' });
  await dialog.getByRole('button', { name: 'Add all views', exact: true }).click();
  const figures = dialog.locator('.pdf-pages figure');
  await expect(figures).toHaveCount(2);
  await expect(figures.last()).toContainText('The perpendicular bisector.');
  await expect(figures.first()).not.toContainText('The perpendicular bisector.');
  await expect(figures.first().locator('[data-name="answer"]')).toHaveCount(0);
  expect(errors).toEqual([]);
});
