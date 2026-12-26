# ADR-0309 Guided lessons beside contest problems

## Context

A contestant opening a paper needs the original statement and its
diagram. A coach needs a sequence of questions and a way to reveal
auxiliary constructions. A student may want to try a problem alone
before asking for the first hint. Opening a second copy with a proof
already drawn would take away that choice.

## Decision

Keep each contest file as the source of its statement, year and number.
A second, independently editable file in `examples/walkthroughs` uses
`walk-` followed by the same ID. Each file carries its own copy of
the statement for offline use. Pair it by ID and compare the text in
tests. A problem that appears on both papers can share a teaching
approach. It retains each paper's notation and statement.

Use the existing saved views and Present. Start with a question about
the givens. Give the learner a reason to choose an auxiliary point,
identity or earlier goal. Let each reveal supply feedback on the last
question. The private notes explain the argument, branch choices and
checks for the coach. The last step gives the class a chance to recover
the argument or apply it in a different case. Keep these notes out of
search and the projected board. Hide auxiliary claim marks from the
teaching preview by drawing the first public scene.

A bare contest code in the problem chooser opens the paper. Keep
**Guided lesson** and **Problem** as a reversible switch inside the
preview. The **Lessons** collection has a series selector. Keep the six
introductory lessons together under **Foundations**. Index the contest
lessons by year, problem number and subject, latest year first. A code
entered under Lessons stays there even if its walkthrough is absent.
The link `#examples/walk-imo-2022-p4` names a teaching copy and
`#examples/imo-2022-p4` names the paper. Neither replaces the working
drawing on navigation.

**Present** starts a temporary session on the first step. **Open
example** loads the editable lesson, including its notes and checks.
A teacher sharing a lesson file is sharing the answers as well. To set
an exercise, use the problem link.

## Alternatives and consequences

Separate files cost some download size. They keep the paper independent
of the choice of approach and allow a lesson to swap a numerical seed
for an exact construction. The existing file format, offline application
and projector boundary all continue to work. Generated proof text or a
fixed set of generic hints would do little to explain the choice of a
particular construction.

The frozen tests in `apps/web/test/present-example-browser.test.ts` and
`regional-index.test.ts` check the original six lessons within the
expanded collection. In `apps/web/e2e`, `present-lessons-cross.spec.ts`
and `documentation-pages-smoke.spec.ts` select Foundations before checking
the original materials. `shortlist.spec.ts` still counts the 725 prior
entries and distinguishes the new teaching files. Additional tests
exercise the pairing, all views, serialization, live claims, privacy
and a return to an unsaved drawing.
