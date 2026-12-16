import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { boxesOverlap, labelBox } from '@geomira/scene/label-box';
import { parsePortable } from '@geomira/lang/portable';
import { print } from '@geomira/lang/print';
import { toSvg } from '../src/svg';
import { frameOf, REGISTRY } from './helpers/figure';

it('separates the adjacent 4.68° and 23.39° labels on the IMO 2025 P2 figure and in SVG', () => {
  const example = readFileSync('examples/imo/imo-2025-p2.geo', 'utf8');
  const { doc, diagnostics } = parsePortable(example, REGISTRY);
  expect(diagnostics).toEqual([]);
  const frame = frameOf(
    print(doc) + '\nma=segment(M,A)\nab=segment(A,B)\na=angle(M,A,B) [show]\nb=angle(B,A,P) [show]',
  );
  const first = frame.display.labels.find((l) => l.text === '4.68°');
  const second = frame.display.labels.find((l) => l.text === '23.39°');
  if (!first || !second) throw new Error('angle labels missing');
  expect(boxesOverlap(labelBox(first), labelBox(second))).toBe(false);
  const values = [
    ...toSvg(frame).text.matchAll(/<text [^>]* y="([^"]+)"[^>]*><tspan[^>]*>(?:4\.68|23\.39)°/gu),
  ];
  expect(values).toHaveLength(2);
  expect(Math.abs(Number(values[0]?.[1]) - Number(values[1]?.[1]))).toBeGreaterThan(15);
});
