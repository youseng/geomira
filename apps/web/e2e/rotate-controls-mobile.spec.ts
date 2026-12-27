import { expect, test } from '@playwright/test';
import { command, openApp, screenOf, tool } from './helpers';

for (const width of [320, 390]) {
  test(
    'Rotate keeps the angle, next pick and cancel action in sight at ' + String(width),
    async ({ page }) => {
      await page.setViewportSize({ width, height: width === 320 ? 648 : 844 });
      await openApp(page);
      await command(page, 'A=(0,0); B=(1,1)');
      await tool(page, 'Rotate');
      const angle = page.getByLabel('Angle (degrees)');
      const mode = page.getByLabel('Transformation only');
      const prompt = page.getByRole('status', { name: 'Current tool' });
      await expect(angle).toBeInViewport({ ratio: 0.98 });
      await expect(mode).toBeInViewport({ ratio: 0.98 });
      await expect(prompt).toBeInViewport({ ratio: 0.98 });
      await angle.fill('90');
      const a = await screenOf(page, 0, 0);
      await page.touchscreen.tap(a.x, a.y);
      await expect(prompt).toContainText('Picked: A');
      await expect(angle).toHaveValue('90');
      const cancel = page.getByRole('button', { name: 'Cancel picks', exact: true });
      for (const part of [
        angle,
        mode,
        prompt,
        cancel,
        page.getByRole('button', { name: 'Zoom in', exact: true }),
      ])
        await expect(part).toBeInViewport({ ratio: 0.98 });
      await cancel.tap();
      await expect(prompt).not.toContainText('Picked: A');
      await mode.check();
      await expect(mode).toBeChecked();
      await expect(angle).toBeInViewport({ ratio: 0.98 });
    },
  );
}
