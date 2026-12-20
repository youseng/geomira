# ADR-0206 • Short angle chases across a diameter

## Context

An inscribed right angle determines a diameter even when the center has no name. Reaching two complementary angles through the full angle lattice can take twenty charged steps on the nine-point circle. A solver sees a right angle and an inscribed angle.

## Decision

For a pair of distinct points on a circle, look for a third distinct mark with a recorded [Thales incidence](../../packages/discovery/src/closure-mid.ts) on the circle with that pair as diameter. The circles coincide by three noncollinear points. Their half-angle variables therefore [differ by 90°](../../packages/discovery/src/angle-diameter.ts) modulo 180°. Keep the original right-angle witness and all three incidences. This uses the existing cap of 30 marks per circle.

When a short [chord calculation](../../packages/discovery/src/circle-paths.ts) has exactly two remaining variables and a right-angle remainder, use the existing bounded direction search to cancel both variables and the constant. Subtract every source row with its integer coefficient. No rounding or division of congruences is involved. Orientation checks still apply to ordinary angles.

## Consequences

The [tests](../../packages/discovery/test/diameter-complements.test.ts) independently replay the integer combinations, compare 48 reflected or translated drawings using rational decisions, reject the opposite arc, and require the stated nine-point circle as a parent of the short explanation. A missing right-angle witness simply leaves the previous lattice search in place.

## Alternatives

Treating a diameter as two equal chords or inferring it from an approximate angle would be insufficient. Raising the global cost cutoff would also hide unrelated results.
