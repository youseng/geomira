# ADR-0177 • Radii and contacts without a marked center

## Context

A useful circle can have neither a drawn center nor a drawn circumference.
A search amongst marked segments will miss its radius. Three configurations
admit short descriptions in the existing claim language.

## Decision

Extend the bounded [auxiliary search](../../packages/discovery/src/configuration-radii.ts).
Offer the following length relations as **Configuration** members only.
Use the existing residual, nearby screen, full local confirmation, interval
checks and caps. Charge even an unsuccessful search to the auxiliary
budget and show any pattern limit reached. Keep at most one representative
per diameter, equilateral triangle or copied side at a contact. Do not add
any objects to the figure. A marked endpoint in place of the proposed
auxiliary suppresses that proposal.

- In a proper triangle AUV, let U and V be the perpendicular projections
  of P on two lines through A. Require A, U, V and P finite and pairwise
  distinct. The right angles at U and V put them on the circle with
  diameter AP. Hence AP is twice the distance from A to the circumcenter
  of UAV. Require explicit carriers, including named and inline lines.
- For a proper triangle obtained from a literal rotation of ±60° modulo
  360°, the altitude from the rotation center is also a median. The common
  incenter and circumcenter divides it in the ratio 2 to 1. The radius from
  the vertex is twice the perpendicular distance from the center to the
  opposite side. Use the same rotation witness as [ADR-0166](0166-inverse-rotations.md).
- For a proper triangle ABC of semiperimeter s with incircle contact D on
  AB, let T be the perpendicular foot of the A-excenter on line AB. Equal
  tangent lengths give AD = s − BC and AT = s, with T beyond B. Thus
  DT = BC. When another mark Y outside the four named points has DY = BC
  in the construction closure, report DT = DY. Require the contact to
  lie on the specified side by construction. A tested identification of
  the incenter, if used, remains a displayed parent.

## Consequences

The [tests](../../packages/discovery/test/configuration-radii.test.ts) check
the inline expressions and false substitutions over 32 figures for each
rule. They exercise acute and obtuse angles, mirrored configurations,
collapsed inputs, a literal 120° turn, a numerical coincidence lacking a
length witness, repeated terms and visible limits. Polynomial projections
have both rational and modular checks. The radical expressions use the
ordinary numeric test. Job-level tests cover the fold and the checks on
its members. These entries support no deductions until confirmed.

## Alternatives

Inserting every possible center, projection and excenter would take tests
away from relations on the objects in the drawing. Purely numerical
detection of the three patterns could assign a wrong explanation to a
true length relation.
