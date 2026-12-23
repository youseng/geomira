import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Boundary } from '../src/Boundary';

const props = { onError: () => undefined, part: 'canvas' as const, children: 'figure' };

describe('error boundary (ADR-0273)', () => {
  it('shows its children until one fails', () => {
    expect(renderToStaticMarkup(<Boundary {...props} retry={1} />)).toBe('figure');
    expect(Boundary.getDerivedStateFromError()).toEqual({ failed: true });
  });

  it('keeps the failure for the same document and draws again for the next one', () => {
    const [a, b] = [{}, {}];
    expect(
      Boundary.getDerivedStateFromProps({ ...props, retry: a }, { failed: true, retry: a }),
    ).toBe(null);
    expect(
      Boundary.getDerivedStateFromProps({ ...props, retry: b }, { failed: true, retry: a }),
    ).toEqual({ failed: false, retry: b });
  });
});
