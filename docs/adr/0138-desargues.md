# ADR-0138 • Desargues with unnamed side intersections

## Context

A solver can draw two triangles and their lines of perspectivity without drawing the intersections of corresponding sides. The single-meet search in [ADR-0115](0115-auxiliary-constructions-in-discovery.md) cannot state the relation between all three of these points.

## Decision

Add a folded entry for Desargues. Take a recognized base triangle ABC and a finite point O. Require recorded incidences placing D on AO, E on BO, F on CO. Require seven distinct finite points, two proper triangles and O off each side of ABC. Find the intersections of AB with DE, BC with EF and CA with FD using the existing full-line constructors. Reject unavailable, infinite or coincident intersections.

Require a second [base triangle](0108-point-recognition.md) or three new vertices each constructed directly from its original vertex and O. This is a proposal filter. In a complete quadrilateral, treating every combination of diagonal points on three concurrent lines as a second triangle led to eight distracting matches. Either route still needs all the construction incidences and nondegeneracy checks above.

These three points are collinear. Taking O as the origin in the affine plane gives one way to see this. The corresponding vertices satisfy D = dA, E = eB and F = fC for nonzero factors distinct from one. On AB the intersection is represented by the homogeneous barycentric pair (1 − 1/e, −(1 − 1/d)). The next two intersections have the cyclically permuted expressions. The three rows have zero determinant. Equal factors on a side give a parallel pair, already excluded.

The [pattern](../../packages/discovery/src/desargues.ts) uses construction incidence witnesses. Trying a center or a correspondence consumes the pattern budget. It shares the auxiliary scan and match limits, the same screen and the ordinary local test budget. Interchanging the two triangles or simultaneously permuting their vertices gives only one candidate. No mark is added to the drawing. The usual Add as claim operation saves the three intersection expressions together.

## Consequences

The [tests](../../packages/discovery/test/desargues.test.ts) check the actual collinearity over the rationals on seeded and reflected triangles, verify the folded result and local count, and exclude a coincident drawing with a free point, collapsed figures and parallel sides. A drawing without a recognized base triangle or a known common point can still miss the configuration.

## Alternatives

Trying every triple of unnamed intersections grows rapidly. Inferring perspectivity from an approximate concurrence can mislabel an accidental alignment.
