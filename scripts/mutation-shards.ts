/**
 * The nightly mutation matrix (nightly.yml, SPEC §17 L15). Each shard is one job with its own
 * incremental file and cache key, so a shard that finishes saves its progress even when
 * another times out. The kernel is split into eleven shards by file group (its full run takes
 * about four hours on a GitHub runner); num runs whole; claims is split into four shards
 * (CLAIMS_GROUPS, ADR-0057) and discovery by file group (DISCOVERY_GROUPS, ADR-0256 and ADR-0271).
 * The last kernel shard is "every other tool file" (negated globs), so a new file under
 * tools/ is always mutated by some shard. scripts/mutation-shards.test.ts checks that the
 * kernel shards partition the files of stryker.kernel.json's `mutate`.
 *
 * `tsx scripts/mutation-shards.ts` prints the matrix as JSON for the workflow's plan job.
 */
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { C, CLAIMS_GROUPS, D, DISCOVERY_GROUPS, OPEN_END } from './mutation-groups';

export { CLAIMS_GROUPS, DISCOVERY_GROUPS, OPEN_END } from './mutation-groups';

export interface Shard {
  /** Job and cache name: the incremental file is cached under `stryker-<id>-…`. */
  readonly id: string;
  /** The package whose stryker.<pkg>.json and `pnpm mutation:<pkg>` the shard runs. */
  readonly pkg: 'num' | 'kernel' | 'claims' | 'discovery';
  /** `--mutate` globs (negations allowed); empty = the config's own `mutate`. */
  readonly mutate: readonly string[];
  /**
   * A shard whose cached incremental file covers this shard's files (an earlier, coarser
   * split), restored when this shard has no cache of its own yet; '' = none.
   */
  readonly parent: string;
}

const K = 'packages/kernel/src';

/** A mutate entry without its `:start-end` line range. */
export function fileOf(entry: string): string {
  return entry.replace(/:\d+-\d+$/u, '');
}

/** The two glob forms the configs and shards use: an exact path and `<dir>/**\/*.ts`. */
export function matchesGlob(pattern: string, file: string): boolean {
  const suffix = '/**/*.ts';
  if (pattern.endsWith(suffix))
    return file.startsWith(pattern.slice(0, -suffix.length + 1)) && file.endsWith('.ts');
  return pattern === file;
}

/**
 * Whether a mutant of `file` (repo-relative; lines 1-based, as in Stryker's JSON report) is the
 * shard's own, by Stryker's rule: a `file:a-b` entry holds a mutant only when the whole mutant
 * lies in lines a..b, and `!glob` removes files. A shard without `mutate` owns its whole report.
 */
export function inScope(shard: Shard, file: string, start: number, end: number): boolean {
  if (shard.mutate.length === 0) return true;
  const minus = shard.mutate.filter((m) => m.startsWith('!')).map((m) => m.slice(1));
  if (minus.some((p) => matchesGlob(p, file))) return false;
  return shard.mutate
    .filter((m) => !m.startsWith('!'))
    .some((entry) => {
      if (!matchesGlob(fileOf(entry), file)) return false;
      const r = /:(\d+)-(\d+)$/u.exec(entry);
      return r === null || (Number(r[1]) <= start && end <= Number(r[2]));
    });
}

/**
 * Run 13's tool files (v1.1: 554 mutants, 256 of them static, i.e. each runs the whole kernel
 * suite). In the catch-all shard they would push it past its time limit, so they join the two
 * lightest shards (kernel-a: geom.ts and similarity.ts, 80 static mutants on main; kernel-b:
 * transforms.ts lines 1–132, 84): the conjugates and poles to kernel-a, the arc and its range
 * to kernel-b. A file of these lists that does not exist at this commit is left out of its
 * group; the catch-all's negations then do not exclude it either, so a renamed file is still
 * mutated (by kernel-h) and never drops out.
 */
export const V11_A: readonly string[] = [`${K}/tools/conjugates.ts`, `${K}/tools/poles.ts`];
export const V11_B: readonly string[] = [`${K}/tools/arc.ts`, `${K}/tools/arc-range.ts`];

/**
 * Run 14's Möbius code (ADR-0032): transform/ joins stryker.kernel.json's scope and tools/
 * gains map-ops.ts (compose, inverse and apply, moved out of transforms.ts). The frozen shard
 * test keeps eleven kernel shards, so the files join existing ones by weight: the unit
 * inversion's small helpers kernel-a, its per-kind maps kernel-b, the tool specs (mostly static
 * literals) the light kernel-j (Run 17 spread them over kernel-e, -g, -i and -k: MOBIUS_I and
 * the SPREAD lists), the map core kernel-k (lighter since compose, inverse and apply
 * left transforms.ts).
 */
const T = `${K}/transform`;
export const MOBIUS_A: readonly string[] = [`${T}/j-core.ts`, `${T}/proj-range.ts`];
export const MOBIUS_B: readonly string[] = [`${T}/j-lines.ts`, `${T}/j-circles.ts`];
export const MOBIUS_K: readonly string[] = [
  `${T}/mobius.ts`,
  `${T}/apply-map.ts`,
  `${T}/inversion-tools.ts:182-${String(OPEN_END)}`,
];

/**
 * Run 17 (ADR-0038): kernel-j (transforms.ts:133-265, map-ops.ts and inversion-tools.ts) ran
 * past Stryker's 100-minute limit on main (78 % done after Run 14's merge) and has never saved
 * an incremental file there. Its code is spread over light shards, each file cut between
 * top-level statements. ADR-0324 extended inversion-tools.ts. Its functions through line 181
 * go to kernel-i and its tool specs from line 182 go to kernel-k. The map-ops.ts functions
 * go to kernel-e and its tool specs to kernel-g. The 190 mutants of transforms.ts:133-265
 * stay in kernel-j (the frozen summary test fixes that range). Moving inversion-tools.ts
 * alone left kernel-j with 399 mutants, most of them covered by the whole suite, and its
 * timeouts cost minutes each.
 */
export const MOBIUS_I: readonly string[] = [`${T}/inversion-tools.ts:1-181`];
export const SPREAD_E: readonly string[] = [`${K}/tools/map-ops.ts:1-96`];
export const SPREAD_G: readonly string[] = [`${K}/tools/map-ops.ts:97-${String(OPEN_END)}`];

/**
 * Run 16a (ADR-0040 decision 19): the projective code joins light shards, as Run 14's did (the
 * frozen test keeps eleven kernel shards): the matrix core and the side decisions kernel-a, the
 * per-kind images kernel-b, the constructors (mostly ToolSpec literals) kernel-i, the parallel
 * lines kernel-c (beside intersect), the harmonic conjugate kernel-d. map-ops.ts grew (apply
 * takes points at infinity): its cut moved from 86 to 95, still after `apply`; ADR-0086 (apply
 * takes the line at infinity) moved it to 96.
 */
export const PROJECTIVE_A: readonly string[] = [`${T}/projective.ts`, `${T}/proj-side.ts`];
export const PROJECTIVE_B: readonly string[] = [`${T}/proj-lines.ts`, `${T}/proj-apply.ts`];
export const PROJECTIVE_I: readonly string[] = [`${T}/projective-tools.ts`];
export const PROJECTIVE_C: readonly string[] = [`${K}/tools/parallel-lines.ts`];
export const PROJECTIVE_D: readonly string[] = [`${K}/tools/harmonic.ts`];

/**
 * Run 16b (ADR-0042): the conic code joins light shards (the frozen test keeps eleven kernel
 * shards). The conic core (conic.ts, the gliders) and the two map constructors kernel-a; the
 * branchable geometry and the poles kernel-b (the shard under the per-shard target since Run
 * 16a, whose score these well-tested files raise); conics.ts (the two tools) falls to the
 * catch-all kernel-h with every other tool file.
 */
export const CONIC_A: readonly string[] = [
  `${K}/conic.ts`,
  `${K}/conic-form.ts`,
  `${K}/conic-image.ts`,
  `${T}/precise-matrix.ts`,
  `${K}/conic-glider.ts`,
  `${T}/conic-maps.ts`,
];
export const CONIC_B: readonly string[] = [
  `${K}/tools/conic-pairs.ts`,
  `${K}/tools/conic-lines.ts`,
];

/**
 * Run 16c (ADR-0043): conic ∩ conic joins light shards (the frozen test keeps eleven kernel
 * shards; the last nightly's times were kernel-f 3 and kernel-j 2 minutes): the pencil (the
 * float candidates, most of its tests the conic ∩ conic laws) kernel-j; the type decision and
 * the images computed around a known point (Run 16c's audit) kernel-f. The tools conic-conic.ts
 * and foci.ts fall to the catch-all kernel-h with every other tool file.
 */
export const CONIC_J: readonly string[] = [`${K}/conic-pencil.ts`];

/**
 * ADR-0057 (third cold run, d08200e: kernel-h, the catch-all, past 100 minutes with 2,386 mutants):
 * Run 16c's conic tools join light shards (kernel-i 20, kernel-k 23, kernel-b 22 minutes on that
 * run). ADR-0045's common-tangents.ts and similitude.ts went to kernel-c first, which then took 100
 * minutes (bbd6b41): they stay in the catch-all kernel-h (37 minutes there), and the conic type
 * (CONIC_F) moves from kernel-f (past 100 minutes, 63 timeouts) to kernel-i.
 */
export const HEAVY_I: readonly string[] = [`${K}/tools/conic-conic.ts`];
export const HEAVY_K: readonly string[] = [`${K}/tools/dual-tangents.ts`];
export const HEAVY_B: readonly string[] = [`${K}/tools/foci.ts`];

/**
 * ADR-0059 (the fifth cold run, 9784b4e: kernel-h past 100 minutes, 94 % of 1,514 mutants, 147
 * timeouts): ADR-0045's two tool files leave the catch-all, common-tangents.ts for kernel-f (59
 * minutes on that run) and similitude.ts for kernel-d (27).
 */
export const HEAVY_F: readonly string[] = [`${K}/tools/common-tangents.ts`];
export const HEAVY_D: readonly string[] = [`${K}/tools/similitude.ts`];
export const CONIC_F: readonly string[] = [`${K}/conic-type.ts`, `${K}/conic-around.ts`];

/** The entries whose file exists at this commit (a `file:a-b` entry by its file). */
function present(files: readonly string[]): string[] {
  return files.filter((f) => existsSync(join(import.meta.dirname, '..', fileOf(f))));
}

/**
 * The kernel's file groups. The first split (four groups: kernel-1 … kernel-4) took 51–58
 * minutes per full shard on a GitHub runner, and two shards ran past 75; each group was
 * halved. In the eight-way split the full runs took 9–53 minutes, the "rest" shard the
 * longest, so lines.ts got its own shard; in the nine-way split (full runs measured with
 * full=true) transforms.ts alone took more than 50 minutes, so it is cut into three line
 * ranges, cut only between top-level statements (a mutant that spans two ranges belongs to
 * neither; scripts/mutation-shards.test.ts checks the cuts). The last group takes every other
 * file under tools/. `parent` names an earlier shard that held the files (its cache seeds this
 * shard's first run).
 */
const KERNEL_GROUPS: readonly { readonly files: readonly string[]; readonly parent: string }[] = [
  {
    files: [
      `${K}/geom.ts`,
      `${K}/similarity.ts`,
      ...present(V11_A),
      ...present(MOBIUS_A),
      ...present(PROJECTIVE_A),
    ],
    parent: 'kernel-1',
  },
  // transforms.ts alone took more than 50 minutes: three line ranges (Stryker's
  // `file:start-end` form) cover it, the last one open-ended so no line can drop out.
  {
    files: [
      `${K}/tools/transforms.ts:1-132`,
      ...present(V11_B),
      ...present(MOBIUS_B),
      ...present(PROJECTIVE_B),
      ...present(CONIC_B),
      ...present(HEAVY_B),
    ],
    parent: 'kernel-b',
  },
  {
    files: [
      `${K}/tools/pairs.ts`,
      `${K}/tools/intersect.ts`,
      `${K}/tools/range.ts`,
      ...present(PROJECTIVE_C),
    ],
    parent: 'kernel-2',
  },
  {
    files: [
      `${K}/tools/tangent-from.ts`,
      `${K}/tools/tangents.ts`,
      `${K}/tools/other.ts`,
      ...present(PROJECTIVE_D),
      ...present(HEAVY_D),
    ],
    parent: 'kernel-2',
  },
  {
    // ADR-0057: the conic core moved here from kernel-a (95 minutes cold on a0d505b).
    files: [
      `${K}/tools/points.ts`,
      `${K}/tools/triangle.ts`,
      ...present(SPREAD_E),
      ...present(CONIC_A),
    ],
    parent: 'kernel-3',
  },
  {
    files: [`${K}/tools/circles.ts`, `${K}/tools/incircle.ts`, ...present(HEAVY_F)],
    parent: 'kernel-3',
  },
  {
    files: [
      `${K}/tools/measures.ts`,
      `${K}/tools/functions.ts`,
      `${K}/tools/display.ts`,
      ...present(SPREAD_G),
    ],
    parent: 'kernel-4',
  },
  {
    files: [`${K}/tools/lines.ts`, ...present(MOBIUS_I), ...present(HEAVY_I), ...present(CONIC_F)],
    parent: 'kernel-h',
  },
  // ADR-0057: the projective constructors moved here from kernel-i (86 minutes cold on a0d505b).
  {
    files: [`${K}/tools/transforms.ts:133-265`, ...present(CONIC_J), ...present(PROJECTIVE_I)],
    parent: 'kernel-b',
  },
  {
    files: [
      `${K}/tools/transforms.ts:266-${String(OPEN_END)}`,
      ...present(MOBIUS_K),
      ...present(HEAVY_K),
    ],
    parent: 'kernel-b',
  },
];

const toolsInGroups = [
  ...new Set(
    KERNEL_GROUPS.flatMap((g) => g.files)
      .map(fileOf)
      .filter((f) => f.startsWith(`${K}/tools/`)),
  ),
];

// Exclude a split file once, by path, from the discovery catch-all.
const discoveryFiles = new Set(DISCOVERY_GROUPS.flatMap((g) => present(g.files)).map(fileOf));

const LETTERS = 'abcdefghijk';

export const SHARDS: readonly Shard[] = [
  { id: 'num', pkg: 'num', mutate: [], parent: '' },
  ...KERNEL_GROUPS.map((g, i) => ({
    // a … g, then i, j, k (h is the rest shard, kept under its name so it keeps its cache).
    id: `kernel-${LETTERS[i < 7 ? i : i + 1] ?? String(i)}`,
    pkg: 'kernel' as const,
    mutate: g.files,
    parent: g.parent,
  })),
  {
    id: 'kernel-h',
    pkg: 'kernel',
    mutate: [`${K}/tools/**/*.ts`, ...toolsInGroups.map((f) => `!${f}`)],
    parent: 'kernel-4',
  },
  ...CLAIMS_GROUPS.map((g) => ({
    id: g.id,
    pkg: 'claims' as const,
    mutate: present(g.files),
    parent: 'claims',
  })),
  {
    id: 'claims',
    pkg: 'claims',
    mutate: [
      `${C}/**/*.ts`,
      `!${C}/index.ts`,
      ...CLAIMS_GROUPS.flatMap((g) => present(g.files)).map((f) => `!${f}`),
    ],
    parent: '',
  },
  // Discovery keeps a single 75 % package gate across all parts (ADR-0271).
  ...DISCOVERY_GROUPS.map((g) => ({
    id: g.id,
    pkg: 'discovery' as const,
    mutate: present(g.files),
    parent: g.parent ?? '',
  })),
  {
    id: 'discovery',
    pkg: 'discovery',
    mutate: [`${D}/**/*.ts`, `!${D}/index.ts`, ...[...discoveryFiles].map((f) => `!${f}`)],
    parent: '',
  },
];

/** The GitHub Actions matrix: one entry per shard, `mutate` joined for Stryker's `--mutate`. */
export function matrix(): {
  include: { id: string; pkg: string; mutate: string; parent: string }[];
} {
  return {
    include: SHARDS.map((s) => ({
      id: s.id,
      pkg: s.pkg,
      mutate: s.mutate.join(','),
      parent: s.parent,
    })),
  };
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  process.stdout.write(`${JSON.stringify(matrix())}\n`);
}
