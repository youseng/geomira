# ADR-0193 • Bound motion of a homogeneous glider

## Context

The existing half-unit check in Special positions exempted a glider written as a pair. For example, a glider on a circle of diameter ten could travel six units. Multiplying the pair by a nonzero constant must leave both the drawing and the bound unchanged.

## Decision

In the [solver](../../packages/discovery/src/solve.ts) use the absolute determinant of the two unit vectors representing the original and proposed pairs. It is the shortest Euclidean distance from one unit vector to the other vector's span. Require a distance at most one half. Try at most eight halvings of an overlarge step and always measure displacement from the start. Check the [rounded placement](../../packages/discovery/src/position.ts) against the same bound for every input kind.

For a circle the parameter uses a half-angle. The sine of the angle between the pair directions is the length of the chord divided by the diameter, independent of the anchor. This makes the unit the diameter of the supporting circle whether its radius was entered or constructed. A general conic uses the same parameter bound. It has no corresponding bound on world distance near a point at infinity. The other input units are unchanged.

## Consequences

The [tests](../../packages/discovery/test/position-displacement.test.ts) vary the sign, scale and radius, check displacement on the actual circle and reject a rounded step just over the boundary. Nearby special positions remain searchable even if the undamped first step overshoots.

## Alternatives

A raw coordinate difference of two homogeneous vectors changes under rescaling. The bounding box of free points also depends on whether the supporting radius was drawn or typed.
