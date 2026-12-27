import { expect, it } from 'vitest';
import { emptyDocument } from '@geomira/kernel/document';
import {
  newDiagram,
  sectionLabel,
  sourceOffset,
  splitWriting,
  type Writing,
} from '../src/handout/model';

const writing: Writing = { kind: 'writing', id: 81, visible: true, source: '' };

it('names sections by current position, with plain diagrams and a distinct new-page entry', () => {
  const figure = newDiagram(7, emptyDocument(), { cx: 0, cy: 0, zoom: 30 });
  figure.caption = 'Diagram caption';
  expect(sectionLabel(figure, 1)).toBe('2. Diagram');
  expect(sectionLabel(writing, 2)).toBe('3. Write-up');
  expect(sectionLabel({ kind: 'break', id: 12, visible: false }, 3)).toBe('4. New page (hidden)');
});

it('previews only the first nonempty line of a writing section without changing its Markdown', () => {
  const source = '\r\n  ## Claim 1\r\n\r\nSupporting text';
  const part = { ...writing, source };
  expect(sectionLabel(part, 0)).toBe('1. Write-up: Claim 1');
  expect(part.source).toBe(source);
  const long = sectionLabel({ ...writing, source: '🔷'.repeat(120) }, 2);
  expect(long).toMatch(/^3\. Write-up: 🔷+…$/u);
  expect(long.length).toBeLessThan(128);
});

it('maps a textarea caret to the stored CRLF source before inserting a diagram', () => {
  const source = '# First\r\n\r\nOne.\n## Second\r\nTwo.';
  const textarea = source.replaceAll('\r\n', '\n');
  for (let caret = 0; caret <= textarea.length; caret++) {
    const [before, after] = splitWriting(source, sourceOffset(source, caret));
    expect(before + after).toBe(source);
    expect(before.replaceAll('\r\n', '\n')).toBe(textarea.slice(0, caret));
    expect(after.replaceAll('\r\n', '\n')).toBe(textarea.slice(caret));
  }
});
