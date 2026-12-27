import type { Drawing } from './drawing';
import { displayedNumber, numberOf, styleFor } from './objects';
import type { Item, Worksheet } from './worksheet';

/** Values remain available to downstream tools. Visible decorations follow the
 * imported points and segments through later edits, including polygon sides. */
function angleMark(
  label: string,
  sheet: Worksheet,
  ids: ReadonlyMap<string, string>,
  checks: ReadonlyMap<string, Item>,
  warnings: Set<string>,
) {
  const item = sheet.items.get(label);
  const cmd = sheet.producers.get(label);
  if (!item || !cmd) return;
  const points = cmd.inputs.map((p) => ids.get(p));
  const radians = numberOf(item.fields.get('value')?.['val']);
  const degrees = radians === undefined ? undefined : displayedNumber(item, radians);
  if (
    cmd.name !== 'Angle' ||
    points.length !== 3 ||
    points.some((n) => !n || checks.get(n)?.type !== 'point') ||
    (degrees !== undefined && (degrees < 0 || degrees >= 180))
  ) {
    warnings.add('Some angle values have no matching arc in the drawing.');
    return;
  }
  const args = points.join(', ');
  const decoration = item.fields.get('decoration')?.['type'];
  const arcs = decoration === '1' ? ', 2' : decoration === '2' ? ', 3' : '';
  if (decoration && !['0', '1', '2'].includes(decoration))
    warnings.add('Ticks and arrows on angles use a plain arc.');
  const show = item.fields.get('show')?.['label'] === 'true';
  const mode = item.fields.get('labelMode')?.['val'];
  const style = styleFor(item, label);
  if (show && !arcs && (mode === '2' || mode === '1'))
    return {
      formula: 'angle(' + args + ')',
      style: { ...style, show: true, label: mode === '2' ? '' : label + ' = ' },
    };
  return {
    formula: 'mark_angle(' + args + arcs + ')',
    style: { ...style, label: show ? (style.label ?? label) : '' },
  };
}

function segmentMark(item: Item, id: string, warnings: Set<string>) {
  const ticks = item.fields.get('decoration')?.['type'];
  if (!ticks || ticks === '0') return;
  if (!['1', '2', '3'].includes(ticks)) {
    warnings.add('Arrow decorations on segments are omitted.');
    return;
  }
  return {
    formula: 'mark_segment(on(' + id + ', 0), on(' + id + ', 1), ' + ticks + ')',
    style: { ...styleFor(item, id), label: '' },
  };
}

export function addMarks(
  sheet: Worksheet,
  drawing: Drawing,
  checks: ReadonlyMap<string, Item>,
  warnings: Set<string>,
) {
  const ids = new Map(Array.from(checks, ([name, item]) => [item.label, name]));
  let count = 0;
  for (const [id, item] of checks) {
    if (item.fields.get('show')?.['object'] !== 'true') continue;
    const mark =
      item.type === 'angle'
        ? angleMark(item.label, sheet, ids, checks, warnings)
        : item.type === 'segment'
          ? segmentMark(item, id, warnings)
          : undefined;
    if (!mark) continue;
    let name: string;
    do name = 'ggbMark' + String(++count);
    while (checks.has(name));
    try {
      drawing.add(name, mark.formula, mark.style);
    } catch {
      warnings.add('Could not draw the marking on ' + item.label + '.');
    }
  }
}
