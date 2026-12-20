# ADR-0176 • Angles involving an unmarked center or foot

## Context

An angle with an unmarked vertex or ray is missing from a search over
named triples. Enumerating every auxiliary point in every pair of angles
would be prohibitive. Two local patterns offer a much smaller search.

## Decision

[Propose](../../packages/discovery/src/auxiliary-angles.ts) both angles
as one statement, with all calls written out. Use the common screen,
nearby motions, local confirmation and numerical safeguards. The new
scan consumes bounded pattern, auxiliary and test budgets. Index the
usable definitions once for both angle and length searches.

### Unmarked orthocenter

For a proper triangle ABC with two different known altitude feet, let E
be the foot from B. For a drawn PE with P distinct from the vertices,
try ∡BPE = ∡PHB with H the unmarked orthocenter. Require a proper BPE.
The pattern suggests a possible similarity with opposite orientations.
It does **not** imply the angle equality. This is an ordinary candidate
with no library attribution and no new deduction rule. Either orientation
may fail, even if the current view happens to satisfy the relation.

### Tangent and diameter

Let PQ be a nondegenerate tangent at Q, with P on the line of a diameter
AB. Let D be the end nearer to P and K the perpendicular foot of Q on
AB. Then ∠PQD = ∠DQK. Indeed, with center O we have OQ = OD and OQ
perpendicular to PQ. The right triangle OQP puts K strictly between O
and P, and OK = OQ² / OP is less than OD. The equal base angles of OQD
are therefore complementary to the two angles in the claim.

Require a constructed tangent point, incidence of the source on the
diameter line, and either a diameter circle or a witnessed right angle in
the definition of a circumcircle or arc. Require a new finite foot. A
distance comparison outside the ambiguity band chooses a candidate end.
Only the checked **ordinary** angle equality goes into the configuration
group. Do not infer the branch from equality modulo 180°.

## Consequences

[Tests](../../packages/discovery/test/auxiliary-angles.test.ts) include
32 reflected and unreflected triangles, 32 tangent cases on two kinds
of circle, 20 oblique semicircles, the wrong end, false substitutions,
missing inputs, caps, and a motion taking the foot past a vertex. For
that motion the original equation holds and the moved one fails. The
finder withholds it.

## Alternatives

A full product of triples would starve the structural searches. Using
the unsigned product of two distances as a general inversion rule would
fail across a change in the order of collinear points.
