# ADR-0098 IMO examples and current claim results

## Context

The requested collection covers IMO geometry from 2015 through 2026. A student should be able to open a problem offline, work from the statement and check their own observations. A result that disappears after three seconds is easy to miss while dragging.

## Decision

The [source index](../examples-source.md) records the requested contests, original English papers and individual files. Each example is an ordinary editable `.geo` document. Its write-up restates the complete question. It contains no solution, pre-entered claim or script that computes a requested answer. Games and point sets have their own group. The standard example recovery rules apply. Only an explicit click on a catalogue link opens the corresponding paper. Arbitrary Markdown links remain inactive.

Extend [ADR-0093](0093-visible-claim-annotations.md) with a **Claims** section in **Objects**. Keep the timed notices and drawing marks. Both views use one current-figure evaluation. A pending evaluation shows **Checking…** in the list, and only a result for the current document may replace it. Reopening a saved claim populates the list quietly. No verdicts are stored in the file.

## Consequences and alternatives

A static picture would lose dependencies and make experimentation difficult. The two numerical placements are labelled in Text with the commands to run after a change. A separate results tab would duplicate navigation and could be confused with the internal multi-figure tests. The public list reports only the current configuration.
