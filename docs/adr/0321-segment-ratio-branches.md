# ADR-0321 Keep a segment ratio point on its internal division

## Example

Construct A = (−1, 6), B = (−5, 0), C = (5, 0). Choose all solutions of BQ / QC = AB / AC on segment BC. Draw AQ, drop perpendiculars from Q to AB and AC and compare their lengths. Moving A to (1, 6) used to turn Q into an undefined point and produce Q₂ instead. At x = 0 even the checks could fail when they gently moved the apex to either side.

## Decision

In the default all-solutions construction on the segment joining the two distance foci, associate the primary name with the unique internal solution. Handle the segment in either direction, whether named or inline, for both the quotient and the product spelling. Keep using the kernel's existing root calculation, filtering and bounds tests. An empty set is still empty.

For k positive the coordinate along the segment from the first focus to the second is k / (1 + k). The external division has coordinate k / (k − 1). Its passage through infinity reverses the order of the roots when k crosses one, even though the internal division moves continuously. At one, the perpendicular bisector meets the segment at the midpoint. At zero the endpoint must still satisfy the original condition.

Apply this interpretation to the stored primary and secondary roles in floating-point and exact evaluation. This gives earlier drawings the same behaviour without a file migration. Keep the original geometric keys for rays, full lines, other segments and explicit selectors. A single surviving root after arbitrary clipping does not justify changing the name of a branch (ADR-0087).

## Checks

`packages/editor/test/segment-ratio-branch.test.ts` starts on either side of symmetry and at symmetry. It checks the dependent segment, both feet, angle and ratio claims, an Undo and a save/open cycle. Reversed and named segment tests require exact rational agreement. Control cases keep both external and internal solutions where available and retain the sign of a user-selected root.
