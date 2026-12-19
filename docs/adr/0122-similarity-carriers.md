# ADR-0122 • Incidence on an image under a similarity

## Context

Moving two marks onto a rotated line could produce a finding that the marks and the rotation center are collinear, even when that center was an endpoint of the source line. Repeated translations of a nested expression could also appear as new parallel lines.

## Decision

A direct or opposite similarity sends any incident point and carrier to an incident point and carrier. Read a declared mapping of a line or circle and one of its point pairs, including fixed points. Require source incidence and the appropriate image type. Use the existing bounded point pairs, require finite positions, charge one inference and insert [a carrier incidence](../../packages/discovery/src/closure-maps.ts). The rule confers no evidence of order on segments, rays or arcs.

For [affine comparisons](../../packages/discovery/src/affine.ts), a finite named point defined by a nested expression can serve as an independent variable in later definitions. Make no assertion about the expression itself. For example the vector from P to the translate of P by AB is still AB whatever P denotes. This uses the ordinary affine cost and size limits of ADR-0116 and ADR-0121.

## Consequences

The [property tests](../../packages/discovery/test/similarity-carriers.test.ts) check rotated and reflected joins and circles, exact and numeric angles, translation chains, coincidental alignment and a point outside a segment. Moving a rotation center away from the source line removes the premise.

## Alternatives

Treating a measured fixed point as an assumption would allow incidental coincidences to suppress a finding. Fully expanding nested expressions would require another bound on work and replay size.
