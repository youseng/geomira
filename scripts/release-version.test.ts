import { readFileSync, readdirSync } from 'node:fs';
import { expect, it } from 'vitest';
import root from '../package.json' with { type: 'json' };

it('uses the same non-placeholder release across all workspace packages and the installed app', () => {
  expect(root.version).toMatch(/^\d+\.\d+\.\d+(?:-[\w.-]+)?$/u);
  expect(root.version).not.toBe('0.0.0');
  const files = ['apps/web/public/manifest.webmanifest'];
  for (const parent of ['apps', 'packages']) {
    for (const entry of readdirSync(new URL('../' + parent, import.meta.url), {
      withFileTypes: true,
    }))
      if (entry.isDirectory()) files.push(parent + '/' + entry.name + '/package.json');
  }
  for (const file of files) {
    const manifest: unknown = JSON.parse(
      readFileSync(new URL('../' + file, import.meta.url), 'utf8'),
    );
    expect(manifest, file).toMatchObject({ version: root.version });
  }
});
