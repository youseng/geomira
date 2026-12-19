# ADR-0181 • One pedal circle per diameter

## Context

Independent review of [ADR-0177](0177-radii-and-contacts.md) found
two failures. Projecting P onto AP before drawing the two relevant feet
could suppress a later pair. Reversing P and A and drawing two further
feet could repeat the very same radius.

## Decision

Before retaining a first projection, require three distinct finite
points (source, vertex and foot). Pair projections by ordered source and
vertex. Deduplicate a successful proposal by the undirected segment in
the construction closure. This change assigns no additional premise and
uses the existing limits.

## Consequences

[Regressions](../../packages/discovery/test/configuration-radii.test.ts)
exercise the two collapsed endpoints both before and after the valid
feet. They also check both orders of the two projection families. Only
one representative of the radius is kept.

## Alternatives

Remembering all ordered pairs of feet would consume additional space and
create more redundant candidates. Using an unordered key for pairing
could combine projections from different sources.
