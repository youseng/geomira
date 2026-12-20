# ADR-0144 • Equal powers and tangent lengths

## Context

The [contact rules](0127-tangencies-with-unnamed-centers.md) recognize a shared radius line. Some drawings specify the tangency through a radical axis or by equal distances from an external point. Even after the equalities have appeared, the old list could still offer each tangent separately.

## Decision

Take the actual construction X = tangent_point(P, a) on a proper circle a. Require P and X to be distinct finite points. In particular, a call for a common tangent to two curves does not supply this premise. The power of P with respect to a is PX².

- Suppose X belongs to a second circle b and P has equal powers with respect to a and b. Require incidence on their constructed radical axis. Alternatively require incidence on the axis of a and a third circle c, and a known common chord of c and b on a line through P. The chord uses two distinct finite points, different from P, on both circles and this line. The signed product is the same for c and b. Hence P has power PX² with respect to b. On the oriented line PX the second root must be X again. The line is tangent to b and the circles touch at X. Require separated centers for the two-circle conclusion.
- If Y is another known point on a with PY = PX and Y distinct from P, apply the same argument on PY. An equal length alone does not imply that Y lies on a.

For a line goal require both marks on the actual carrier. Tangency is independent of ranges, unlike an incidence on a segment or arc. Use construction or already displayed witnesses for every substitution, membership and equality. Charge the power relation on the axis, the common chord relation, their composition and the final contact once each when used. The direct equal-length rule costs one application beyond its premises. Search at most the existing 30 marks of the source circle for the common chord.

## Consequences

Short contacts now have an inspectable explanation. The [property tests](../../packages/discovery/test/power-contact.test.ts) use 80 exact chord examples, 40 direct-axis examples, 50 equal-length examples and missing, unrelated and degenerate inputs. They also check that references to displayed premises are preserved. This rule does not add any new candidates or treat a measured equality as a premise.

## Alternatives

Inferring the common tangent from the shared point alone would admit crossing circles. Comparing the numerical powers would hide a possible discovery.
