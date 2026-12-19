# ADR-0140 • Find a hidden entry by its objects

## Context

On a large figure [the complete list](0110-confirming-and-ranking-discovery.md) can span hundreds of pages. Solvers often know the points or lines they want to investigate. They should be able to reach an entry with that information while keeping the initial results short.

## Decision

If there are more than six hidden entries in all, offer **Filter hidden entries** in tier 5. Match all requested object names, case sensitively, and an optional relation family. Scan the original consequences, including those in closed standard groups, then the complete construction list. Keep the original owner and index for each match. This query examines only the objects and relation kinds already stored in this run. It accepts no claim syntax.

Use the same six-entry pages, local checks, evidence, derivations, highlights and undoable claim edit as [ordinary inspection](0114-discovery-results.md). Expose no statement before its own check. Closing the list, changing a filter or switching pages abandons unfinished work. A new search or an edit that invalidates the run cancels it even if the edit is immediately undone. Do not dispatch any additional job to the worker.

## Consequences

This permits direct inspection of a short consequence, including one beyond the old preview. It has no effect on retrieval, ranking or any caps. A missing or rejected result cannot be recovered by entering a new expression. [Unit tests](../../apps/web/test/discovery-filter.test.ts) exercise names, addresses, rejection, checks and undo. The [browser checks](../../apps/web/e2e/discovery-interface.spec.ts) use only the keyboard and observe the statement and evidence together.

## Alternatives

Searching printed statements would require materializing every entry, including statements whose checks fail. Filtering by the first displayed page would silently miss most matches on large drawings.
