import type { Worksheet } from './worksheet';

function checkbox(sheet: Worksheet, name: string): boolean | undefined {
  const item = sheet.items.get(name);
  if (item && item.type !== 'boolean') return undefined;
  const value = item ? item.fields.get('value')?.['val'] : name;
  if (value === 'true') return true;
  if (value === 'false') return false;
  return undefined;
}

function precedence(operator: string | undefined) {
  if (operator === '&&' || operator === '∧') return 2;
  if (operator === '||' || operator === '∨') return 1;
  return 0;
}

/** Only saved checkbox values and boolean operators. Always read both operands.
 * A partially understood condition must never reveal a hidden answer. */
function readCondition(source: string, sheet: Worksheet): boolean | undefined {
  if (source.length > 512) return undefined;
  const tokens = source
    .split(/(&&|\|\||[∧∨!¬()])/u)
    .map((s) => s.trim())
    .filter(Boolean);
  if (tokens.length > 128) return undefined;
  let pos = 0;
  function read(minimum: number): boolean | undefined {
    const token = tokens[pos++];
    if (!token || token === ')' || precedence(token)) return undefined;
    let value: boolean | undefined;
    if (token === '(') {
      value = read(1);
      if (tokens[pos++] !== ')') return undefined;
    } else if (token === '!' || token === '¬') {
      const child = read(3);
      if (child === undefined) return undefined;
      value = !child;
    } else value = checkbox(sheet, token);
    if (value === undefined) return undefined;
    while (precedence(tokens[pos]) >= minimum) {
      const order = precedence(tokens[pos++]);
      const right = read(order + 1);
      if (right === undefined) return undefined;
      value = order === 2 ? value && right : value || right;
    }
    return value;
  }
  const result = read(1);
  return pos === tokens.length ? result : undefined;
}

/** GeoGebra may save show.object=true even while a checkbox hides the object.
 * Normalize once before building the drawing so ticks and arcs follow the same
 * visibility as their parent. Keep hidden dependencies editable. */
export function savedVisibility(sheet: Worksheet): Worksheet {
  const items = new Map(sheet.items);
  const warnings = new Set(sheet.warnings);
  for (const [name, item] of sheet.items) {
    const source = item.fields.get('condition')?.['showObject'];
    if (source === undefined) continue;
    const enabled = readCondition(source, sheet);
    if (enabled === undefined)
      warnings.add(
        'An unreadable show condition on ' + name + ' left it hidden. Use Objects to show it.',
      );
    else
      warnings.add('The saved checkbox values set initial visibility. Use Objects to change it.');
    const fields = new Map(item.fields);
    const show = fields.get('show');
    const visible = enabled === true && show?.['object'] !== 'false';
    fields.set('show', { ...show, object: String(visible) });
    items.set(name, { ...item, fields });
  }
  return { ...sheet, items, warnings: [...warnings] };
}
