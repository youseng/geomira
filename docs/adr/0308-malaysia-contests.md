# ADR-0308 Malaysia contests

## Context

The four Malaysian series use similar names, and multiple papers use the same year and problem number. APMO and the camp that selects Malaysia’s participants are distinct competitions. A construction puzzle can lose its purpose if the diagram supplies a point students are asked to find.

## Decision

Use **Malaysia contests** for the union and give each paper its own collection and stable ID. The four codes are `mytst`, `msst`, `jom` and `mapmo`. The header keeps the full accessible title and contracts long competition names at narrow widths. Bare IMO and APMO searches still refer to the international competitions. Explicit names and codes change the active catalogue filter. The source of each linked statement is the bundled file.

Keep the problem text in Write-up. Attribution, date, restrictions and navigation stay outside that text. For a construction request supply only the givens. In particular 2025 MSST P7 starts with A and G. There are no additional layers, auxiliary objects, answers, notes or views. The [sources and selections](../examples-source.md#malaysia-contests) distinguish the published competition papers, the withdrawn position, date conventions and exclusions.

## Alternatives and consequences

A single undifferentiated paper makes filtering by position ambiguous. Treating the camp as APMO changes existing searches and links. Keeping a family and four separately addressable collections preserves both workflows. The app, offline builds and documentation share the same 31 entries.

Each contest position has direct geometry checks. The archive and label tests now run on the four series as well, including save and reopen at five layout sizes. The index tests enumerate the positions independently. Browser tests open each filter, inspect linked typeset statements and check the compass file. Existing totals are retained by cohort. The tests in `public-manual-catalogue.test.ts` keep the earlier 679 entries and count the added 31. The test in `shortlist.spec.ts` keeps its earlier collection checks and counts the new entries separately. The imports and archive list in `regional-labels.test.ts` expand the same checks without changing distances or layout tolerances.
