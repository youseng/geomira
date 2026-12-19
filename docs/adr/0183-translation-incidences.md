# ADR-0183 • Undo a translation in an incidence

## Context

Translating a line by PQ, picking R on the translated line and translating P by QR puts the resulting point on the original line. Neither map had both a point and a curve listed as images. Treating each map independently missed the cancellation.

## Decision

For a declared translation of X by AB to Y, the vector equation is X + B = Y + A. [Index](../../packages/discovery/src/translated-incidences.ts) the equivalent point pairs under exchanging the two terms on either side and reversing both sides. For a line or circle and its translated image, carry a known incidence forward or back by an indexed pair. Record the two maps, the identifications of both vector endpoints and the source incidence. Require finite positions. This uses the existing map point limit and yields during indexing and lookup.

## Consequences

No range information is inferred from a line or circle. [Tests](../../packages/discovery/test/translated-incidences.test.ts) cover both spellings, 48 reflected drawings with independent exact rational and modular checks, a required displayed premise, false substitutions, the wrong sign, undefined carriers and segment endpoints.

## Alternatives

Matching equal vector lengths in the drawing can mistake a rotation or a reflection for the required translation. The rule uses only the defined maps.
