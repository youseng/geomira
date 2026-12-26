# ADR-0314 · Group Malaysian lessons while preserving each paper’s numbering

## Context

Four competitions share the Malaysia contests filter. The 2025 JOM and
APMO Camp papers both have a P5. A search must distinguish those two
problems and keep both separate from the international APMO. Squad
Selection 2025 P7 asks for a compass construction and must remain a
statement with only the supplied points.

## Decision

Pair 30 of the 31 archived problems with independent teaching files.
Use the paper identifier as in [ADR-0309](0309-contest-lessons.md).
Keep the 2025 P7 exception out of the lesson index. Its original paper
remains accessible. The withdrawn 2022 TST P3 and unpublished 2026
Squad paper have no entries in either index.

Use one set of lesson series for the selector, typed searches and direct
links. A lesson in the Malaysia group belongs to exactly one of four
papers. When narrowing a Malaysia search to one of those papers,
retain the search and a valid year and problem. A query for another
contest still changes series. A lesson lookup never opens a paper in
place of a missing lesson.

## Consequences

[Coach notes](../malaysia-lesson-notes.md) cover the cases where the
printed statements need particular care. The original Write-ups stay
unchanged. A separate diagram is available during the SST 2025 P2
walkthrough so students can compare the two ordinary angles.

The frozen tests in `apps/web/test/contest-lessons.test.ts` and
`apps/web/test/regional-lessons.test.ts` previously expected empty
search results for these competitions. Check the concrete identifiers
for the newly available years and retain negative checks for earlier
years, a withdrawn question and the statement-only compass problem.
Independent tests exercise the series, switches, positions and lesson
controls on desktop and phone.

## Alternatives

A single four-paper list with no event selector leaves two P5s in
the same position. Maintaining different lists for links, typed
searches and the selector would make it easier for a working link
to open with the wrong series selected.
