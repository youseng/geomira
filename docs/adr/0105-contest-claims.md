# ADR-0105 Check the stated goal in a contest diagram

## Context

[ADR-0098](0098-imo-examples-and-object-claims.md) and [ADR-0103](0103-shortlist-examples.md) kept pre-entered claims out of contest figures. The maintainer now wants the conclusion available as a live claim where the language can express it, with the problem alone in Write-up.

## Decision

Store ordinary `claim` lines in the editable files. Use the same current-figure results and drawing marks as for a student's own claim. Keep the result out of the file. The [source index](../examples-source.md#claims-in-the-examples) records which diagrams have no claim and why. Leave out answers, intermediate lemmas and guesses about unnamed points. A question can have a checkable assertion alongside a request to find a value. For example, 2006 G7 checks similarity and leaves the ratio to the student.

Use direct equivalents of the stated relation where needed. The height and base products in 2007 G1 compare two areas. The incenter in 2010 G5 supplies half an ordinary angle. The four internal bisectors in 2022 G8 check for an incircle in the convex quadrilateral. These expressions stay inside the claim. In 2023 G8 and IMO 2023 P6, both intersections must lie on the third circle and be distinct. A single five-point concyclicity claim rejects a repeated point.

Support a fixed ordinary angle such as `claim ∠XIY = 120°`. Store it as the existing sum of the angle with itself and double the target exactly. The sum evaluator distinguishes 0° from 360° and checks the rays for degeneracy. A directed angle modulo 180° would lose the endpoint distinction and could change on reflection. The printer halves the target of a repeated sum only when both angle spellings match and no custom target spelling would be lost. The scene draws its arc once. This introduces no new claim kind or tolerance.

Keep the numerical placement commands. Exact rational coordinates preserve the defining equalities in 2007 G3, 2009 G2 and 2014 G6. The first two use nearby configurations. For 2014 G6 the fractions recover the positions that were rounded to decimals. Tests check both the hypotheses and the conclusions over the rationals. After dragging and snapping again the coordinates can be approximate.

## Consequences and alternatives

A live result describes the current diagram. It can change when the student edits a definition, switches a branch or moves a point off a condition. Embedding a verdict in Write-up would leave a stale answer after an edit. A blanket test that the claims list is empty would reject the requested feature. The diagnostics test now checks the invalid comparison `∠ABC = AB` in place of `∠ABC = 3`, which is valid under this grammar. The catalogue tests now check the reviewed list of goals per problem, including empty lists, before and after saving. Browser tests cover a changed verdict, undo, switching to another example and offline use.
