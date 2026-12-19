# ADR-0112 • Exact length ratios in discovery

## Context

The closure in [ADR-0039](0039-no-trivial-facts-in-what-is-special.md) recognizes equal lengths and individual fixed factors. Two successive similarities of scales 3/2 and 4/3 can still make their resulting factor of two look like an independent finding. The [discovery task](../prompts/discovery-for-olympiad-solvers.md) asks for a way to explain such observations without treating a numerical match as a premise.

## Decision

Use a second [integer lattice](../../packages/discovery/src/lattice.ts) on demand in each knowledge snapshot. Record a product equality as integer exponents, left side positive, right side negative. Columns denote distances and individual primes. The angular constant column is never used here. Multiplying equations adds their rows, raising an equation to an integer power multiplies its row, and a negative coefficient inverts both sides. Only finite positive factors enter, so all three operations preserve equality. Refuse a distance unless the endpoints and the endpoints of its representative are apart beyond the length band. Keep the paths justifying every substitution of a point or equal length.

Apply this to length, ratio by a constant, equality of ratios and equality of length products. Check every segment **before** cancellation. The result still needs the ordinary claim's nondegeneracy checks. The finder searches the existing vocabulary. This does not launch an eight-point scan. As with [affine expansion](0121-affine-lengths.md), keep direct geometric checks separate when deciding which named theorems deserve their own folded entries.

### Lengths and similarities

Use fixed factors already recorded with their evidence in the closure. These include midpoint and midline factors of two, displayed length equalities and the scale of a similarity with an exact ratio. A homothety of signed factor k about P sending X to Y gives PY = |k| PX and XY = |k − 1| PX, when the lengths used are positive.

For a map with unknown scale, take any proper segment and its proper image. Every other corresponding pair has this same ratio. Cross-multiply the two ratios to avoid a new variable. Use only declared point images, declared fixed points and the map's given correspondences. A saved map and an inline application of its definition need an explicit equality of definitions. A slider never supplies a fixed numeric ratio.

### Products from incident points

Given finite P and four distinct points A, B, D, E on one proper circle, require the incidences P, A, B on one line and P, D, E on another secant. Substitution of a line through P with unit direction into the circle equation gives a monic quadratic. The product of the two signed roots is the power of P, independent of the line. Taking absolute values gives PA · PB = PD · PE both inside and outside the circle. Keep all four circle memberships and all six line memberships. Join further secants to the first at the same point on the same circle. Exclude collapsed chords and [ambiguous intersections](../../packages/discovery/test/ratio-circle.test.ts).

For a proper triangle AVB and a constructed bisector of angle AVB with finite intersection P on the opposite side line, require an interior division for the internal branch and an exterior division for the external branch. The unsigned areas of triangles VAP and VBP have ratio AP / BP by their common altitude. They also have ratio VA / VB by the common side VP and the equal absolute sines at V. Record AP · VB = BP · VA. Keep the actual [bisector definition and line memberships](../../packages/discovery/test/ratio-bisector.test.ts). Coordinates can veto ambiguous order or degeneracy. They never establish an incidence.

### Cost and work

Retain the original equations and their signed integer weights following [ADR-0107](0107-discovery-derivations.md). Charge the absolute weight of a row plus the cost of its premises, counting identical immediate inputs of a step once. Cancellation alone costs one application. Compare direct rows in both signs, two-row shortcuts and the combination from echelon reduction. Keep the cheapest complete witness found across earlier displayed prefixes, retaining the actual shown keys. Preserve the existing safe integer, support and replay limits.

The [length system](../../packages/discovery/src/ratio.ts) starts only when a metric query lacks an answer of cost zero or one. Consider up to 128 recorded scales and 512 iterations over images, maps and point pairs per snapshot, with at most 40 points per map. Limit the scans for secants and bisectors to 1024 steps each per snapshot, including unsuccessful checks. For each positive rational allow 64 bits per component and trial divisors through 1024. If the remaining factor cannot be recognized as prime within that work, discard the whole row. The [scale](../../packages/discovery/test/ratio-scale.test.ts) and [replay](../../packages/discovery/test/ratio-replay.test.ts) tests include exact rational and prime-field checks, negative controls and seeded premise orders.

## Consequences

A short chase is available for inspection under its actual premises or the construction. A longer one can surface with its steps. Ordinary confirmation still controls every displayed statement. Bounded exploration can miss a route or a cheaper route. No new claim kind, document field or tolerance is required.

## Alternatives

Comparing floating-point logarithms would require a new acceptance tolerance and could confuse nearby rational constants. Treating each whole rational as a separate symbol would miss exact cancellations. Enumerating all pairs of ratios independently of the requested facts would grow too quickly on a large drawing.
