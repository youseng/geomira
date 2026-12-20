# ADR-0115 • Unnamed lines, midpoints and meets in discovery

## Context

Solvers often draw segments, or just mark the relevant points. Requiring separate object names for every supporting line, intersection and midpoint leaves many relations out of reach. The same line can also have many names, one for each pair of its marked points.

## Decision

Search the existing claim kinds with a small set of inline arguments (ADR-0110). No changes to claim kinds, arities, literal options or benchmark eligibility.

- Try at most 120 point pairs by default, alternating the oldest and newest objects. A pair must be apart. Omit existing definitions and take only one join for each line already known to the closure, choosing the earliest two distinct points. A segment or ray still has its range. When an infinite line is needed, construct it explicitly.
- Interleave four searches. Look for midpoints coinciding with a marked point or on a line or circle, parallel and perpendicular joins and tangencies, finite intersections on a circle or a third line, and incidences with the internal bisector suggested by equal ordinary angles with a common ray. Never use a shared endpoint as a new meet. Skip new incidence tuples for a meet or midpoint at a marked point, preferring the midpoint equality itself. This bounds redundant proposals. An incidental coincidence can suppress an auxiliary proposal but supplies no inference. The ordinary scan handles named incidences. Show the defining points of a simple join inside a meet.
- Limit the additional search to 20,000 attempts and 64 proposals by default. An attempt is one comparison, one attempted meet or one candidate from a direction or bisector match. For a finite meet use the direction and distance window to select possible third lines. Announce cuts alongside the other caps. Degenerate or undefined constructions cannot supply evidence.
- The registry residual and the existing measure window are rejection filters only. Use the numeric screen on temporary objects, then the current and local checks of the actual inline expression. A candidate carries a key canonical under the claim and construction symmetries. Highlight and edit the original figure's objects only.

### Consequences of inline definitions

Temporary terms enter a separate evaluated closure only after confirmation. Derivations use the original object identities. In addition to [affine incidence](0116-affine-incidence.md) and [projective joins](0118-constructed-incidences.md), the [inline tests](../../packages/discovery/test/inline-rules.test.ts) cover these rules.

- On a line through distinct X and Y, equal distances to X and Y characterize their midpoint. Two points on a full line have their midpoint on it. The carrier alone cannot justify a bounded incidence.
- Reflection exchanges a point and its image and fixes their midpoint on the mirror. If two distinct reflected lines have a unique finite meet, it too is fixed. The mirror must be the reflecting carrier. A full line through a center of inversion is its own image as a carrier. Require the center and both endpoints on the original line and a full image range for the midpoint claim.
- With noncollinear rays OX and OY, equality of the **ordinary** angles XOP and POY implies OP is orthogonal to the difference of the two unit direction vectors. Hence P is on the internal bisector line. A congruence modulo 180° alone may describe an external bisector.
- The [antipode match](../../packages/discovery/test/antipode.test.ts) extends the orthocenter reflection entry of ADR-0109. With origin O, H = A + B + C and 2M = B + C for the midpoint M of BC. Thus 2M − H = −A. When ABC and AOH are proper triangles and H and M are apart, the meet of AO and HM lies on the circumcircle. Require those exact joins and the actual circle through ABC. Carry the identification parents and test the full inline incidence before folding.

## Consequences

A solution step can be saved as a single claim without first adding auxiliary objects. The original construction, samples and editor remain separate from temporary screen evaluations. A bounded search can miss an eligible claim. An equivalent choice of two points for a line can also differ from the precise statement in the benchmark.

## Alternatives

Enumerating all constructions of arbitrary depth has no useful finite stopping rule. Reading stored claims would reveal the intended answer and would change discovery into testing. Replacing a segment with a line inside the original document would change its meaning.
