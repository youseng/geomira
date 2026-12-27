import { expect, it } from 'vitest';
import { currentClaims } from '../src/claim-current';
import { standingsFor, standingsOf } from '../src/claim-standings';
import { loadFigure } from '../src/figure';
import { registry } from './helpers';

const figure = (x: number) =>
  loadFigure('@version 1\nA=(-2,0)\nB=(2,0)\nM=(' + String(x) + ',0)\nclaim AM=MB', registry).doc;

it('never paints a discovery preview with a verdict from another position', () => {
  const original = figure(1);
  const preview = figure(0);
  const second = figure(2);
  const open = 3;
  const red = standingsOf(open, { doc: original, values: currentClaims(original, registry) });
  const green = standingsOf(
    open,
    { doc: preview, values: currentClaims(preview, registry) },
    preview,
  );
  const id = original.claims[0]?.id ?? -1;
  expect(standingsFor(original, open, red).get(id)).toBe('false');
  expect(standingsFor(preview, open, red, preview).size).toBe(0);
  expect(standingsFor(preview, open, green, preview).get(id)).toBe('true');
  expect(standingsFor(second, open, green, second).size).toBe(0);
  expect(standingsFor(original, open, green).size).toBe(0);
  expect(standingsFor(original, open, red).get(id)).toBe('false');
});
