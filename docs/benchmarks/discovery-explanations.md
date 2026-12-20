# Explanations and direct restatements

Run `pnpm discovery:audit --all --out report.md` with the same inputs, seed and defaults as the [goal benchmark](discovery-metrics.md). The audit includes drawings without a saved goal. Omit `--all` for development only.

## Explanations

Check every long derivation, every item in a standard fold and every hidden entry, including later pages. Rebuild a construction reason if needed. Check that each trace cites available inputs, uses its premises and ends at the requested statement. A standard group can depend only on earlier findings. A construction entry has no displayed premises. A listed consequence must use its owner and no later premise. Hidden entries must fall below the long derivation threshold. Re-evaluate each conclusion in the original drawing.

These are checks of references and current values. [The solution review](discovery-solutions.md) separately checks every displayed link on 50 fresh placements. Opening an individual hidden entry runs the local test before showing it.

<!-- prettier-ignore -->
| Set | Drawings | Explanations checked | Errors |
| --- | --- | --- | --- |
| Shortlist 2006–2015 | 76 | 78996 | 0 |
| Shortlist 2016–2025 | 76 | 101241 | 0 |
| IMO | 17 | 18777 | 0 |
| All | 169 | 199014 | 0 |

## Direct restatements

Count individual printed links, including those in classes. Check for equal halves of a named midpoint, collinearity with its endpoints, two radii of a named circle, four or more points already on one named circle, and pairs of supplementary angles subtending the same chord of a known cyclic quadrilateral. Check both endpoint orders. The last test needs four distinct points and an explicit sum of 180°. A new cyclic quadrilateral can itself be useful.

The independent [scanner](../../scripts/discovery-review/direct.ts) uses named inputs and exact literals. It distinguishes a center and radius from a three-point circle. It checks named diameters, explicit centers and incidences through gliders or intersections. It also remembers cyclicity from the construction list and from earlier findings and their consequences. It misses inline equivalents and longer chains. A match calls for review. See the [simulated readings](discovery-readings/README.md) for a broader judgement of what solvers may already know.

<!-- prettier-ignore -->
| Set | Location | Links | Equal halves | Midpoint on line | Radii | Same circle | Known cyclic supplements |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Shortlist 2006–2015 | Tiers 1 and 2 | 877 | 0 | 0 | 0 | 0 | 0 |
| Shortlist 2006–2015 | Identifications | 152 | 0 | 0 | 0 | 0 | 0 |
| Shortlist 2006–2015 | Configurations in folds | 60 | 0 | 0 | 0 | 0 | 0 |
| Shortlist 2006–2015 | Hidden | 78846 | 37 | 37 | 67 | 146 | 531 |
| Shortlist 2016–2025 | Tiers 1 and 2 | 1178 | 0 | 0 | 0 | 0 | 0 |
| Shortlist 2016–2025 | Identifications | 175 | 0 | 0 | 0 | 0 | 0 |
| Shortlist 2016–2025 | Configurations in folds | 80 | 0 | 0 | 0 | 0 | 0 |
| Shortlist 2016–2025 | Hidden | 101060 | 13 | 13 | 170 | 303 | 1129 |
| IMO | Tiers 1 and 2 | 246 | 0 | 0 | 0 | 0 | 0 |
| IMO | Identifications | 19 | 0 | 0 | 0 | 0 | 0 |
| IMO | Configurations in folds | 11 | 0 | 0 | 0 | 0 | 0 |
| IMO | Hidden | 18726 | 6 | 6 | 24 | 75 | 218 |
| All | Tiers 1 and 2 | 2301 | 0 | 0 | 0 | 0 | 0 |
| All | Identifications | 346 | 0 | 0 | 0 | 0 | 0 |
| All | Configurations in folds | 151 | 0 | 0 | 0 | 0 | 0 |
| All | Hidden | 198632 | 56 | 56 | 261 | 524 | 1878 |
