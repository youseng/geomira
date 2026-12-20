/**
 * The file groups of the claims and discovery mutation shards (scripts/mutation-shards.ts reads
 * them; ADR-0038, ADR-0039, ADR-0057). Each group is one shard; each package's last shard
 * mutates every other file of the package, so a new file is always mutated by some shard.
 */

export const D = 'packages/discovery/src';

function discoveryGroup(name: string, ...files: string[]) {
  return { id: `discovery-${name}`, files: files.map((file) => `${D}/${file}.ts`) };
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
  readonly files: readonly string[];
}[] = [
  discoveryGroup('a', 'closure'),
  discoveryGroup('b', 'candidates'),
  discoveryGroup('c', 'lemmas'),
  discoveryGroup('d', 'closure-merge'),
  discoveryGroup('e', 'derive'),
  // ADR-0057 split the large groups after the cold runs. Keep their original ids.
  discoveryGroup('f', 'scan-rounds', 'solve'),
  discoveryGroup('g', 'rules', 'angle-rules'),
  discoveryGroup('h', 'closure-maps'),
  discoveryGroup('i', 'confirm', 'find-units'),
  discoveryGroup('j', 'closure-view', 'terms', 'uf'),
  discoveryGroup('k', 'scan', 'ticking', 'job'),
  discoveryGroup('l', 'closure-conics', 'closure-projective', 'closure-mid'),
  discoveryGroup('m', 'group'),
  // ADR-0256. Split c, f, g and h and distribute the new discovery files.
  // The final glob still covers find.ts and every file added after these lists.
  discoveryGroup('positions', 'hunt', 'position', 'text'),
  discoveryGroup('branches', 'branch-sites', 'branch-fix'),
  discoveryGroup('angle-closure', 'angles', 'angle-closure'),
  discoveryGroup('angle-lattice', 'angle-maps', 'angle-lattice', 'angle-diameter'),
  discoveryGroup('angle-sources', 'angle-alignment', 'angle-sources', 'supplement'),
  discoveryGroup('ratios', 'ratio-aa', 'ratio-theorems'),
  discoveryGroup('ratio-rows', 'ratio-lattice', 'ratio'),
  discoveryGroup('lattice', 'lattice', 'consequences', 'explain'),
  discoveryGroup('provenance', 'provenance-prefix', 'provenance', 'closure-reasons'),
  discoveryGroup('definition', 'closure-defined', 'closure-data', 'closure-ranges'),
  discoveryGroup('paths', 'closure-witness', 'circle-paths', 'direction-paths'),
  discoveryGroup('inline', 'inline-rules', 'inline-midline', 'inline-knowledge'),
  discoveryGroup('mapping', 'affine'),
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
  discoveryGroup('aux-search', 'auxiliary-search', 'auxiliary-view', 'ninepoint-auxiliary'),
  discoveryGroup('precision', 'precision', 'nearby', 'local-check'),
  discoveryGroup('contacts', 'contact-challenges', 'contact-gap', 'crossing-normal'),
  discoveryGroup('contact-power', 'contact-chord', 'contact-transfer', 'contact-witness'),
  discoveryGroup('secants', 'power-contact', 'secant-contact', 'tangent-bisector'),
  discoveryGroup('radii', 'radius-contact', 'bisector-radii', 'configuration-radii'),
  discoveryGroup('centers', 'recognition', 'recognition-triangles', 'identify', 'solution-points'),
  discoveryGroup('conditions', 'condition-facts', 'right-condition', 'projection-alias'),
  discoveryGroup('ranking', 'rank', 'class-route'),
  discoveryGroup('search', 'priority', 'probe-pool', 'scalar-budget'),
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
