# ADR-0186 • Find a Miquel triangle from the side lines

## Context

The Miquel tag can see a pair of circles and three side lines even if no center search chose that triangle. A cyclicity on the third circle can then wait behind many consequences of the same angle relation until the confirmation budget runs out.

## Decision

When the existing tagger meets this pattern, retain just the three candidate vertex classes in the current job. Deduplicate triangles under permutation. Try the original bases first in the [Miquel matcher](../../packages/discovery/src/configuration-library-miquel.ts). For any additional triple with three named finite representatives, run the identical matcher, including the original distinctness, noncollinearity, line and circle requirements. Preserve all limits on matches, confirmation and display. A tagged angle, point or circle is never a premise.

This is a search for a known theorem, with the ordinary configuration pattern and fact caps. It performs no center calculations and adds no triangles to the recognition pass. A confirmed match can enter the standard fold and explain subsequent angle relations using its own claim key.

## Consequences

[Tests](../../packages/discovery/test/miquel-corner.test.ts) check exact modular confirmations in mirrored configurations including an external division, the resulting angle derivations and mutations, a stale triangle suggestion with broken incidence, collapsed corners, missing or repeated vertices, and both matcher limits. Duplicate tags can suggest a triangle only once per job.

## Alternatives

Increasing the overall test budget would give more time to variants of the same directed angles. Treating every tag as an established configuration would omit the theorem's non-degeneracy checks.
