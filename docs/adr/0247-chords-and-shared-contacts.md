# ADR-0247 • A chord of contact and a shared tangent

## Context

A solver can draw the chord joining the two contacts from a vertex by projecting a circle center onto the sides. Its polar description then repeats the construction. Likewise, a mark on a common tangent through the point of contact of two circles already lies on their radical axis.

## Decision

For a finite X on a line l and a circle with center O, require two of the following facts.

- X lies on the circle.
- The line is tangent to the circle.
- X is the foot from O to the line, with O and X apart.

Each pair identifies X as the contact. [Retain both witnesses](../../packages/discovery/src/contact-chord.ts), the incidences and any displayed premises.

For two distinct such contacts X and Y with tangents through P, the line XY is the polar of P. In coordinates centered at O, both X and Y satisfy P · X = R². Every Q on their line satisfies the same equation. Symmetry of the dot product permits querying either polar. Require the two actual contacts, the two lines through P and a common line through X, Y and Q.

For two circles with distinct centers, require the **same point on the same tangent** to be the contact of both. Every point P on that line has power PX² to each circle. This gives its incidence on the radical axis.

## Consequences

Only a requested inline polar or radical axis is examined. A short explanation can give another candidate the first opportunity for local testing. The [checks](../../packages/discovery/test/contact-chord.test.ts) include 48 incircle and excircle examples, 48 rational shared contacts, reciprocal polars, a missing premise, coincident contacts, distinct contacts on a common tangent and a secant through one contact. Reversing the order of the circles leaves the conclusion unchanged.

## Alternatives

A common tangent by itself gives different powers at most points when the contacts differ. A pair of points on the circle gives no polar information without the two tangent incidences.
