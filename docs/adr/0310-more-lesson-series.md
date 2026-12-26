# ADR-0310 Lesson series and contest identifiers

## Context

Three IGO papers can have a problem 1 in the same year. The Advanced
paper is also called Free or Open. Two different US team selection
rounds have similar names. A coach must get the same statement when
moving from a lesson back to the problem, including on a phone.

## Decision

Keep the [problem and guided lesson](0309-contest-lessons.md) in
separate files. Use the complete existing paper id to pair them.
The teaching set takes the Advanced paper from IGO and the plane
geometry entries from APMO, RMM, EGMO, Balkan MO, JBMO, USAMO,
USA TST and USA TSTST. The source archive stays independent.

- In IGO subcollections, use the level letter in the number filter.
  For example, A1, I1 and E1 lead to different problems. Only the
  Advanced series has guided lessons. A request for E1 in Lessons
  therefore yields no result.
- Give a lesson the search aliases of its paper, including the
  alternative names for competitions. Never add a speaker note to
  the search index. Keep the series menu in the archive's order,
  so another edition cannot move the menu items.
- Preserve the original question even if a proof needs a qualification.
  Give the class a chance to test the missing assumption. Include
  [reproducible checks](../regional-lesson-notes.md) separately from
  the problem so the first preview does not reveal an answer.

## Consequences

A single level of IGO fits the existing year and number filters. If
another level gets walkthroughs, split the teaching series by level
before adding those files. Direct links and the round-trip tests must
still select exactly one file.

The original mobile lesson test now selects the exact accessible name
“Miquel point Lesson”. A substring would also match USA TSTST 2019 P5.
Both titles should stay discoverable. The test still starts with the full
list and checks the touch targets, presentation and editable copy.

The additional teaching files increase the offline download. The files
use the same portable format as the editor, remain available without a
network and can be edited or presented locally. No migration, dependency
or change to the public projection format is required.
