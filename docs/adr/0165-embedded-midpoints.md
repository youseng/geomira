# ADR-0165 • Midpoints in compound definitions

## Context

A midpoint inside a translation was treated as an independent point,
even though naming it first gave an exact affine explanation. Similarly,
a half turn nested inside a parallel construction could lose its
midpoint because it had no entry in the named position table.

## Decision

Allow one level of embedded two-reference midpoint in the point recipes
of [ADR-0116](0116-affine-incidence.md). Use exact coefficients and the
same replay limit. The embedded call must be selector-free and both
arguments must be finite, earlier and apart. Deeper expressions cannot
supply weights. For the equidistant collinear triple rule, allow the
existing independent separation check on registered anonymous terms.

For a known midpoint M of XT and a line through M parallel to TY, the
midpoint N of XY is on that line. Indeed the vector MN is half of TY.
Use the midpoint witness, the actual incidences and the parallel class,
including the reasons for any identifications. Require the complete line
at the conclusion. Use the closure's bounded midpoint list.

## Consequences

The finder can explain a midpoint on a line when a parallel or a
translation was built in one command. The [tests](../../packages/discovery/test/midpoint-definitions.test.ts)
include 110 seeded exact examples with both orientations, a wrong
translation, a perpendicular in place of a parallel, accidental point
positions and a segment that excludes the midpoint. Existing bounds on
replay length and deeply nested calls remain in effect.

## Alternatives

Giving every inline point the full set of privileges of a named object
would expand the search and expose other rules to implicit inputs.
Substituting a visually similar named object would require an identity
that the construction need not imply.
