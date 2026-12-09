# ADR-0088. Indexed Kimberling triangle centers

## Context

The Centers palette already constructs familiar centers of three picked vertices. Adding 200 separate buttons would make a numbered center hard to find.

## Decision

One palette entry and one text construction, `kimberling(A, B, C, n)`, accept integers from 1 through 200. The editor labels the result `X_n` when the name is free. Each figure stores its three vertex references and its selected index. Dragging recomputes the selected constructions locally.

The kernel uses its existing constructions for X(1) through X(6). The remaining entries evaluate homogeneous coordinates in the floating-point field. The exact evaluators return `Inexact` for these entries. Coordinate ratios retain their denominators until conversion to barycentrics, so a single pole can give a vertex. A zero weight sum with a defined direction gives an ideal point. An indeterminate formula or degenerate reference triangle gives an undefined result. The exporter uses the registry's numeric mapping.

The formulas and geometric identities come from Clark Kimberling's [Encyclopedia of Triangle Centers](https://faculty.evansville.edu/ck6/encyclopedia/ETC.html). The tests compare every entry with both normalized trilinears published for cyclic orderings of the reference triangle. [ETC search tables](https://faculty.evansville.edu/ck6/encyclopedia/Tables.html)

## Consequences

The catalog travels with both the web app and the offline build. Adding more entries increases the size of the catalog and the mathematical verification work. Only centers added to a document become figure objects.

The construction-key symmetry fixture now accepts decimal integer literals beside named objects. This extends the frozen 400-line test to exercise all vertex permutations with a fixed index.
