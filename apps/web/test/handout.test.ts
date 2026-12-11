import { describe, expect, it } from 'vitest';
import { renderWriteUp } from '../src/writeup-layout';
import { splitWriting } from '../src/handout/model';

describe('handout content', () => {
  it('inserts a figure between claims without changing either side of the source', () => {
    const source = '## Claim 1\n\n$AB=CD$.\n\n## Claim 2';
    const [before, after] = splitWriting(source, source.indexOf('## Claim 2'));
    expect(before + after).toBe(source);
    expect(after).toBe('## Claim 2');
  });
  it('renders Markdown, inline and display math, preserving invalid and literal source', () => {
    const html = renderWriteUp(
      '# Heading\n\n**Angle** $x^2$ and `$5$`\n\n$$\n\\frac{1}{2}\n$$\n\n$\\unknown$\n\n<img src=x>',
    );
    expect(html).toContain('<h1 data-source-line="0">Heading</h1>');
    expect(html).toContain('<strong>Angle</strong>');
    expect(html).toContain('<msup>');
    expect(html).toContain('<mfrac>');
    expect(html).toContain('<code>$5$</code>');
    expect(html).toContain('$\\unknown$');
    expect(html).not.toContain('<img');
  });
  it('retains all source as escaped text when the formatting budget is exceeded', () => {
    const source = '<tag>' + 'a'.repeat(80_000);
    expect(renderWriteUp(source)).toContain('&lt;tag&gt;' + 'a'.repeat(80_000));
  });
});
