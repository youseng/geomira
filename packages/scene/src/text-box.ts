/**
 * Text boxes (ADR-0085): a text object with the `box` style is prose with line breaks and
 * `$$…$$` formulas, drawn with its top-left corner at its anchor. This module is the shared,
 * pure part: the split of a box's string into prose and formulas (the app renders formulas
 * with KaTeX; TikZ and Asymptote write them as TeX math), the plain-text reading of a formula
 * (SVG, PNG and the canvas, which have no TeX), and the estimated line wrapping exporters use.
 *
 * Degenerate cases: an unclosed `$$` (a formula still being typed) is prose from there on,
 * kept character for character, so an incomplete formula never loses text; an empty formula
 * `$$$$` is prose too; a box width below one character still holds one character per line.
 */
import type { Style, TextFont } from '@geomira/kernel/document';

/** A part of a text box's string. */
export type BoxSegment =
  | { readonly kind: 'prose'; readonly text: string }
  | { readonly kind: 'math'; readonly tex: string };

/** A text box's drawing fields with their defaults (ADR-0085). */
export interface TextBoxStyle {
  readonly font: TextFont;
  readonly size: number;
  /** The background colour as written, or null (none). */
  readonly fill: string | null;
  /** The wrapping width in CSS px, or null (lines break only where the text does). */
  readonly width: number | null;
}

export const DEFAULT_BOX_SIZE = 16;

/** The text box fields of a style, or null when the text is not a box. */
export function textBoxStyle(style: Style): TextBoxStyle | null {
  if (style.box !== true) return null;
  return {
    font: style.font ?? 'sans',
    size: style.size ?? DEFAULT_BOX_SIZE,
    fill: style.fill ?? null,
    width: style.boxWidth ?? null,
  };
}

const DELIM = '$$';

/** The prose and formulas of a string, in order (see the module comment). */
export function boxSegments(text: string): BoxSegment[] {
  const out: BoxSegment[] = [];
  let prose = '';
  let at = 0;
  while (at < text.length) {
    const open = text.indexOf(DELIM, at);
    if (open < 0) break;
    const close = text.indexOf(DELIM, open + DELIM.length);
    if (close < 0) break;
    const tex = text.slice(open + DELIM.length, close);
    if (tex.trim() === '') {
      prose += text.slice(at, close + DELIM.length);
    } else {
      prose += text.slice(at, open);
      if (prose !== '') out.push({ kind: 'prose', text: prose });
      prose = '';
      out.push({ kind: 'math', tex });
    }
    at = close + DELIM.length;
  }
  prose += text.slice(at);
  if (prose !== '') out.push({ kind: 'prose', text: prose });
  return out;
}

const SYMBOLS: Readonly<Record<string, string>> = {
  alpha: 'α',
  beta: 'β',
  gamma: 'γ',
  delta: 'δ',
  epsilon: 'ε',
  varepsilon: 'ε',
  zeta: 'ζ',
  eta: 'η',
  theta: 'θ',
  vartheta: 'ϑ',
  iota: 'ι',
  kappa: 'κ',
  lambda: 'λ',
  mu: 'μ',
  nu: 'ν',
  xi: 'ξ',
  pi: 'π',
  rho: 'ρ',
  sigma: 'σ',
  tau: 'τ',
  upsilon: 'υ',
  phi: 'φ',
  varphi: 'φ',
  chi: 'χ',
  psi: 'ψ',
  omega: 'ω',
  Gamma: 'Γ',
  Delta: 'Δ',
  Theta: 'Θ',
  Lambda: 'Λ',
  Xi: 'Ξ',
  Pi: 'Π',
  Sigma: 'Σ',
  Phi: 'Φ',
  Psi: 'Ψ',
  Omega: 'Ω',
  cdot: '·',
  times: '×',
  div: '÷',
  pm: '±',
  mp: '∓',
  le: '≤',
  leq: '≤',
  ge: '≥',
  geq: '≥',
  ne: '≠',
  neq: '≠',
  approx: '≈',
  equiv: '≡',
  sim: '∼',
  cong: '≅',
  infty: '∞',
  angle: '∠',
  measuredangle: '∡',
  triangle: '△',
  perp: '⊥',
  parallel: '∥',
  circ: '∘',
  degree: '°',
  in: '∈',
  notin: '∉',
  subset: '⊂',
  cup: '∪',
  cap: '∩',
  to: '→',
  rightarrow: '→',
  leftarrow: '←',
  Rightarrow: '⇒',
  iff: '⇔',
  Leftrightarrow: '⇔',
  implies: '⇒',
  sum: '∑',
  prod: '∏',
  int: '∫',
  partial: '∂',
  nabla: '∇',
  forall: '∀',
  exists: '∃',
  ldots: '…',
  cdots: '⋯',
  dots: '…',
  prime: '′',
  sqrt: '√',
  ',': ' ',
  ';': ' ',
  ':': ' ',
  '!': '',
  quad: ' ',
  qquad: '  ',
  '{': '{',
  '}': '}',
  '%': '%',
  $: '$',
  '#': '#',
  '&': '&',
  _: '_',
  backslash: '\\',
};

const SUP: Readonly<Record<string, string>> = {
  '0': '⁰',
  '1': '¹',
  '2': '²',
  '3': '³',
  '4': '⁴',
  '5': '⁵',
  '6': '⁶',
  '7': '⁷',
  '8': '⁸',
  '9': '⁹',
  '+': '⁺',
  '-': '⁻',
  '=': '⁼',
  '(': '⁽',
  ')': '⁾',
  n: 'ⁿ',
  i: 'ⁱ',
  '∘': '°',
};
const SUB: Readonly<Record<string, string>> = {
  '0': '₀',
  '1': '₁',
  '2': '₂',
  '3': '₃',
  '4': '₄',
  '5': '₅',
  '6': '₆',
  '7': '₇',
  '8': '₈',
  '9': '₉',
  '+': '₊',
  '-': '₋',
  '=': '₌',
  '(': '₍',
  ')': '₎',
  a: 'ₐ',
  e: 'ₑ',
  o: 'ₒ',
  x: 'ₓ',
  i: 'ᵢ',
  j: 'ⱼ',
  n: 'ₙ',
  k: 'ₖ',
  m: 'ₘ',
  p: 'ₚ',
  r: 'ᵣ',
  s: 'ₛ',
  t: 'ₜ',
};

/** The group starting at `i` ({…}, a command or one character), and the index after it. */
function group(tex: string, i: number): [string, number] {
  // TeX skips spaces before mandatory arguments. Keep spaces inside groups.
  while (i < tex.length && /[ \t\r\n]/u.test(tex[i] ?? '')) i++;
  if (tex[i] === '\\') {
    const word = /^\\(?:[A-Za-z]+|.)?/u.exec(tex.slice(i))?.[0] ?? '\\';
    return [word, i + word.length];
  }
  if (tex[i] !== '{') return [tex[i] ?? '', i + 1];
  let depth = 0;
  for (let j = i; j < tex.length; j += 1) {
    if (tex[j] === '{') depth += 1;
    else if (tex[j] === '}') {
      depth -= 1;
      if (depth === 0) return [tex.slice(i + 1, j), j + 1];
    }
  }
  return [tex.slice(i + 1), tex.length];
}

/** A script in Unicode super- or subscripts when every character has one, else ^(…) / _(…). */
function script(text: string, table: Readonly<Record<string, string>>, mark: string): string {
  const chars = Array.from(text);
  if (chars.every((c) => table[c] !== undefined)) return chars.map((c) => table[c]).join('');
  return chars.length === 1 ? `${mark}${text}` : `${mark}(${text})`;
}

/** A command at `i` (after the backslash): its reading and the index after it. */
function command(tex: string, i: number, depth: number): [string, number] {
  const m = /^[A-Za-z]+/u.exec(tex.slice(i));
  const name = m === null ? (tex[i] ?? '') : m[0];
  const at = i + Math.max(1, name.length);
  if (name === 'frac' || name === 'dfrac' || name === 'tfrac') {
    const [a, j] = group(tex, at);
    const [b, k] = group(tex, j);
    const [x, y] = [read(a, depth + 1), read(b, depth + 1)];
    const wrap = (s: string) => (Array.from(s).length > 1 ? `(${s})` : s);
    return [`${wrap(x)}/${wrap(y)}`, k];
  }
  if (name === 'sqrt') {
    const [a, j] = group(tex, at);
    // Read once: reading the group again at every level doubles the time per nested root.
    const x = read(a, depth + 1);
    return [`√${Array.from(x).length > 1 ? `(${x})` : x}`, j];
  }
  if (['text', 'mathrm', 'mathit', 'mathbf', 'operatorname', 'overline', 'mathbb'].includes(name)) {
    const [a, j] = group(tex, at);
    return [name === 'text' ? a : read(a, depth + 1), j];
  }
  if (name === 'left' || name === 'right') return ['', at];
  return [Object.hasOwn(SYMBOLS, name) ? (SYMBOLS[name] ?? name) : name, at];
}

/** The deepest group read (ADR-0273): recursion without a bound overflows the stack. */
const MAX_NESTING = 100;

/**
 * The plain-text reading of a formula for surfaces without TeX: commands as their symbols
 * (\pi → π, \le → ≤), \frac{a}{b} → a/b, \sqrt{x} → √x, scripts in Unicode where they exist
 * (^2 → ², _1 → ₁, ^\circ → °), braces dropped, spaces kept as typed. Unknown commands keep
 * their name. A group nested deeper than MAX_NESTING is kept as written.
 */
export function plainMath(tex: string): string {
  return read(tex, 0);
}

function read(tex: string, depth: number): string {
  if (depth > MAX_NESTING) return tex;
  let out = '';
  let i = 0;
  while (i < tex.length) {
    const c = tex[i] ?? '';
    if (c === '\\') {
      const [s, j] = command(tex, i + 1, depth);
      out += s;
      i = j;
    } else if (c === '^' || c === '_') {
      const [g, j] = group(tex, i + 1);
      out += script(read(g, depth + 1), c === '^' ? SUP : SUB, c);
      i = j;
    } else if (c === '{' || c === '}') {
      i += 1;
    } else {
      out += c;
      i += 1;
    }
  }
  return out;
}

/** The plain text of a box's string: prose as written, formulas as plainMath reads them. */
export function plainBoxText(text: string): string {
  return boxSegments(text)
    .map((s) => (s.kind === 'prose' ? s.text : plainMath(s.tex)))
    .join('');
}

/** The estimated advance of one character, as a fraction of the font size. */
const CHAR_EM = 0.55;

/**
 * The lines of a plain text in a box of `width` px at `size` px (null: no wrapping): split at
 * line breaks, then wrapped at spaces (a word longer than a line is cut). Estimated widths, so
 * exports without a font measure wrap close to the app.
 */
export function wrapLines(text: string, size: number, width: number | null): string[] {
  const max =
    width === null ? Number.MAX_SAFE_INTEGER : Math.max(1, Math.floor(width / (CHAR_EM * size)));
  return text.split('\n').flatMap((line) => {
    if (Array.from(line).length <= max) return [line];
    const out: string[] = [];
    let cur = '';
    for (const word of line.split(' ')) {
      const next = cur === '' ? word : `${cur} ${word}`;
      if (Array.from(next).length <= max) {
        cur = next;
        continue;
      }
      if (cur !== '') out.push(cur);
      let rest = word;
      while (Array.from(rest).length > max) {
        out.push(Array.from(rest).slice(0, max).join(''));
        rest = Array.from(rest).slice(max).join('');
      }
      cur = rest;
    }
    out.push(cur);
    return out;
  });
}

/** The estimated size of a box's plain text, CSS px (padding included): exports and bounds. */
export function boxExtent(
  lines: readonly string[],
  style: TextBoxStyle,
): { readonly width: number; readonly height: number } {
  const longest = Math.max(1, ...lines.map((l) => Array.from(l).length));
  const pad = 2 * boxPadding(style);
  const width = style.width ?? longest * CHAR_EM * style.size;
  return { width: width + pad, height: lines.length * lineHeight(style) + pad };
}

/** The line height of a box, CSS px. */
export function lineHeight(style: TextBoxStyle): number {
  return 1.3 * style.size;
}

/** The inner padding of a box, CSS px. */
export function boxPadding(style: TextBoxStyle): number {
  return Math.round(0.3 * style.size);
}
