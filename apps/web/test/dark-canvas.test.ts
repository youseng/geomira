/** The dark canvas (ADR-0276): every colour reads on it, and only the screen changes. */
import { createRegistry } from '@geomira/kernel/registry';
import { parsePortable } from '@geomira/lang/portable';
import { CLAIM_ACCENTS, CLAIM_FALSE, CLAIM_UNDEFINED } from '@geomira/scene/claim-colour';
import { layout } from '@geomira/scene/display';
import { NAMED_COLOURS } from '@geomira/scene/palette';
import fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import { figureOf } from '../src/figure';
import { drawDisplay, LIGHT_THEME, NO_UI } from '../src/render';
import { boxInk } from '../src/render-box';
import { contrast, DARK_CONTRAST, DARK_THEME, onDark, screenColour } from '../src/theme';
import { Recorder } from './helpers';

const paper = DARK_THEME.background;

describe('colours on the dark canvas', () => {
  it('the ink, the rings and every named and claim colour read on the paper', () => {
    expect(contrast(DARK_THEME.foreground, paper)).toBeGreaterThan(12);
    for (const ring of [DARK_THEME.hover, DARK_THEME.selection])
      expect(contrast(ring, paper)).toBeGreaterThanOrEqual(DARK_CONTRAST);
    for (const c of [...Object.values(NAMED_COLOURS), ...CLAIM_ACCENTS, CLAIM_FALSE])
      expect(contrast(onDark(c), paper), c).toBeGreaterThanOrEqual(DARK_CONTRAST);
    expect(contrast(onDark(CLAIM_UNDEFINED), paper)).toBeGreaterThanOrEqual(DARK_CONTRAST);
  });

  it('law: a colour that is not a grey always reads, and keeps its strongest channel', () => {
    const byte = fc.integer({ min: 0, max: 255 });
    fc.assert(
      fc.property(byte, byte, byte, (r, g, b) => {
        fc.pre(Math.max(r, g, b) - Math.min(r, g, b) > 40);
        const css = `#${[r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('')}`;
        const out = onDark(css);
        const parts = [1, 3, 5].map((i) => parseInt(out.slice(i, i + 2), 16));
        const strongest = [r, g, b].indexOf(Math.max(r, g, b));
        return contrast(out, paper) >= DARK_CONTRAST && parts[strongest] === Math.max(...parts);
      }),
      { numRuns: 1000 },
    );
  });

  it('turns greys over: black is ink, white is paper', () => {
    expect(onDark('#000000')).toBe(DARK_THEME.foreground);
    expect(onDark('#fff')).toBe(paper);
  });

  it('keeps transparency, reads what the canvas writes, and leaves the unreadable alone', () => {
    expect(onDark('#ffff0080')).toBe('#ffff0080');
    expect(onDark('rgba(255, 255, 0, 0.5)')).toBe('#ffff0080');
    expect(onDark('color(srgb 1 0 0)')).toBe('color(srgb 1 0 0)');
  });

  it('a text box with a background keeps its paper colours', () => {
    expect(boxInk(null, true, DARK_THEME)).toBe(LIGHT_THEME.foreground);
    expect(boxInk('#b3261e', true, DARK_THEME)).toBe('#b3261e');
    expect(boxInk(null, false, DARK_THEME)).toBe(DARK_THEME.foreground);
    expect(boxInk('#111111', false, LIGHT_THEME)).toBe('#111111');
  });

  it('the light theme draws every colour as written', () => {
    expect(LIGHT_THEME.drawn).toBeUndefined();
    expect(screenColour(LIGHT_THEME, 'red')).toBe(NAMED_COLOURS['red']);
    expect(screenColour(LIGHT_THEME, null)).toBe(LIGHT_THEME.foreground);
  });
});

describe('the renderer', () => {
  const registry = createRegistry();
  const source = '@version 1\nA = (0, 0)\nB = (2, 1) [color=red]\nl = line(A, B) [color=#000000]\n';
  const { scene } = figureOf(parsePortable(source, registry).doc, registry);
  const display = layout(scene, {
    viewport: { cx: 0, cy: 0, zoom: 50 },
    size: { width: 300, height: 200 },
  });
  const colours = (theme: typeof LIGHT_THEME) => {
    const rec = new Recorder();
    drawDisplay(rec, display, NO_UI, theme, 1);
    return new Set(
      rec.calls.filter((c) => c[0] === 'set' && /Style$/u.test(String(c[1]))).map((c) => c[2]),
    );
  };

  it('draws the figure’s colours for the dark paper', () => {
    const dark = colours(DARK_THEME);
    expect(dark).toContain(onDark(NAMED_COLOURS['red'] ?? ''));
    expect(dark).toContain(DARK_THEME.foreground);
    expect(dark).toContain(paper);
    expect(colours(LIGHT_THEME)).toContain(NAMED_COLOURS['red']);
  });
});
