# ADR-0153 • Corresponding joins under the conic normalization

## Context

Searching unnamed lines exposed five apparent new concurrences in the existing conic layer regression. The construction map forces these concurrences even for marked points off the conic.

## Decision

The [normalization](../../packages/kernel/src/transform/conic-maps.ts) in the conformal frame has α = −1/2. Its homogeneous matrix acts by

    X ↦ X + y v,    v = (β/α, 0, (1 − δ′/α)/4).

Whenever X and its image are distinct, the line through them contains the projective point represented by v. Conjugation by the frame change preserves incidence. The identity gives no such join, and v can be at infinity for a shear.

Mark only this particular construction as central. For each line in the proposed concurrence, require recorded incidences of a finite point and its distinct finite image under the same map. Check all pairs of directions are transverse. Use the map, the incidences, and their substitutions as inputs to the explanation.

## Consequences

The general search can propose unnamed joins across layers. A directly explained concurrence goes to the construction group. [Tests](../../packages/discovery/test/central-map.test.ts) exercise direct applications and derived layers, off-conic points, an incorrect correspondence, a fixed point, parallel joins and a different projective transformation.

## Alternatives

Suppressing the search across layers would lose unrelated findings. A general projectivity or even a different map preserving a circle need not have concurrent joins.
