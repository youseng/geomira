# ADR-0178 • A missing chord endpoint

## Context

A circle may enter a construction only as the argument of an intersection.
The user has one endpoint of a chord and its midpoint, even though the
second endpoint has no name. A separate marked point can make the center
of the resulting triangle worth recognizing.

## Decision

Let B and T be distinct points of a circle with center O. Require four
distinct finite points O, M, T and B, a proper triangle OMT and a known
perpendicular pair OM, TM. Let S be the reflection of T in M. Then OM is
the perpendicular bisector of TS, so OS = OT = OB. Require a new, finite
S and a defined circumcenter of BST. Since B, S and T are distinct points
on a positive-radius circle, O is their unique circumcenter.

Use construction incidences and directions. Bare measured right angles
or distances supply no hypotheses. Choose just one B for a given endpoint.
The [matcher](../../packages/discovery/src/auxiliary-reflection.ts) uses
the ordinary pattern and auxiliary limits and reports exhaustion. The
complete expression must pass the screen and local tests before it can
appear in the configuration fold.

## Consequences

[Tests](../../packages/discovery/test/auxiliary-reflection.test.ts) cover
32 rational projection cases with modular checks and false substitutions,
32 selected intersections, tangents, missing witnesses, an already marked
reflection, ambiguity and the full job including caps.

## Alternatives

Inferring the missing endpoint from any approximate perpendicular would
give a construction explanation for a coincidence. Searching every possible
reflection and circumcenter would spend most tests on redundant triangles.
