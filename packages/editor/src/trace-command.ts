/** Expand the optional command-bar spelling into ordinary canonical constructors.
 * A batch still goes through the normal parser, allocator, validation and undo. */
const COLOURS = ['#2563C4', '#C24A23', '#008377', '#7743BB', '#A02D70', '#416317'];
export function traceColour(index: number): string {
  return COLOURS[index % COLOURS.length] ?? '#2563C4';
}
export function traceStatements(text: string): string[] {
  const m = /^trace\s+([^\s,]+(?:\s*,\s*[^\s,]+)*)\s+by\s+([^\s]+)(?:\s+along\s+(.+))?$/iu.exec(
    text.trim(),
  );
  if (!m?.[1] || !m[2]) return [text];
  const driver = m[2];
  const path = m[3] ? ', ' + m[3] : '';
  return m[1]
    .split(/\s*,\s*/u)
    .map(
      (target, i) =>
        'trace(' + target + ', ' + driver + path + ') [color="' + traceColour(i) + '", width=2.5]',
    );
}
