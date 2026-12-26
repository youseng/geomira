# ADR-0313 · Choose an IGO lesson by paper, year and number

## Context

[ADR-0310](0310-more-lesson-series.md) paired the Advanced paper with its
teaching file. The archive also holds 40 Elementary and 51 Intermediate
problems. The three papers can all have a problem with the same number.
Filtering a lesson by year and number alone can therefore open an unrelated
problem. The original 2019 E2, I2 and A2 make a useful regression case.

## Decision

- Give every archived IGO problem a separate teaching file. Preserve the
  original Write-up verbatim. Keep the paper code, including its letter,
  in the lesson file name, association and direct link.
- Use the same hierarchy as the contest archive. `lesson-igo` lists all
  three levels. `lesson-igo-e`, `lesson-igo-i` and `lesson-igo-a` select
  Elementary, Intermediate and Advanced respectively. Existing individual
  problem and lesson URLs keep their meanings. The former group link now
  includes the two additional papers.
- A query with a level picks that level. Without a level, `IGO 2019 P2`
  offers all three choices. Preserve the historical Free, Open and Medium
  names. Changing the level clears a conflicting paper code.
- In **All examples** a topic such as Isfahan can hit the same statement
  twice. When both copies match, list the paper once. Keep titles specific
  to the guided lesson discoverable, and return the teaching copy for
  **Lessons** or an explicit lesson search.
- Keep exceptional configurations in the private notes and a linked
  coaching guide. The archive still contains only the original exercise.

## Consequences

The 57 Advanced lessons are still tested against exactly the same 57
papers in `apps/web/test/regional-lessons.test.ts`. That selection now
has an explicit Advanced suffix. The old assertions that E1 and I1 had
no companion would prohibit the new lessons. Replace them with exact
lesson and series checks. In `apps/web/e2e/regional-walkthroughs.spec.ts`,
retain the negative check with 2018 E1, which is outside the archive.
Keep the original Advanced round trip, statement and projection checks.
New tests cover all individual links and switches between three P2s
in the same year on desktop and phone.

## Alternatives

Putting all three P2s under the same year and number without a class
filter makes a direct link depend on sort order. An additional selector
would squeeze the phone controls. The existing series menu already has
space for the three classes.
