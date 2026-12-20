# Discovery and published solution steps

This separate review answers two questions from the maintainer. Can a solver find a relation used **on the way** to the result? How often do the first two tiers still contain elementary or standard observations? The [original retrieval benchmark](discovery-metrics.md), its partitions, denominators and audit remain unchanged.

## Scope and sources

Check every bundled geometry drawing. There are 152 Shortlist files (2006–2025) and 17 IMO files (2015–2026). Include files without a saved claim. Report the 76 recent Shortlist files (2016–2025), the earlier Shortlist files and the IMO files separately. The IMO and Shortlist views of a problem count as separate drawings. Some have different point names or constructions. The [source index](../examples-source.md) lists the four excluded combinatorial problems.

For each drawing, an independent reader selects one specific intermediate relation used in a published solution, with the problem code, solution and physical PDF page. Prefer a meaningful step involving named objects, then a relation with an expressible auxiliary construction. Avoid givens, immediate definitions and restatements of the goal. A selected step is useful on a particular route. Other routes may not need it. Give a reason if there is no suitable claim. Selection is blind to discovery results. Freeze the readings before scoring them. Never select a replacement on account of a miss.

The [official volumes](../examples-source.md) were consulted via these [archived copies](https://github.com/Tensored-Flow/ISLGrind/tree/1a9b7d075b9988340b3d2e44ce4414ab3b036614/IMO_Shortlists). The references are to the geometry solutions, using the point labels of the bundled drawing. Cite any independently published source separately. Do not add a statement, hint or solution to a shipped file.

## Measurement

1. Run the frozen finder protocol on the **original** construction and assumptions with no goals. Audit every displayed link independently, with the same 50 successful samples per link, including files with no stored claim.
2. Read the selection separately. Parse the additional expression in the original figure's namespace. Check its current value and screen for a duplicate of a saved claim. Record the reason for a missing expression, an unsearched kind, arity or literal, an inexact placement or an unstable relation. Testing a reference on fresh nearby drawings is a diagnostic about the construction. Only a failed check of an actual reported result is a false finding.
3. Use the original structural matcher, including displayed classes and maximal groups. Report visible hits, hits within a standard fold, hidden-only matches and misses. Use every selected expression of searched kind, arity and literals as the denominator, even for placements that cannot be confirmed. Also show how many selections have no searched expression. Give no credit for another fact that could imply the selected one. The original benchmark still measures the stated claims.
4. For the additional noise review, give independent simulated reviewers the source drawings and the statements of **all** tier 1 and 2 units, including the links of a displayed class. Do not expose reference selections, scores or derivations. Classify direct restatements of definitions, givens and immediate consequences as trivial. A familiar theorem or routine configuration is standard. A substantive new relation is useful. A step judged central to a solution is key. Call out trivial links inside an otherwise useful class. Preserve every flagged observation and its location. The separate, seeded, 20-figure panel still rates its original top ten across all visible tiers.

No part of the product reads the review data. Interpretations from the hold-out partition are for reporting. Changes to search and ranking are developed and tested on synthetic and development figures.

### Reading a miss

The saved goals get the same diagnostic, separately, to help distinguish retrieval failures from coincidences that disappear under motion. Use stream zero of the benchmark audit for each reference, including each saved goal. This pairs the probes where the dependencies agree. The displayed links keep their original independent streams starting at one. Neither a coincidence nor an undefined placement changes the benchmark denominator. A finite sample can miss a rare change of branch.

Run `pnpm discovery:review --out development.md` or at a checkpoint `pnpm discovery:review --all --out docs/benchmarks/discovery-solutions.md --panel review.json`. The panel file is temporary and contains the drawing text and the top two tiers in display order, with no scores.

### Additional numerical check

After the ordinary audit accepts a drawing, run the interval calculation of [ADR-0124](../adr/0124-interval-screen.md) on the **same** drawing. Count the current drawing and each of 50 successful samples separately per displayed link. An equation excluding zero, impossible order or definite degeneracy is a conflict. Report it on the corresponding row and fail the review. Also count unavailable arithmetic and undefined constructions separately, without giving either positive weight. This observer receives no rejected draws, controls no draws or verdicts, and cannot affect retrieval. It uses the same arithmetic as the extra screen, on independently chosen samples. The original audit still runs in full.
