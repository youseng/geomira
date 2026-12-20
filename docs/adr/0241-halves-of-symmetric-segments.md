# ADR-0241 • A midpoint on a segment equal by symmetry

## Context

The ratio computation can use a stored length equality. Another equality may have a short geometric derivation available only when the two segments are compared, for example equal distances to the endpoints of a perpendicular bisector. The combination with a midpoint could then appear as an unexplained factor of two.

## Decision

If M is the midpoint of a nonzero segment XY and there is a complete symmetry witness for AB = XY, then AB = 2·XM and AB = 2·MY. The reciprocal form is equivalent. Keep the midpoint and the equal-segment witness, including any displayed premises, in the explanation. A midpoint suggested by the current coordinates alone is insufficient.

[The implementation](../../packages/discovery/src/symmetry-witness.ts) consults the existing list of at most 200 recorded midpoints only for these two exact factors. It does not recursively add length equalities or spend additional confirmation slots.

## Consequences

[The regression](../../packages/discovery/test/symmetric-halves.test.ts) first returned no derivation. The new checks cover both directions and halves on 48 seeded drawings over Q. A different ratio, a freely placed point at the right coordinates, a midpoint missing from the construction and a zero segment cannot use the shortcut.

## Alternatives

Enumerating all symmetric segment pairs for the ratio lattice would spend time and row capacity even on figures with no such query.
