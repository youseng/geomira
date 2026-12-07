/**
 * Names for ADR-0086's tools, from the names of their picks (descriptive-names.ts dispatches
 * here): the family's prefix, `_`, then a TAG of each picked object glued in pick order.
 *
 *   cross_ratio(A, B, C, D) → cr_ABCD, cross_ratio(A, B, D, C) → cr_ABDC,
 *   cross_ratio(a, b, c, d) of lines → cr_abcd (line l_AB tagged AB),
 *   harmonic_conjugate(A, B, C) → H_{ABC} (a point name), of lines a, b, c → h_abc,
 *   polar(P, c) → pol_P, pole(l, c) → P_{l} (a point name), projective(A…D, E…H) →
 *   proj_ABCD_EFGH (proj_ABCD when that is too long), send_to_infinity(l_AB) → inf_AB.
 *
 * A tag is the object's name with a descriptive line prefix (l_, s_, r_, t_) dropped, a prime
 * written p, a managed image's * written s, and `_`, `{`, `}` removed: A_1 → A1, B' → Bp,
 * M_{ab} → Mab, A* → As. Degenerate cases: an unnamed pick, an empty tag, a result that is
 * ungrammatical (a Greek letter inside braces) or longer than MAX_TAGGED_NAME → undefined
 * (the usual rule of names.ts names it then). Taken names take the next variant: base_2,
 * base_3, …, or for a point name H_{ABC2}, H_{ABC3}, … (taggedVariant), so every choice is
 * deterministic and grammatical.
 */
import { nameProblem } from '@geomira/kernel/names';

export type TaggedPrefix = 'cr' | 'H' | 'h' | 'pol' | 'P' | 'proj' | 'inf';

const TAGGED: readonly string[] = ['cr', 'H', 'h', 'pol', 'P', 'proj', 'inf'];

/** The prefixes whose names are point names (H_{ABC}, P_{AB}). */
const POINT_FAMILIES: readonly string[] = ['H', 'P'];

/** The longest tagged name chosen, in code points (variants may add a digit or two). */
export const MAX_TAGGED_NAME = 24;

export function isTagged(prefix: string): prefix is TaggedPrefix {
  return TAGGED.includes(prefix);
}

/** The tag of an object's name (see the module comment), or undefined when it has none. */
export function tagOf(name: string | undefined): string | undefined {
  if (name === undefined) return undefined;
  const bare = /^[lsrt]_./u.test(name) ? name.slice(2) : name;
  const tag = bare
    .replace(/'/gu, 'p')
    .replace(/\*/gu, 's')
    .replace(/[^A-Za-z0-9α-ωΑ-Ω]/gu, '');
  return tag === '' ? undefined : tag;
}

function fits(name: string): boolean {
  return nameProblem(name) === undefined && Array.from(name).length <= MAX_TAGGED_NAME;
}

/** The tagged base name for the picks named `names`, or undefined (module comment). */
export function taggedBase(
  prefix: TaggedPrefix,
  picks: 'all' | 'first',
  names: readonly (string | undefined)[],
): string | undefined {
  const used = picks === 'first' ? names.slice(0, 1) : names;
  const tags = used.map(tagOf);
  if (used.length === 0 || tags.some((t) => t === undefined)) return undefined;
  const body = tags.join('');
  if (POINT_FAMILIES.includes(prefix)) {
    const base = `${prefix}_{${body}}`;
    return fits(base) ? base : undefined;
  }
  if (prefix === 'proj' && tags.length === 8) {
    const [src, dst] = [tags.slice(0, 4).join(''), tags.slice(4).join('')];
    const both = `proj_${src}_${dst}`;
    if (fits(both)) return both;
    return fits(`proj_${src}`) ? `proj_${src}` : undefined;
  }
  const base = `${prefix}_${body}`;
  return fits(base) ? base : undefined;
}

/** The k-th variant (k ≥ 2) of a base name: H_{ABC} → H_{ABC2}, cr_ABCD → cr_ABCD_2. */
export function taggedVariant(base: string, k: number): string {
  return base.endsWith('}') ? `${base.slice(0, -1)}${String(k)}}` : `${base}_${String(k)}`;
}
