# ADR-0211 • Tangent angles between concentric circles

## Context

From any point on an outer circle the two tangents to a concentric inner circle span a constant angle. A drawing can mark a tangent by a point on its extension. Reversing one ray exchanges the ordinary angle with its supplement. Directed-angle comparisons on their own cannot select the correct angle.

## Decision

The [matcher](../../packages/discovery/src/configuration-library-tangent-angles.ts) reads two circle classes with the same known center, two distinct exterior vertices on the outer circle and two actual tangent lines to the inner circle through each vertex. Choose a named point on each tangent, require proper triples and determine the side of the line to the center for each ray. A missing mark or indeterminate orientation contributes no angle.

Let the center be O and the vertex X. At a contact T the triangle OTX is right at T. The ratio OT/OX is the same at both vertices, so the half-angle between the rays toward the contacts is the same. If the marks lie on opposite sides of XO, both rays point toward the contacts or both point away. Otherwise exactly one points away. Match only pairs with the same choice. The finder subjects each proposed equality to its ordinary checks before grouping it.

## Consequences

The angle equalities appear together as a configuration. Every lookup and pairing draws on the existing configuration budget. [Tests](../../packages/discovery/test/concentric-tangents.test.ts) cover all sixteen direction choices and their reflections, substitutions, a shared radius under two names, different circles with a coincident numeric radius, displaced centers and coincident vertices.

## Alternatives

Comparing the displayed radii would accept unrelated circles. Selecting just the angle between unoriented carriers would incorrectly identify opposite ray choices.
