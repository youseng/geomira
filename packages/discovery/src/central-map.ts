/** ADR-0153. All proper joins of corresponding points of a central
 * collineation pass through its center. Only use a finite center. */
import { aliases, lineInputs, mapSource } from './closure-reasons';
import type { ClosureView } from './closure-view';
import type { Input } from './provenance';

function joins(c: ClosureView, map: string, lines: readonly string[]): Input[] | undefined {
  const inputs = [mapSource(c, map), ...aliases(c, lines)];
  for (const l of lines) {
    const line = c.lines.find(l);
    const marks = c.lineSets.get(line);
    if (!marks) return undefined;
    const pair = c.terms.images.find(
      ({ map: key, pre, img }) =>
        key === map &&
        marks.has(c.points.find(pre)) &&
        marks.has(c.points.find(img)) &&
        !c.points.same(pre, img) &&
        c.terms.checked?.separated(pre, img),
    );
    if (!pair) return undefined;
    inputs.push(...lineInputs(c, pair.pre, pair.img, line));
  }
  return inputs;
}

export function centralJoins(c: ClosureView, lines: readonly string[]): Input[] | undefined {
  for (const m of c.terms.maps.values()) {
    if (!m.central) continue;
    for (const [i, a] of lines.entries())
      for (const b of lines.slice(0, i)) if (!c.terms.checked?.transverse(a, b)) return undefined;
    const inputs = joins(c, m.key, lines);
    if (inputs) return inputs;
  }
  return undefined;
}
