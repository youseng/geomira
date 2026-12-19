# ADR-0134 • Require a construction reason at infinity

## Context

Two nearby slopes can round to the same double. The drawing may put their intersection at infinity when its exact location is finite. Independently placed points can also create an exact parallelism or a midpoint in just one drawing. Neither coincidence is a premise for hiding an incidence in a projective image.

## Decision

Keep the drawing's value as a veto. Require one of two construction reasons to send the image of an ideal point to the known image of the line at infinity.

- A defined intersection of two distinct line classes with a common direction in the closure. Include both direction witnesses.
- The harmonic conjugate of a known midpoint with respect to two separated endpoints. Include the midpoint witness.

Record the ideal point as a separate step before using the map. An unrecognized ideal value provides no positive evidence for that step.

## Consequences

The [regression tests](../../packages/discovery/test/ideal-premise.test.ts) include a finite intersection at distance 10¹⁶, accidental exact parallelism and both exact and rounded accidental midpoints. There are 48 positive cases over the rationals. The existing [projective layer](../../packages/discovery/test/projective-facts.test.ts) still recognizes the harmonic conjugate of a constructed midpoint. Other constructions of ideal points may leave an incidence visible.

## Alternatives

Checking the exact field on the original figure alone would still accept a coincidental parallelism in that one placement. Ignoring the line at infinity altogether loses the incidences from projective images of the two supported constructions.
