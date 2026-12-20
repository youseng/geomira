# ADR-0226 • Transfer of tangency

## Context

Two tangent circles with marked points on each can hide a second pair of tangent circles. The point of contact of the second pair need not be marked. Searching only existing circle pairs cannot suggest that point.

## Decision

Let the distinct full circles (ADP) and (BCP) be tangent at P. Require five distinct finite marks, both centers, their separation, a recorded common point and its incidence on the line of centers. Suppose (ABP) and (CDP) are proper and have a second intersection Q distinct from all five marks. Then the two proper distinct circles (ADQ) and (BCQ) are tangent at Q.

Write d(XY) for the direction of XY modulo 180°. By the tangent–chord theorem the tangent to (XYT) at T has direction d(TX) + d(TY) − d(XY). The difference between the tangent directions of (ADT) and (BCT) at T is

    [d(TA) − d(TB)] + [d(TD) − d(TC)] − d(AD) + d(BC).

The first bracket agrees at P and Q by the circle (ABP), the second by (CDP). The difference is zero at P, hence at Q. The distinctness of the two circles excludes coincidence. No assumption of convexity, arc order or external contact is needed.

## Consequences

[Search](../../packages/discovery/src/contact-transfer.ts) both pairings of marks, keeping only unmarked Q. Require defined, separate output circles and apply the usual screens and local confirmation to the full nested expression. The two checks share the configuration fold. Failed attempts, candidate and result counts use the existing visible limits.

[Tests](../../packages/discovery/test/contact-transfer.test.ts) cover exact rational decisions and local perturbations, both kinds of contact, mirrors, both pairings, missing center-line incidence, repeated marks, a collapsed crossing circle, a previously named Q and the pattern limit.

## Alternatives

Inferring tangency from the common point alone fails on intersecting circles. Searching arbitrary groups of five points would also obscure the two original circles that explain this result.
