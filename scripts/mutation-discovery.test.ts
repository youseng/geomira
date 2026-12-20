/**
 * ADR-0035: packages/discovery has its own mutation config and nightly shard, and the gate
 * holds it to 75 %, as claims.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import * as ts from 'typescript';
import { describe, expect, it } from 'vitest';
import { fileOf, inScope, matchesGlob, OPEN_END, SHARDS, type Shard } from './mutation-shards';
import { threshold } from './mutation-summary';

const ROOT = join(import.meta.dirname, '..');
const D = 'packages/discovery/src';

// ADR-0256. Keep the previous ids and the order of every new group explicit.
const ADDITIONAL_SHARDS = [
  'discovery-positions',
  'discovery-branches',
  'discovery-angle-closure',
  'discovery-angle-lattice',
  'discovery-angle-sources',
  'discovery-ratios',
  'discovery-ratio-rows',
  'discovery-lattice',
  'discovery-provenance',
  'discovery-definition',
  'discovery-paths',
  'discovery-inline',
  'discovery-mapping',
  'discovery-symmetries',
  'discovery-auxiliary',
  'discovery-aux-circles',
  'discovery-aux-search',
  'discovery-precision',
  'discovery-contacts',
  'discovery-contact-power',
  'discovery-secants',
  'discovery-radii',
  'discovery-centers',
  'discovery-conditions',
  'discovery-ranking',
  'discovery-search',
  'discovery-motion',
  'discovery-lines',
  'discovery-harmonic',
  'discovery-angles',
  'discovery-configurations',
  'discovery-incidences',
  'discovery-euler',
  'discovery-tangents',
  'discovery-groups',
];

/** Files selected by a Stryker `mutate` list (positive globs, then `!` exclusions). */
function selected(patterns: readonly string[], universe: readonly string[]): string[] {
  const plus = patterns.filter((p) => !p.startsWith('!')).map(fileOf);
  const minus = patterns.filter((p) => p.startsWith('!')).map((p) => p.slice(1));
  return universe.filter(
    (f) => plus.some((p) => matchesGlob(p, f)) && !minus.some((p) => matchesGlob(p, f)),
  );
}

// ADR-0271. Pin every subdivision independently of the production grouping.
const PARTS: Readonly<Record<string, number>> = {
  'discovery-b': 3,
  'discovery-d': 4,
  'discovery-e': 2,
  'discovery-i': 4,
  'discovery-j': 4,
  'discovery-l': 5,
  'discovery-angle-lattice': 4,
  'discovery-angle-sources': 4,
  'discovery-ratios': 4,
  'discovery-provenance': 4,
  'discovery-paths': 4,
  'discovery-mapping': 4,
  'discovery-aux-search': 6,
  'discovery-m': 4,
  'discovery-angle-closure': 4,
  'discovery-ratio-rows': 4,
  'discovery-lattice': 6,
  'discovery-search': 6,
  'discovery-radii': 3,
  'discovery-precision': 4,
};

function filesWithRanges(shards: readonly Shard[]) {
  const ranges = new Map<string, { id: string; start: number; end: number }[]>();
  for (const shard of shards) {
    for (const m of shard.mutate) {
      const span = /:(\d+)-(\d+)$/u.exec(m);
      if (!span) continue;
      const key = fileOf(m);
      const parts = ranges.get(key) ?? [];
      parts.push({ id: shard.id, start: Number(span[1]), end: Number(span[2]) });
      ranges.set(key, parts);
    }
  }
  return ranges;
}

// A Stryker mutation has to fit wholly within a single range. Keep each
// top-level function and each class member intact, including its body.
function checkCutPositions(file: string, cuts: ReadonlySet<number>): void {
  const text = readFileSync(join(ROOT, file), 'utf8');
  const source = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true);
  const line = (pos: number) => source.getLineAndCharacterOfPosition(pos).line + 1;
  const blocks: ts.Node[] = [];
  const ends = new Set<number>();
  for (const node of source.statements) {
    ends.add(line(node.getEnd()));
    if (ts.isClassDeclaration(node)) {
      blocks.push(...node.members);
      for (const member of node.members) ends.add(line(member.getEnd()));
    } else blocks.push(node);
  }
  const spans = blocks.map((node) => ({
    first: line(node.getStart(source)),
    last: line(node.getEnd()),
  }));
  for (const cut of cuts) {
    const label = file + ':' + String(cut);
    expect(ends.has(cut), label).toBe(true);
    expect(
      spans.some((s) => s.first <= cut && s.last > cut),
      label,
    ).toBe(false);
  }
}

describe('the discovery mutation gate', () => {
  const shards = SHARDS.filter((s) => s.pkg === 'discovery');

  it('keeps all 49 original ids, their exact partitions and a 75 % gate', () => {
    const original = [
      'discovery-a',
      'discovery-b',
      'discovery-c',
      'discovery-d',
      'discovery-e',
      'discovery-f',
      'discovery-g',
      'discovery-h',
      'discovery-i',
      'discovery-j',
      'discovery-k',
      'discovery-l',
      'discovery-m',
      ...ADDITIONAL_SHARDS,
      'discovery',
    ];
    expect(original).toHaveLength(49);
    for (const id of Object.keys(PARTS)) expect(original).toContain(id);
    const expected = original.flatMap((id) =>
      Array.from({ length: PARTS[id] ?? 1 }, (_, i) =>
        i === 0 ? [id, ''] : [id + String(i + 1), id],
      ),
    );
    expect(shards.map((s) => [s.id, s.parent])).toEqual(expected);
    const first = (name: string) => shards.find((s) => s.id === name)?.mutate.map(fileOf);
    expect(first('discovery-a')).toContain(`${D}/closure.ts`);
    expect(first('discovery-b')).toContain(`${D}/candidates.ts`);
    expect(first('discovery-c')).toContain(`${D}/lemmas.ts`);
    expect(shards[shards.length - 1]?.mutate.slice(0, 2)).toEqual([
      `${D}/**/*.ts`,
      `!${D}/index.ts`,
    ]);
    expect(threshold('discovery')).toBe(75);
  });

  it('the new discovery families have dedicated jobs and new files still enter the last shard', () => {
    const owners = (name: string) =>
      shards.filter((s) => inScope(s, `${D}/${name}.ts`, 1, 1)).map((s) => s.id);
    expect(owners('affine')).toEqual(['discovery-mapping']);
    expect(owners('triangle-library-nine')).toEqual(['discovery-euler']);
    expect(owners('ratio-aa')).toEqual(['discovery-ratios']);
    expect(owners('hunt')).toEqual(['discovery-positions']);
    expect(owners('precision')).toEqual(['discovery-precision']);
    expect(owners('find')).toEqual(['discovery']);
    expect(owners('an-unlisted-file')).toEqual(['discovery']);
    expect(owners('index')).toEqual([]);
  });

  it("the shards partition stryker.discovery.json's files, each line in exactly one", () => {
    const universe = readdirSync(join(ROOT, D)).map((f) => `${D}/${f}`);
    const config = JSON.parse(readFileSync(join(ROOT, 'stryker.discovery.json'), 'utf8')) as {
      mutate: string[];
    };
    const all = selected(config.mutate, universe);
    expect(all.length).toBeGreaterThan(15);
    const owners = new Map<string, string[]>();
    for (const s of shards) {
      const own = selected(s.mutate, universe);
      expect(own.length, s.id).toBeGreaterThan(0);
      for (const f of own) owners.set(f, [...(owners.get(f) ?? []), s.id]);
    }
    expect([...owners.keys()].sort()).toEqual([...all].sort());
    const ranges = filesWithRanges(shards);
    const covering = (file: string, first: number, last: number) =>
      shards.filter((s) => inScope(s, file, first, last)).map((s) => s.id);
    for (const [file, ids] of owners) {
      const parts = ranges.get(file);
      if (!parts) {
        expect(ids, file).toHaveLength(1);
        expect(covering(file, 1, OPEN_END), file).toEqual(ids);
        continue;
      }
      expect(
        parts.map((p) => p.id),
        file,
      ).toEqual(ids);
      let next = 1;
      for (const { id, start, end } of parts) {
        expect(start, file).toBe(next);
        expect(end, file).toBeGreaterThanOrEqual(start);
        expect(covering(file, start, end), file).toEqual([id]);
        next = end + 1;
      }
      expect(next, file).toBe(OPEN_END + 1);
    }
  });

  it('makes cuts only between declarations or class members', () => {
    const ranges = filesWithRanges(shards);
    expect(ranges.size).toBeGreaterThan(0);
    for (const [file, parts] of ranges) {
      const cuts = new Set(parts.map((s) => s.end));
      cuts.delete(OPEN_END);
      expect(cuts.size, file).toBeGreaterThan(0);
      checkCutPositions(file, cuts);
    }
  });

  it('a new file of the package is mutated by the last shard', () => {
    const last = shards[shards.length - 1];
    if (last === undefined) throw new Error('no discovery shard');
    expect(inScope(last, `${D}/new-file.ts`, 1, 1)).toBe(true);
    expect(inScope(last, `${D}/index.ts`, 1, 1)).toBe(false);
  });

  it('the config mutates the package source with its own tests', () => {
    const config = JSON.parse(readFileSync(join(ROOT, 'stryker.discovery.json'), 'utf8')) as {
      mutate: string[];
      vitest: { configFile: string };
      tsconfigFile: string;
    };
    expect(config.mutate).toEqual([
      'packages/discovery/src/**/*.ts',
      '!packages/discovery/src/index.ts',
    ]);
    expect(config.vitest.configFile).toBe('vitest.discovery.config.ts');
    expect(config.tsconfigFile).toBe('packages/discovery/tsconfig.json');
    expect(readFileSync(join(ROOT, 'vitest.discovery.config.ts'), 'utf8')).toContain(
      "include: ['packages/discovery/test/**/*.test.ts']",
    );
  });
});
