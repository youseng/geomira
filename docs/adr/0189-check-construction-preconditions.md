# ADR-0189 • Check the prerequisites of a construction explanation

## Context

Take O = (2, 1), A = (5, 5), a circle through A centered at O and another point B on it. Dilate both A and B about O by the same factor 1 ± 10⁻¹², obtaining P and Q. OP = OQ holds exactly. The display tolerates placing a tangent at P and at Q. Neither point is on the circle. Discovery used the two alleged contacts as premises and hid the true equality.

A separate example used a Kimberling index just below 1. Rounding selected the incenter. Even the independent field retrieved the same center by converting the index to a double.

## Decision

- Set up the independent drawing before registering terms in a [traced closure](../../packages/discovery/src/closure-defined.ts). Require each definition and each anonymous term to have a resolved value of the right kind before admitting any of its construction guarantees. Use the same validation for the circle and radius table. Ordinary untraced construction lookup still uses its drawing. Never reuse an untraced table to generate a proof.
- Reuse that independent drawing for orientation and nondegeneracy checks. Its only role is to veto unsupported steps. It supplies no statements.
- For an interval-valued [Kimberling index](../../packages/kernel/src/tools/kimberling.ts) with no exact fraction, require equality to the selected integer in the field. Containment alone is insufficient.

## Consequences

The [tangency tests](../../packages/discovery/test/construction-preconditions.test.ts) check both sides, an exact contact, a nested tangent and a previously untraced term table. The equality returns to the main list for both invalid contacts. The [index tests](../../packages/discovery/test/kimberling-index.test.ts) include rational, square-root and trigonometric inputs. A legitimate calculation outside the independent field's capabilities can now lose its explanation or its identification.

## Alternatives

Rechecking the conclusion alone cannot detect false premises. Changing the drawing tolerance would affect unrelated tools and still allow a sufficiently small positive displacement.
