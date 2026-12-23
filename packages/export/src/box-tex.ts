/**
 * Text boxes in TeX (ADR-0085): TikZ and Asymptote write a box's prose as escaped text
 * (tex-text.ts) and its `$$…$$` formulas as math, `$…$`, line by line. A formula is written as
 * TeX only when it is surely valid in plain LaTeX with amssymb (safeFormula: characters and
 * commands of a fixed list, balanced braces, one superscript and one subscript per atom (primes right after it), the
 * arguments of \frac and \sqrt present); any other formula is written as its plain reading
 * (scene's plainMath) escaped as text, so an export never fails to compile on what was typed.
 *
 * Degenerate cases: an empty box → one empty line; an unclosed `$$` is prose (boxSegments);
 * characters TeX cannot write are `?` with a warning, as in every label.
 */
import { boxSegments, plainMath } from '@geomira/scene/text-box';
import { texText, type TexWarning } from './tex-text';

/** Commands written as they are (all in LaTeX's kernel or amssymb), without arguments. */
const SYMBOLS: readonly string[] = Object.freeze([
  ...['alpha', 'beta', 'gamma', 'delta', 'epsilon', 'varepsilon', 'zeta', 'eta', 'theta'],
  ...['vartheta', 'iota', 'kappa', 'lambda', 'mu', 'nu', 'xi', 'pi', 'rho', 'sigma', 'tau'],
  ...['upsilon', 'phi', 'varphi', 'chi', 'psi', 'omega', 'Gamma', 'Delta', 'Theta', 'Lambda'],
  ...['Xi', 'Pi', 'Sigma', 'Phi', 'Psi', 'Omega', 'cdot', 'times', 'div', 'pm', 'mp', 'le'],
  ...['leq', 'ge', 'geq', 'ne', 'neq', 'approx', 'equiv', 'sim', 'cong', 'infty', 'angle'],
  ...['measuredangle', 'triangle', 'perp', 'parallel', 'circ', 'in', 'notin', 'subset', 'cup'],
  ...['cap', 'to', 'rightarrow', 'leftarrow', 'Rightarrow', 'Leftrightarrow', 'iff', 'sum'],
  ...['prod', 'int', 'partial', 'nabla', 'forall', 'exists', 'ldots', 'cdots', 'dots', 'prime'],
  ...['quad', 'qquad', ',', ';', ':', '!', '{', '}', '%', '$', '#', '&', '_', 'backslash'],
]);

/** Commands with one or two braced arguments. */
const ONE_ARG: readonly string[] = Object.freeze([
  'sqrt',
  'mathrm',
  'mathit',
  'mathbf',
  'mathbb',
  'overline',
]);
const TWO_ARGS: readonly string[] = Object.freeze(['frac']);

/**
 * Commands TeX expands to several tokens: as a bare script (x^\ldots) they do not compile, in
 * braces they do (each symbol tried with pdflatex, ADR-0273).
 */
const SEVERAL: readonly string[] = Object.freeze([
  ...['ldots', 'cdots', 'dots', 'cong', 'notin', 'int', 'iff', 'quad', 'qquad'],
  ...[',', ';', ':', '!'],
]);

/** The deepest group read as TeX (ADR-0273): a deeper formula is written as text. */
const MAX_NESTING = 100;

const PLAIN = /^[A-Za-z0-9 +\-=<>()[\],./|!?:;*]$/u;

/** A reader of a formula: `at` advances; `ok` falls when it is not surely valid. */
interface Reader {
  readonly s: string;
  at: number;
  depth: number;
}

function word(r: Reader): string {
  const m = /^[A-Za-z]+/u.exec(r.s.slice(r.at));
  const name = m === null ? (r.s[r.at] ?? '') : m[0];
  r.at += name.length;
  return name;
}

/** A braced group `{…}` read as a sequence; false when it is not one. */
function braced(r: Reader): boolean {
  if (r.s[r.at] !== '{' || r.depth >= MAX_NESTING) return false;
  r.at += 1;
  r.depth += 1;
  if (!sequence(r)) return false;
  r.depth -= 1;
  if (r.s[r.at] !== '}') return false;
  r.at += 1;
  return true;
}

/** One atom: a plain character, a command (with its arguments) or a group. */
function atom(r: Reader): boolean {
  const c = r.s[r.at] ?? '';
  if (c === '{') return braced(r);
  if (c === '\\') {
    r.at += 1;
    const name = word(r);
    if (SYMBOLS.includes(name)) return true;
    if (ONE_ARG.includes(name)) return braced(r);
    if (TWO_ARGS.includes(name)) return braced(r) && braced(r);
    return false;
  }
  if (!PLAIN.test(c)) return false;
  r.at += 1;
  return true;
}

/** A script: a group, a character, or a command that is a single symbol. */
function script(r: Reader): boolean {
  if (r.s[r.at] === '\\') {
    const name = word({ ...r, at: r.at + 1 });
    if (!SYMBOLS.includes(name) || SEVERAL.includes(name)) return false;
  }
  return atom(r);
}

/** An atom's scripts: primes right after it, then at most one ^ and one _. */
function scripts(r: Reader): boolean {
  const seen = new Set<string>();
  for (;;) {
    const c = r.s[r.at] ?? '';
    if (c === "'" && seen.size === 0) {
      r.at += 1;
      continue;
    }
    if (c === "'") return false;
    if (c !== '^' && c !== '_') return true;
    if (seen.has(c)) return false;
    seen.add(c);
    r.at += 1;
    while (r.s[r.at] === ' ') r.at += 1;
    if (!script(r)) return false;
  }
}

function sequence(r: Reader): boolean {
  while (r.at < r.s.length && r.s[r.at] !== '}') {
    if (r.s[r.at] === ' ') {
      r.at += 1;
      continue;
    }
    const scriptFirst = r.s[r.at] === '^' || r.s[r.at] === '_';
    if (!scriptFirst && !atom(r)) return false;
    if (!scripts(r)) return false;
  }
  return true;
}

/** Whether a formula is surely valid TeX math with amssymb (see the module comment). */
export function safeFormula(tex: string): boolean {
  const r: Reader = { s: tex, at: 0, depth: 0 };
  return tex.trim() !== '' && sequence(r) && r.at === tex.length;
}

export interface BoxTex {
  /** The lines of the box, each TeX input (prose escaped, formulas as math). */
  readonly lines: readonly string[];
  readonly warnings: readonly TexWarning[];
}

/** The TeX lines of a box's string (see the module comment). */
export function boxTex(text: string): BoxTex {
  const lines: string[] = [''];
  const warnings: TexWarning[] = [];
  const prose = (s: string) => {
    s.split('\n').forEach((part, i) => {
      if (i > 0) lines.push('');
      const t = texText(part);
      warnings.push(...t.warnings);
      lines[lines.length - 1] = `${lines[lines.length - 1] ?? ''}${t.tex}`;
    });
  };
  for (const seg of boxSegments(text)) {
    if (seg.kind === 'prose') prose(seg.text);
    else if (safeFormula(seg.tex))
      lines[lines.length - 1] = `${lines[lines.length - 1] ?? ''}$${seg.tex}$`;
    else prose(plainMath(seg.tex));
  }
  return { lines, warnings };
}
