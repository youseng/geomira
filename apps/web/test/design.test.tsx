import { escape as escapeHtml } from '../build/manual/reference';
import { AVAILABLE_FAMILIES } from '../src/available-tools';
import { FamilyMenu } from '../src/FamilyMenu';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { createEditor } from '@geomira/editor/state';
import { keyCap } from '@geomira/editor/tool-groups';
import type { ToolId } from '@geomira/editor/tool-state';
import { TOOLS } from '@geomira/editor/tools';
import { emptyDocument } from '@geomira/kernel/document';
import { createRegistry } from '@geomira/kernel/registry';
import { App } from '../src/App';
import { ToolIcon } from '../src/icons';
import { MathText } from '../src/MathText';
import { claimStatement } from '../src/Stage';
import { EditorStore } from '../src/store';
import { Palette } from '../src/ToolBar';

/** Run 9b (ADR-0016): the design pass keeps names, roles and texts the packages give. */

const store = new EditorStore({ registry: createRegistry() }, () => undefined);
const state = createEditor(emptyDocument(), store.env);

describe('the tool palette', () => {
  const html = renderToString(<Palette store={store} state={state} />);

  it('is the toolbar "Tools" with a button for each family, named by its first tool', () => {
    expect(html).toContain('role="toolbar" aria-label="Tools"');
    expect(html.match(/data-family=/gu)).toHaveLength(AVAILABLE_FAMILIES.length);
    for (const f of AVAILABLE_FAMILIES) {
      const face = f.tools[0];
      if (face === undefined) throw new Error(f.id);
      expect(html).toContain(`role="group" aria-label="${f.label}"`);
      expect(html.split(`<span class="sr-only">${face.label}</span>`)).toHaveLength(2);
      const expected = `${face.label}: ${face.help} (key ${keyCap(face.key)})`;
      expect(html).toContain(`aria-description="${escapeHtml(expected)}"`);
    }
  });

  it('has every tool once, in its family’s menu, named by its label and described', () => {
    const from = {} as unknown as HTMLElement;
    const menus = AVAILABLE_FAMILIES.map((family) =>
      renderToString(
        <FamilyMenu
          {...{ family, from, current: family.tools[0]?.id, horizontal: false, card: undefined }}
          kept
          cardHeld={false}
          onChoose={() => undefined}
          onClose={() => undefined}
        />,
      ),
    );
    menus.forEach((menu, i) => {
      expect(menu).toContain(`role="menu" aria-label="${AVAILABLE_FAMILIES[i]?.label ?? '?'}"`);
      expect(menu.match(/aria-checked="true"/gu)).toHaveLength(1);
    });
    const all = menus.join('');
    for (const t of TOOLS.filter((t) => t.id !== 'claim')) {
      expect(all.split(`<span class="name">${t.label}</span>`)).toHaveLength(2);
      // ADR-0089: the tool card replaces the title tooltip; the same text describes the button.
      // ADR-0307: punctuation shortcut keys are escaped in server-rendered HTML.
      const expected = `${t.label}: ${t.help} (key ${keyCap(t.key)})`;
      expect(all).toContain(`aria-description="${escapeHtml(expected)}"`);
    }
  });

  it('marks the active tool pressed', () => {
    expect(html.match(/aria-pressed="true"/gu)).toHaveLength(1);
  });

  it('has an icon for every tool', () => {
    for (const t of TOOLS) {
      const svg = renderToString(<ToolIcon tool={t.id} />);
      expect(svg).toMatch(
        /^(<span class="ct" aria-hidden="true">[^<]+<\/span>)?<svg class="icon" viewBox="0 0 24 24"/u,
      );
      expect(svg).toContain('aria-hidden="true"');
      expect(svg.length, t.id).toBeGreaterThan(150);
    }
  });

  it("the centre tools carry Geomdraw's corner letter; a Shift key shows as ⇧", () => {
    const corner = (id: ToolId) =>
      /^<span class="ct" aria-hidden="true">([^<]+)<\/span>/u.exec(
        renderToString(<ToolIcon tool={id} />),
      )?.[1];
    expect(
      (
        [
          'centroid',
          'circumcenter',
          'incenter',
          'orthocenter',
          'ninepoint_center',
          'excenter',
        ] as const
      ).map(corner),
    ).toEqual(['G', 'O', 'I', 'H', 'N', 'Iₐ']);
    expect(corner('circle3')).toBeUndefined();
    expect(html).toContain('<span class="k" aria-hidden="true">⇧W</span>');
    expect(html).toContain('<span class="k" aria-hidden="true">2</span>');
  });
});

/** Server rendering separates adjacent text nodes with comments; the text is what counts. */
function math(text: string): string {
  return renderToString(<MathText text={text} />).replace(/<!-- -->/gu, '');
}

describe('math text', () => {
  it('draws point names with real sub- and superscripts, other text as it is', () => {
    expect(math("collinear(M_a, H', A_1, A*)")).toBe(
      '<span class="math">collinear(M<sub>a</sub>, H′, A<sub>1</sub>, A<sup>*</sup>)</span>',
    );
    expect(math('on(H, ω*)')).toBe('<span class="math">on(H, ω<sup>*</sup>)</span>');
    expect(math('AB = 2·CD')).toBe('<span class="math">AB = 2·CD</span>');
  });

  it('a claim card and chip show the statement without the keyword', () => {
    expect(claimStatement('claim collinear(A, B, C)')).toBe('collinear(A, B, C)');
    expect(claimStatement('claim ∠BHC + ∠BAC = 180')).toBe('∠BHC + ∠BAC = 180');
  });
});

describe('the page', () => {
  const html = renderToString(<App />);

  it('keeps the old labels as accessible names of icon buttons', () => {
    for (const name of ['Undo', 'Redo', 'Zoom in', 'Zoom out', 'Fit'])
      expect(html).toContain(`<span class="sr-only">${name}</span>`);
    for (const name of ['View', 'Export', 'More actions'])
      expect(html).toContain(`>${name}</span>`);
    expect(html).toContain('role="combobox"');
    expect(html).toContain('aria-label="Command"');
  });

  it('keeps the developer items out of the main bar', () => {
    expect(html).not.toContain('Measure frame time');
    expect(html).not.toContain('Debug report');
    expect(html).not.toContain('coincident images hidden');
  });

  it('has no retired claim action or tab in the public shell', () => {
    expect(html).not.toMatch(/<button[^>]*>Test<\/button>/u);
    expect(html).not.toContain('Test</button>');
    expect(html).not.toContain('>Claims<');
    expect(html).not.toContain('Claim to test');
  });
});
