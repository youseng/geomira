import { expect, test } from '@playwright/test';
import { showBoard } from './present-helpers';

// A full line can reach the top even when both endpoints are far from the question.
const drawing = `@version 1
@view line [ask="Where does the line through $$A$$ meet the perpendicular?"]
A = (-2, 2)
B = (2, -2)
l = line(A, B) [width=7, color=blue]`;

for (const scheme of ['light', 'dark'] as const) {
  test(`Question keeps its ${scheme} paper where a line passes under the words`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1024, height: 768 });
    await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
    const errors = await showBoard(page, drawing);
    const paper = page.getByRole('main', { name: 'Presentation board' });
    const question = paper.getByRole('status');
    await expect(question).toContainText('Where does the line through');
    await expect(question.locator('.katex')).toBeVisible();
    const colour = await paper.evaluate((el) => getComputedStyle(el).backgroundColor);
    await expect(question.locator(':scope > span').first()).toHaveCSS('background-color', colour);
    await expect(question.locator('.tb-math')).toHaveCSS('background-color', colour);
    await expect(question.locator(':scope > span').last()).toHaveCSS('background-color', colour);
    // The remainder of the sheet remains open for the drawing.
    await expect(question).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
    expect(errors).toEqual([]);
  });
}
