# ADR-0302 Show a checked segment or ray position before its line

## Context

In ISL 2022 G4 the finder returned separate cards for O on the segment
DZ and for the collinearity of D, O and Z. A collinear triple used to
identify multiple joins can be ranked before its more informative premise.

## Decision

Match two independently confirmed, direct findings by point ID and the
actual endpoints of a named segment or ray. Rank the checked position
ahead of the corresponding three-point join. Once that position has a
card, attach collinearity to it with a one-step incidence derivation.
The original verdict, evidence and ability to inspect the consequence
remain available.

## Alternatives

Equal-looking coordinates can be accidental. Removing either result by a
point-set match alone would also confuse a point on the extension with a
point between the endpoints.

## Consequences

If no position was confirmed or displayed, the usual ranking and derivation
rules still apply. Longer collinearities, inline constructions and unrelated
joins retain their own treatment. The search and its tolerances are unchanged.
