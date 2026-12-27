import { EditorState } from '@codemirror/state';
import { describe, expect, it } from 'vitest';

import { formatted, liveMode, presentation, writingFocus } from '../src/writeup-decorations';
import { createWriteUpFormatter, renderWriteUp } from '../src/writeup-layout';
import { writeUpParts } from '../src/writeup-parts';

describe('Write-up section breaks', () => {
  it('gives a dash break priority over Setext headings, including a multiline claim', () => {
    const source = 'Claim 1\nby **symmetry**\n---\nClaim 2\n------\nClaim 3';
    expect(writeUpParts(source)).toEqual(['Claim 1\nby **symmetry**', 'Claim 2', 'Claim 3']);
    const { lines, marks } = createWriteUpFormatter()(source);
    expect(lines.filter((line) => line.kind === 'heading')).toEqual([]);
    expect(lines.filter((line) => line.kind === 'break').map((line) => line.from)).toEqual([
      source.indexOf('---'),
      source.lastIndexOf('------'),
    ]);
    expect(marks.some((mark) => mark.kind === 'strong')).toBe(true);
    const html = renderWriteUp(source);
    expect(html.match(/<p /gu)).toHaveLength(3);
    expect(html).toContain('<strong>symmetry</strong>');
    expect(html).not.toMatch(/<h2|<hr|---|Section break/u);
  });

  it('keeps the original Markdown and CRLF offsets, including indentation and hard breaks', () => {
    const first = '# Claim 1\r\n\r\nFirst line  \r\nsecond line';
    const last = '    code\r\n\r\n$x$  ';
    const source = first + '\r\n\r\n  ---- \t\r\n\r\n' + last;
    expect(writeUpParts(source)).toEqual([first, last]);
    const { lines, formulas } = createWriteUpFormatter()(source);
    expect(lines).toContainEqual({ from: first.length + 4, kind: 'break' });
    expect(formulas.map((f) => source.slice(f.from, f.to))).toEqual(['$x$']);
    expect(renderWriteUp(source)).toContain('<br>');
    expect(renderWriteUp(source)).toContain('<pre><code>code');
  });

  it('ignores all empty sections at the start, in the middle and at the end', () => {
    expect(writeUpParts('---\n  \n----\nA\n---\n---\n \n---\nB\n---\n')).toEqual(['A', 'B']);
    expect(writeUpParts('---\r\n---')).toEqual([]);
    expect(writeUpParts('')).toEqual([]);
  });

  it('leaves unchanged source without any section break byte for byte', () => {
    const source = '\n\t  # Notes\r\n\r\nClaim — proof  \n\n';
    expect(writeUpParts(source)).toEqual([source]);
  });

  it('preserves # and = headings and other drawn rules', () => {
    const source = '# A\n---\nB\n===\n\n***\n\n___\n\n- - -';
    expect(writeUpParts(source)).toEqual(['# A', 'B\n===\n\n***\n\n___\n\n- - -']);
    const html = renderWriteUp(source);
    expect(html.match(/<h1 /gu)).toHaveLength(2);
    expect(html.match(/<hr/gu)).toHaveLength(3);
    const { lines } = createWriteUpFormatter()(source);
    expect(lines.filter((line) => line.kind === 'rule')).toHaveLength(3);
  });

  it.each([
    'one---two',
    '\\---',
    'text\n--',
    'text\n--- more',
    '`---`',
    '    ---',
    '```tex\n---\n```',
    '~~~\nclaim\n----\n~~~',
    '$$\n---\n$$',
    '$$x\n---\ny$$',
    '$$\nx\n---\ny$$',
    '$$x\n---\ny\n$$',
    'directly after prose\n$$\nx\n---\ny\n$$',
    '> ---',
    '> claim\n> ---',
    '- claim\n  ---',
    '1. claim\n\n   ---',
    '- > ---',
    '| A | B |\n|---|---|\n| 1 | 2 |',
  ])('keeps literal or nested dashes in %j', (literal) => {
    expect(writeUpParts(literal)).toEqual([literal]);
    expect(writeUpParts(literal + '\n\n---\nB')).toEqual([literal, 'B']);
    const { lines } = createWriteUpFormatter()(literal);
    expect(lines.some((line) => line.kind === 'break')).toBe(false);
  });

  it('makes the whole display formula a single editable span before parsing headings', () => {
    const formula = '$$\na\n---\nb\n$$';
    const source = 'Proof\n' + formula + '\n---\nConclusion';
    expect(writeUpParts(source)).toEqual(['Proof\n' + formula, 'Conclusion']);
    const { formulas } = createWriteUpFormatter()(source);
    expect(formulas.map((f) => source.slice(f.from, f.to))).toEqual([formula]);
    expect(renderWriteUp(source)).toContain('pdf-equation');
  });

  it('does not let unfinished formulas absorb the break or a later complete equation', () => {
    const source = '$$x\n---\nClaim\n\n$$y$$';
    expect(writeUpParts(source)).toEqual(['$$x', 'Claim\n\n$$y$$']);
    const { formulas } = createWriteUpFormatter()(source);
    expect(formulas.map((f) => source.slice(f.from, f.to))).toEqual(['$$y$$']);
  });

  it('reveals markers on the active line and restores the rendered lines on blur', () => {
    const source = 'A\n  ---- \nB\n\n***\nC';
    let state = EditorState.create({ doc: source, extensions: [presentation] });
    const format = formatted.of(createWriteUpFormatter()(source));
    state = state.update({ effects: [format, writingFocus.of(true)] }).state;
    const hidden = () => {
      const fragments: string[] = [];
      state.field(presentation).ranges.between(0, source.length, (from, to) => {
        fragments.push(source.slice(from, to));
      });
      return fragments;
    };
    expect(hidden()).toEqual(['  ---- ', '***']);
    const { from, to } = state.doc.line(2);
    for (const anchor of [from, from + 3, to]) {
      state = state.update({ selection: { anchor } }).state;
      expect(hidden()).toEqual(['***']);
    }
    state = state.update({ effects: writingFocus.of(false) }).state;
    expect(hidden()).toEqual(['  ---- ', '***']);
    state = state.update({ effects: liveMode.of(false) }).state;
    expect(hidden()).toEqual([]);
    expect(state.sliceDoc()).toBe(source);
  });
});
