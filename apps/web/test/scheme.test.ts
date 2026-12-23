/** The choice of light or dark (ADR-0277): what is stored, and that every copy of it agrees. */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { runInNewContext } from 'node:vm';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { readScheme, SCHEME_KEY, schemeOf } from '../src/scheme';

const file = (path: string) =>
  readFileSync(fileURLToPath(new URL(`../${path}`, import.meta.url)), 'utf8');

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('the stored choice', () => {
  it('is light or dark; anything else, or no storage, follows the device', () => {
    for (const s of ['light', 'dark'] as const) expect(schemeOf(s)).toBe(s);
    for (const s of ['system', '', 'DARK', 'toString', null, undefined, 1, {}])
      expect(schemeOf(s)).toBe('system');
    vi.stubGlobal('localStorage', { getItem: (k: string) => (k === SCHEME_KEY ? 'dark' : null) });
    expect(readScheme()).toBe('dark');
    vi.stubGlobal('localStorage', {
      getItem() {
        throw new DOMException('denied');
      },
    });
    expect(readScheme()).toBe('system');
  });
});

describe('the script before the first paint', () => {
  const scripts = ['index.html', 'about.html'].map(
    (name) => /<script>([\s\S]*?)<\/script>/u.exec(file(name))?.[1] ?? '',
  );

  it('is the same on both pages', () => {
    expect(scripts[0]).not.toBe('');
    expect(scripts[1]).toBe(scripts[0]);
  });

  it('reads what the app stores, and never throws', () => {
    const run = (getItem: (k: string) => string | null) => {
      const dataset: Record<string, string> = {};
      runInNewContext(scripts[0] ?? '', {
        localStorage: { getItem },
        document: { documentElement: { dataset } },
      });
      return dataset['scheme'];
    };
    for (const stored of ['light', 'dark', 'system', 'other', null]) {
      const choice = schemeOf(stored);
      expect(
        run((k) => (k === SCHEME_KEY ? stored : null)),
        String(stored),
      ).toBe(choice === 'system' ? undefined : choice);
    }
    expect(
      run(() => {
        throw new Error('denied');
      }),
    ).toBeUndefined();
  });
});

describe('the dark colours', () => {
  it.each(['src/tokens.css', 'src/landing/page.css'])(
    'are the same for the device and for the choice in %s',
    (path) => {
      const css = file(path);
      const block = (selector: string) => {
        const from = css.indexOf(`  ${selector} {`);
        expect(from, selector).toBeGreaterThan(0);
        return css.slice(css.indexOf('{', from), css.indexOf('}', from));
      };
      const device = block(":root:not([data-scheme='light'])");
      expect(device).toContain('color-scheme: dark');
      expect(block(":root[data-scheme='dark']")).toBe(device);
    },
  );
});
