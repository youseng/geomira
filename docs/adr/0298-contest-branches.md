# ADR-0298 Preserve the order of contest intersections

## Context

Lower A from (−1.15, 6.5) to (−1.15, 5.4) in ISL 2013 G2. Y swaps roots
on the perpendicular bisector of AB. At height 5, X has switched too. M and
N are fixed points on the respective lines for that position of A. Crossing
the midpoint of a chord reverses the ordering of its endpoints by distance.

## Decision

In ISL 2013 G2 select each root by proximity to T. T already lies on both
circles, travels with the arc BC and distinguishes the desired ends of the
two secants. Leave the original goal and its numerical checks intact.

For the other archive entries, use the order or the explicit side in the
statement whenever it distinguishes the roots. For arbitrary labels on two
unordered points use a structural sign and obtain a partner with `other`.
When a selected point leaves a segment or an arc let that branch become
undefined. Use a bounded parallel segment in ISL 2006 G2 to prevent C from
passing through D and reversing the trapezoid.

## Alternatives

Remembering a previous position would make the answer depend on how the
document was opened. A blanket replacement of `near` would lose actual
hypotheses. For instance IMO 2017 P4 and ISL 2017 G2 explicitly ask for the
point closest to R.

## Consequences

`apps/web/test/shortlist-2013-drag.test.ts` checks both bisectors, both
circles, the branch sides, the two lines through K and KA = KT after
deserialization and a drag. A collinear base triangle remains undefined.
The archive audit and additional drag tests record the other choices.
Copies already saved on a user's device keep their authored constructions.

## Wider drag audit

The scan started at every available drag handle in the 102 catalogue
entries with distance preferences. It recorded the positions on each side
of a rapid displacement. The same checks after the edits used the original
181 target names even if a selector had changed.

- In IMO 2002 P2, moving A across B swapped E and F. In USA TSTST 2018 P5,
  moving C across B exchanged P and Q. Both pairs have arbitrary labels, so
  use the order on the perpendicular bisector. The triangle itself can
  still become degenerate.
- In IGO 2024 Intermediate P3, D reaches A, collapsing the line AD. In
  Iran TST 2016 P7, a tie occurs when A is a right angle or B reaches C.
  The problem requires an acute triangle. These transitions do not support
  imposing a fixed sign on valid reflected copies.
- A name can also move rapidly because an earlier intersection goes to
  infinity or because a ray or arc loses a candidate. The tests cover
  representative crossings. Sampling cannot establish every drag path.
