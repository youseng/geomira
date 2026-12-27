import type { Style } from '@geomira/kernel/document';
import { isUserName } from '@geomira/kernel/names';
import { parseLabel } from '@geomira/scene/label-text';
import type { Item, Worksheet } from './worksheet';
import type { XY } from './types';

/** GeoAngle writes its raw directed turn in radians even when the construction
 * uses the smaller (style 1) or reflex (style 2) reading. */
export function displayedNumber(item: Item, raw: number): number {
  if (item.type !== 'angle') return raw;
  const degrees = (raw * 180) / Math.PI;
  const mode = item.fields.get('angleStyle')?.['val'];
  const reflex = mode === '2' || (!mode && item.fields.get('forceReflexAngle')?.['val'] === 'true');
  const minor = mode === '1' || (!mode && item.fields.get('allowReflexAngle')?.['val'] === 'false');
  if (!reflex && !minor) return degrees;
  const angle = Math.abs(degrees) % 360;
  const smaller = Math.min(angle, 360 - angle);
  return reflex ? 360 - smaller : smaller;
}

export function numberOf(raw: string | undefined): number | undefined {
  if (!raw || raw.length > 128 || !/^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/u.test(raw))
    return undefined;
  const n = Number(raw);
  if (!Number.isFinite(n) || (n === 0 && /[1-9]/u.test(raw.split(/[Ee]/u)[0] ?? '')))
    return undefined;
  return n;
}

/** Exact GeoMira literals have no exponent. Preserve all significant digits of the double. */
export function decimal(n: number): string {
  if (!Number.isFinite(n)) throw new Error('Non-finite value.');
  if (n < 0) return '-' + decimal(-n);
  const [mantissa = '', exponent] = String(n).split('e');
  if (!exponent) return mantissa;
  const digits = mantissa.replace('.', '');
  const position = 1 + Number(exponent);
  if (position <= 0) return '0.' + '0'.repeat(-position) + digits;
  return position >= digits.length
    ? digits.padEnd(position, '0')
    : digits.slice(0, position) + '.' + digits.slice(position);
}

export function coordinates(item: Item | undefined): XY | undefined {
  const coords = item?.fields.get('coords');
  const x = numberOf(coords?.['x']);
  const y = numberOf(coords?.['y']);
  const z = item?.type === 'vector' ? 1 : numberOf(coords?.['z'] ?? '1');
  if (
    x === undefined ||
    y === undefined ||
    !z ||
    !Number.isFinite(x / z) ||
    !Number.isFinite(y / z)
  )
    return undefined;
  return { x: x / z, y: y / z };
}

/** Reserve all legitimate names first so renaming "PointA" cannot steal a later P1. */
export function allocate(sheet: Worksheet): ReadonlyMap<string, string> {
  const labels = new Set([
    ...sheet.items.keys(),
    ...sheet.expressions.keys(),
    ...sheet.producers.keys(),
  ]);
  const names = new Map<string, string>();
  let count = 0;
  for (const label of labels) {
    let name = label;
    if (!isUserName(name)) {
      const prefix = sheet.items.get(label)?.type === 'point' ? 'P' : 'ggb';
      do name = prefix + String(++count);
      while (labels.has(name));
    }
    names.set(label, name);
  }
  return names;
}

function ink(item: Item): Style {
  const rgb = item.fields.get('objColor');
  const channels = ['r', 'g', 'b'].map((key) => numberOf(rgb?.[key]));
  if (channels.some((c) => c === undefined || !Number.isInteger(c) || c < 0 || c > 255)) return {};
  return { color: '#' + channels.map((c) => c?.toString(16).padStart(2, '0')).join('') };
}

function stroke(item: Item): Style {
  const line = item.fields.get('lineStyle');
  if (!line) return {};
  const width = numberOf(line['thickness']);
  const opacity = numberOf(line['opacity']);
  return {
    ...(width && width > 0 ? { width: Math.min(12, width / 2) } : {}),
    ...(opacity !== undefined && opacity <= 255 && opacity >= 0 ? { opacity: opacity / 255 } : {}),
    ...(line['type'] === '20'
      ? { dash: 'dotted' }
      : line['type'] && line['type'] !== '0'
        ? { dash: 'dashed' }
        : {}),
  };
}

/** Keep native scripts and Greek names. A simple square root can be written
 * with a radical and parentheses. Never evaluate caption expressions. */
function captionText(raw: string, warnings?: Set<string>): string {
  const text = raw.slice(0, 256);
  if (text !== raw) warnings?.add('Long captions are shortened to 256 characters.');
  const dynamic = /%[a-z]/iu.test(text);
  const math = /^\$[^$]+\$$/u.test(text);
  if (!dynamic && !math) return text;
  if (math && !dynamic) {
    const label = text.slice(1, -1).replace(/\\sqrt\{([^{}\\]+)\}/gu, '√($1)');
    if (!parseLabel(label).some((run) => /[\\{}]/u.test(run.text))) return label;
  }
  warnings?.add('Some captions use expressions or formatting that Geomira displays as text.');
  return text;
}

export function styleFor(item: Item, name: string, warnings?: Set<string>): Style {
  const show = item.fields.get('show');
  const caption = item.fields.get('caption')?.['val'];
  const labelMode = item.fields.get('labelMode')?.['val'];
  const label =
    show?.['label'] === 'false'
      ? ''
      : labelMode === '3' && caption
        ? captionText(caption, warnings)
        : item.label !== name || show?.['label'] === 'true'
          ? item.label
          : undefined;
  const hidden = show?.['object'] === 'false' || item.type === 'vector';
  const z = numberOf(item.fields.get('layer')?.['val']);
  return {
    ...ink(item),
    ...stroke(item),
    ...(hidden ? { hidden } : {}),
    ...(label !== undefined ? { label } : {}),
    ...(z !== undefined && z > 0 ? { z } : {}),
  };
}
