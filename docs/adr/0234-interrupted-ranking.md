# ADR-0234 • Distinguish interrupted ranking from an unexplained relation

## Context

A search on a 390 × 664 screen reached the time limit with 17 confirmed relations. Every card then said “Unexplained”. Many construction consequences can fit this description when the comparison with earlier findings never ran.

## Decision

If [ranking](../../packages/discovery/src/rank.ts) stops while seeking a derivation and there is no complete witness, mark that finding with `rankingIncomplete`. Show consecutive such findings in an expandable **Ranking incomplete** group with the count. Explain that some may be routine. Retain each full claim, check and edit. Preserve the indices for consequences, the order of the cards and the classifications reached before the interruption.

The mark applies only to confirmed findings. It cannot authorize hiding a fact as a short consequence, confer a configuration tag or discard a complete witness. A stop during listing leaves the ranking intact. There is no new worker message, timer, stored data or work after a stop. Full runs including the benchmark never set the mark.

## Consequences

A [stopped ranker](../../packages/discovery/test/rank-stop.test.ts) returns the checked relation on the same generator step. [Card tests](../../apps/web/test/discovery-interrupted.test.tsx) exercise an interrupted comparison alongside an earlier finding, the contents of the expanded card and a later stop with complete comparisons. The older stop checks and the 150-object page budget continue to apply.

## Alternatives

A new comparison after the stop would risk blocking the page. Folding all results of any stopped run would also obscure findings whose comparisons had already finished.
