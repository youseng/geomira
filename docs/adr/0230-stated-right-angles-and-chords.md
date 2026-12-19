# ADR-0230 • Right angles specified by a construction and the choice of chord

## Context

The search can use a point chosen on a curve by equality to a reference angle. It could miss a right angle specified by a literal. Even with that perpendicularity available, a cyclicity could still appear unexplained because the two known right angles subtend a different chord from the first one in the claim.

## Decision

For an [isolated choice](../../packages/discovery/src/condition-facts.ts), read the original vertex and arms and require the **exact** rational literal 90°. Represent this premise using the existing ordinary angle sum with the identical angle twice and total 180°. Check the defined points, the residual, the independent calculation and the ordinary claim. This is an ordinary equality, so the angle is 90°. Supply its directed row modulo 180° and register the perpendicular between known carriers with both incidence witnesses. This also allows the existing diameter rule to explain other inscribed angles.

For a cyclicity of four marks, try [three chords](../../packages/discovery/src/angle-lattice.ts) from the first mark. For chord AB the required directions satisfy

    d(BC) − d(AC) − d(BD) + d(AD) = 0 mod 180°.

Chord CD gives the same row up to sign. The same holds for each of the other two partitions. Check distinctness and a proper base triangle in each order. Retain the least expensive supported route, including direction substitutions. Keep the bounded original scan for a larger set.

## Consequences

[Tests of stated conditions](../../packages/discovery/test/stated-conditions.test.ts) use reflected and scaled inputs, both the variable vertex and variable endpoint, a foot on a second arm, a different chord and a number just below 90° that rounds to 90° on screen. [Chord tests](../../packages/discovery/test/angle-chord-order.test.ts) check all 24 orders with and without a displayed angle relation, including a separate rejection of straight angles and repeated marks.

## Alternatives

A mark that looks right or has a right-angle annotation supplies no such premise. Dividing a general congruence of directed angles by two would introduce a second possible direction. Adding a row for every chord of every found circle would also repeat work for circles already indexed in the closure.
