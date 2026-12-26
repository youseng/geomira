# ADR-0291 • Earlier IMO papers

## Context

The maintainer requested the original main-paper Euclidean geometry archive back to the first IMO
in 1959. Main-paper records began at 2015. The competition did not take place in 1980. Early
papers can have seven problems, and a PDF page need not correspond to a competition day.

## Decision

Keep one IMO collection ordered by year and position. Use the official English papers indexed in
[the catalogue](../examples-source.md). Compare transcriptions with the papers, preserving their
conditions and requests. Exclude solid and combinatorial geometry. For a construction problem the
diagram gives the inputs. A problem about an arbitrary polygon or an unbounded family can show an
explicit representative. State that choice with the construction.

Keep all 17 original 2015–2026 positions, links, drawings and claim tests.
Put the existing captions into their portable files, as for the earlier positions. Keep
instructions about numerical placement in Text. Ensure the dots remain distinguishable at
phone and desktop scale even after Fit includes all supporting circles. For 2023 P6 and
the same configuration at ISL 2023 G8 this changes the initial position of B₁ along its
median. The 480° sum and scalene condition still hold. The maintainer asked
for the questions as printed. This supersedes the restatement choice in ADR-0098. The English
papers for all 17 say “Prove that”. In `imo-examples.test.ts`, require that exact instruction
and check distinguishing wording from the paper. The earlier “Show that” assertion described
the editor's paraphrases. Check the earlier statements and diagrams against their own
inventory. Use the same independent coordinate
and portable-file tests as [the other competitions](0290-regional-contests.md). Date, problem
number, paper link and search caption follow the same conventions as the later papers.

For the browser counts in `imo-examples.spec.ts` and `shortlist.spec.ts`, check the original
positions separately, the 87 earlier positions and the combined totals. Preserve the existing
selection and recovery checks. Read any instructions from the opening comment block after the
caption. Keep these separate from the statement and from intermediate notes inside the construction.

## Consequences and alternatives

No network access is needed to work with the earlier papers. This adds to the size of both
builds. A separate list of historical links would require a connection and would lose the
geometry. Reusing the newer constraints on wording would force changes to the questions.
