/**
 * The file groups of the claims and discovery mutation shards (scripts/mutation-shards.ts reads
 * them; ADR-0038, ADR-0039, ADR-0057). Each group is one shard; each package's last shard
 * mutates every other file of the package, so a new file is always mutated by some shard.
 */

export const D = 'packages/discovery/src';

/** An open-ended range includes any new lines at the end of the file. */
export const OPEN_END = 100_000;

type Source = string | [file: string, first: number, last: number];

function discoveryGroup(name: string, ...sources: Source[]) {
  const files = sources.map((src) =>
    typeof src === 'string'
      ? `${D}/${src}.ts`
      : `${D}/${src[0]}.ts:${String(src[1])}-${String(src[2])}`,
  );
  return { id: `discovery-${name}`, files };
}

/** The cuts give the inclusive end lines. The last section stays open. */
function sections(file: string, ...cuts: number[]): Source[][] {
  let first = 1;
  const parts: Source[][] = [];
  for (const last of [...cuts, OPEN_END]) {
    parts.push([[file, first, last]]);
    first = last + 1;
  }
  return parts;
}

/** ADR-0271. Keep the first part under the previous id. A new part can reuse
 * the earlier whole group's incremental report. Avoid a hyphen before the
 * number since cache restore keys end with a hyphen. */
function splitDiscovery(name: string, ...parts: Source[][]) {
  return parts.map((files, i) => ({
    ...discoveryGroup(i === 0 ? name : name + String(i + 1), ...files),
    parent: i === 0 ? '' : `discovery-${name}`,
  }));
}

/**
 * Run 17 (ADR-0035): packages/discovery as one shard (3,589 mutants) was 63 % done after 70
 * minutes on a GitHub runner, on course to pass Stryker's 100-minute limit; it is split by file
 * group. The first grouping (about 850 source lines each) took 80, 55, 18 and 17 minutes;
 * most of discovery-a's mutants were timeouts (391 of 542: closure.ts 180, rules.ts 94, rank.ts
 * 78), so rules.ts moved to discovery-c and rank.ts to the last shard. That shard, `discovery`,
 * is "every other file" (negated globs, as kernel-h), so a new file is always mutated by some
 * shard.
 */
export const DISCOVERY_GROUPS: readonly {
  readonly id: string;
  readonly parent?: string;
  readonly files: readonly string[];
}[] = [
  // ADR-0271 divides slow groups within the same source and test boundaries.
  discoveryGroup('a', 'closure'),
  ...splitDiscovery('b', ...sections('candidates', 149, 295)),
  discoveryGroup('c', 'lemmas'),
  ...splitDiscovery('d', ...sections('closure-merge', 137, 202, 304)),
  ...splitDiscovery('e', ...sections('derive', 149)),
  // ADR-0057 split the large groups after the cold runs. Keep their original ids.
  discoveryGroup('f', 'scan-rounds', 'solve'),
  discoveryGroup('g', 'rules', 'angle-rules'),
  discoveryGroup('h', 'closure-maps'),
  ...splitDiscovery('i', ...sections('confirm', 216), ...sections('find-units', 141)),
  ...splitDiscovery('j', ...sections('terms', 175, 258), ['closure-view', 'uf']),
  discoveryGroup('k', 'scan', 'ticking', 'job'),
  ...splitDiscovery(
    'l',
    ['closure-conics'],
    ['closure-projective'],
    ...sections('closure-mid', 95, 176),
  ),
  ...splitDiscovery('m', ...sections('group', 145, 235, 294)),
  // ADR-0256. Split c, f, g and h and distribute the new discovery files.
  // The final glob still covers find.ts and every file added after these lists.
  discoveryGroup('positions', 'hunt', 'position', 'text'),
  discoveryGroup('branches', 'branch-sites', 'branch-fix'),
  ...splitDiscovery('angle-closure', ...sections('angles', 108, 192), ['angle-closure']),
  ...splitDiscovery('angle-lattice', ['angle-maps'], ...sections('angle-lattice', 117), [
    'angle-diameter',
  ]),
  ...splitDiscovery('angle-sources', ['angle-alignment'], ...sections('angle-sources', 135), [
    'supplement',
  ]),
  ...splitDiscovery('ratios', ...sections('ratio-aa', 120), ...sections('ratio-theorems', 93)),
  ...splitDiscovery('ratio-rows', ...sections('ratio-lattice', 111, 175), ['ratio']),
  ...splitDiscovery(
    'lattice',
    ...sections('lattice', 106),
    ...sections('consequences', 161),
    ...sections('explain', 95),
  ),
  ...splitDiscovery('provenance', ['provenance-prefix'], ...sections('provenance', 131), [
    'closure-reasons',
  ]),
  discoveryGroup('definition', 'closure-defined', 'closure-data', 'closure-ranges'),
  ...splitDiscovery(
    'paths',
    ...sections('closure-witness', 161),
    ['circle-paths'],
    ['direction-paths'],
  ),
  discoveryGroup('inline', 'inline-rules', 'inline-midline', 'inline-knowledge'),
  ...splitDiscovery('mapping', ...sections('affine', 201, 295, 342)),
  discoveryGroup(
    'symmetries',
    'antipode',
    'axis-witness',
    'central-map',
    'symmetry-witness',
    'map-invariants',
  ),
  discoveryGroup(
    'auxiliary',
    'auxiliary',
    'auxiliary-angles',
    'auxiliary-axis',
    'auxiliary-contacts',
    'auxiliary-reflection',
  ),
  discoveryGroup(
    'aux-circles',
    'auxiliary-circles',
    'auxiliary-displacements',
    'auxiliary-secants',
    'auxiliary-sections',
  ),
  ...splitDiscovery(
    'aux-search',
    ...sections('auxiliary-search', 83, 119),
    ...sections('auxiliary-view', 128),
    ['ninepoint-auxiliary'],
  ),
  ...splitDiscovery('precision', ...sections('precision', 88, 163), ['nearby', 'local-check']),
  discoveryGroup('contacts', 'contact-challenges', 'contact-gap', 'crossing-normal'),
  discoveryGroup('contact-power', 'contact-chord', 'contact-transfer', 'contact-witness'),
  discoveryGroup('secants', 'power-contact', 'secant-contact', 'tangent-bisector'),
  ...splitDiscovery('radii', ['radius-contact'], ['bisector-radii'], ['configuration-radii']),
  discoveryGroup('centers', 'recognition', 'recognition-triangles', 'identify', 'solution-points'),
  discoveryGroup('conditions', 'condition-facts', 'right-condition', 'projection-alias'),
  discoveryGroup('ranking', 'rank', 'class-route'),
  ...splitDiscovery(
    'search',
    ...sections('priority', 35),
    ['probe-pool'],
    ...sections('scalar-budget', 51, 101),
  ),
  discoveryGroup('motion', 'challenges', 'interior'),
  discoveryGroup('lines', 'common-points', 'parallel-chords', 'projective-joins'),
  discoveryGroup(
    'harmonic',
    'harmonic-diameter',
    'harmonic-maps',
    'harmonic-sections',
    'desargues',
  ),
  discoveryGroup(
    'angles',
    'rotated-sums',
    'rotation-closure',
    'rotation-rows',
    'reflected-arms',
    'bisector-halves',
  ),
  discoveryGroup(
    'configurations',
    'configuration-library',
    'configuration-library-view',
    'configuration-library-radical-axis',
    'configuration-library-radical-center',
    'patterns',
  ),
  discoveryGroup(
    'incidences',
    'configuration-library-simson',
    'configuration-library-spiral',
    'configuration-library-miquel',
    'configuration-library-tangent-angles',
    'configuration-library-equilateral',
    'miquel-other',
  ),
  discoveryGroup(
    'euler',
    'triangle-library',
    'triangle-library-euler',
    'triangle-library-nine',
    'triangle-library-orthic',
    'triangle-library-excentral',
  ),
  discoveryGroup(
    'tangents',
    'triangle-library-tangents',
    'triangle-library-patterns',
    'triangle-library-symmedians',
  ),
  discoveryGroup(
    'groups',
    'standard-attribution',
    'standard-groups',
    'inspect',
    'resolved-step',
    'translated-incidences',
  ),
];

export const C = 'packages/claims/src';

/**
 * ADR-0057: claims as one shard (6,805 mutants on a0d505b, 6,456 on run-16c) was 73 % done after
 * 98 minutes, cold, twice; a full run took 47 minutes when it had 2,342 (Run 8a). Two file groups
 * (the kinds; the tester) and `claims`, every other file (negated globs, as kernel-h and
 * `discovery`), which keeps the shard's id and cache key.
 */
export const CLAIMS_GROUPS: readonly {
  readonly id: string;
  readonly files: readonly string[];
}[] = [
  {
    id: 'claims-a',
    files: [
      'kinds-angles',
      'kinds-incidence',
      'kinds-curves',
      'kinds-projective',
      'kind',
      'kind-hints',
      'kind-registry',
    ].map((f) => `${C}/${f}.ts`),
  },
  {
    id: 'claims-b',
    files: [
      'verdict',
      'verdict-line',
      'verdict-notes',
      'job',
      'prepare',
      'rungs',
      'decide',
      'screen',
      'analysis',
    ].map((f) => `${C}/${f}.ts`),
  },
  // ADR-0057, the third cold run (d08200e): claims-a took 87 minutes; its second half.
  {
    id: 'claims-c',
    files: [
      'kinds-triangles',
      'kinds-conics',
      'kinds-metric',
      'kinds-lengths',
      'ndg',
      'symmetry',
      'collinear-infinity',
    ].map((f) => `${C}/${f}.ts`),
  },
];
