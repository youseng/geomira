/** ADR-0104. Native keyboard and focus behavior is exercised in flows-keyboard and shortlist. */
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { App } from '../src/App';
import { shortcutFor } from '../src/hooks';

describe('the closed example browser', () => {
  it('exposes a named button without a select that can replace the document by type-ahead', () => {
    const html = renderToString(createElement(App));
    const toolbar = /<header[^>]*class="topbar"[^>]*>(.*?)<\/header>/su.exec(html)?.[1] ?? '';
    expect(toolbar).toMatch(
      /<button[^>]*aria-haspopup="dialog"[^>]*>.*?Contest Problems<\/button>/su,
    );
    expect(toolbar).not.toContain('ISL Examples');
    expect(toolbar).not.toContain('<select');
    expect(html).not.toContain('aria-label="Matching examples"');
  });

  it('leaves activation and Tab to the browser while keeping editor shortcuts', () => {
    const key = (key: string, ctrl = false, alt = false) =>
      shortcutFor({ key, ctrl, alt, shift: false }, 'control');
    for (const k of [' ', 'Enter', 'Tab']) expect(key(k)).toBeUndefined();
    expect(key('ArrowDown', false, true)).toBeUndefined();
    expect(key('Escape')).toEqual({ kind: 'cancel' });
    expect(key('z', true)).toEqual({ kind: 'undo' });
  });
});
